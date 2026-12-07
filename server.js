// Server MyOffice (nessuna dipendenza): file statici + account utente + database su disco.
// I dati stanno in DATA_DIR (su Railway: il Volume montato, es. /data).
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = __dirname;
const PORT = process.env.PORT || 3000;
const DATA = process.env.DATA_DIR || process.env.RAILWAY_VOLUME_MOUNT_PATH || path.join(ROOT, 'data');
const ADMINS = (process.env.ADMIN_EMAILS || '').split(',').map(x => x.trim().toLowerCase()).filter(Boolean);
const isAdmin = u => !!u && ADMINS.includes(u.email);
const OPEN_REG = process.env.ALLOW_REGISTRATION !== '0';
const MAX_DB = 6 * 1024 * 1024, MAX_FILE = 14 * 1024 * 1024, MAX_FILES = 3000, SESSION_MS = 30 * 864e5;

const FILES = {
  '/': 'index.html', '/index.html': 'index.html', '/i18n.js': 'i18n.js', '/sw.js': 'sw.js',
  '/manifest.webmanifest': 'manifest.webmanifest', '/privacy': 'privacy.html', '/elimina-account': 'elimina-account.html'
};
// App Android (Google Play): impronte SHA-256 dei certificati, separate da virgola.
const ANDROID_PACKAGE = process.env.ANDROID_PACKAGE || 'com.gestionesemplificata.myoffice';
const assetLinks = () => {
  const fp = (process.env.ANDROID_CERT_SHA256 || '').split(',').map(x => x.trim().toUpperCase()).filter(x => /^([0-9A-F]{2}:){31}[0-9A-F]{2}$/.test(x));
  return fp.length ? [{ relation: ['delegate_permission/common.handle_all_urls'], target: { namespace: 'android_app', package_name: ANDROID_PACKAGE, sha256_cert_fingerprints: fp } }] : [];
};
const ICONS = new Set(['icon-192.png', 'icon-512.png', 'maskable-512.png', 'apple-touch-icon.png', 'favicon.png']);
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8', '.png': 'image/png'
};
const CSP = "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; " +
  "img-src 'self' data: blob:; frame-src 'self' data: blob: about:; manifest-src 'self'; worker-src 'self'; object-src 'none'; frame-ancestors 'none'";

/* ---------- archivio su disco ---------- */
fs.mkdirSync(path.join(DATA, 'users'), { recursive: true });
const atomic = (file, data) => { const t = file + '.' + process.pid + '.tmp'; fs.writeFileSync(t, data); fs.renameSync(t, file); };
const readJSON = (file, def) => { try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch { return def; } };
const USERS_F = path.join(DATA, 'users.json'), SESS_F = path.join(DATA, 'sessions.json');
let users = readJSON(USERS_F, {});            // id -> {id,email,salt,hash,created}
let sessions = readJSON(SESS_F, {});          // sha256(token) -> {uid,exp}
const saveUsers = () => atomic(USERS_F, JSON.stringify(users));
const saveSessions = () => atomic(SESS_F, JSON.stringify(sessions));
const sha = s => crypto.createHash('sha256').update(s).digest('hex');
const userDir = id => path.join(DATA, 'users', id);
const hashPw = (pw, salt) => crypto.scryptSync(pw, salt, 64).toString('hex');
if (process.env.ADMIN_RESET_PASSWORD && ADMINS.length) {
  const a = Object.values(users).find(x => x.email === ADMINS[0]);
  if (a && process.env.ADMIN_RESET_PASSWORD.length >= 8) {
    a.salt = crypto.randomBytes(16).toString('hex'); a.hash = hashPw(process.env.ADMIN_RESET_PASSWORD, a.salt); delete a.must;
    for (const k in sessions) if (sessions[k].uid === a.id) delete sessions[k];
    saveUsers(); saveSessions(); console.log('Password admin reimpostata da ADMIN_RESET_PASSWORD (poi rimuovi la variabile).');
  }
}
const DUMMY_SALT = crypto.randomBytes(16).toString('hex');

/* ---------- limite tentativi ---------- */
const tries = new Map();
function limited(key, max = 10, win = 15 * 60e3) {
  const now = Date.now(); const a = (tries.get(key) || []).filter(t => now - t < win);
  tries.set(key, a); if (a.length >= max) return true; a.push(now); return false;
}
setInterval(() => { const now = Date.now(); for (const [k, a] of tries) if (!a.some(t => now - t < 9e5)) tries.delete(k); }, 6e5).unref();

/* ---------- utilità HTTP ---------- */
function send(res, code, obj, extra = {}) {
  const body = JSON.stringify(obj);
  res.writeHead(code, Object.assign({ 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' }, extra));
  res.end(body);
}
function body(req, limit) {
  return new Promise((ok, ko) => {
    const chunks = []; let n = 0;
    req.on('data', c => { n += c.length; if (n > limit) { ko(Object.assign(new Error('big'), { code: 413 })); req.destroy(); } else chunks.push(c); });
    req.on('end', () => ok(Buffer.concat(chunks).toString('utf8')));
    req.on('error', ko);
  });
}
const cookie = (req, name) => { const m = (req.headers.cookie || '').match(new RegExp('(?:^|; )' + name + '=([^;]+)')); return m ? m[1] : ''; };
const secure = req => (req.headers['x-forwarded-proto'] || '').includes('https') || req.socket.encrypted;
const sessionCookie = (req, token, age) => `sid=${token}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${age}${secure(req) ? '; Secure' : ''}`;
const ip = req => ((req.headers['x-forwarded-for'] || '').split(',')[0].trim() || req.socket.remoteAddress || '');

function authUser(req) {
  const t = cookie(req, 'sid'); if (!t) return null;
  const s = sessions[sha(t)]; if (!s) return null;
  if (s.exp < Date.now()) { delete sessions[sha(t)]; saveSessions(); return null; }
  return users[s.uid] || null;
}
function newSession(req, res, uid, code, payload) {
  const token = crypto.randomBytes(32).toString('hex');
  sessions[sha(token)] = { uid, exp: Date.now() + SESSION_MS };
  const now = Date.now(); for (const k in sessions) if (sessions[k].exp < now) delete sessions[k];
  saveSessions();
  send(res, code, payload, { 'Set-Cookie': sessionCookie(req, token, SESSION_MS / 1000) });
}

/* ---------- accessi condivisi e registro modifiche ---------- */
function target(u, req) {
  const o = new URLSearchParams(req.url.split('?')[1] || '').get('o');
  if (!o || o === u.id) return { id: u.id, owner: u, role: 'own' };
  const ow = users[o]; if (!ow) return null;
  const sh = (ow.shares || []).find(x => x.email === u.email); if (!sh) return null;
  return { id: ow.id, owner: ow, role: sh.role === 'edit' ? 'edit' : 'read' };
}
function lbl(r) {
  if (r.prog && r.anno) return r.prog + '/' + r.anno + (r.dest ? ' ' + r.dest : '');
  return String(r.descr || r.nome || r.fornitore || r.art || r.voce || r.cliente || r.dest || r.titolo || r.id || '').slice(0, 60);
}
function diffDb(a, b) {
  const out = []; a = a || {};
  for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) {
    const x = a[k], y = b[k];
    if (JSON.stringify(x) === JSON.stringify(y)) continue;
    if (Array.isArray(y) || Array.isArray(x)) {
      const mx = new Map((x || []).filter(r => r && r.id).map(r => [r.id, r])), my = new Map((y || []).filter(r => r && r.id).map(r => [r.id, r]));
      for (const [id, r] of my) { if (!mx.has(id)) out.push({ k, op: '+', l: lbl(r) }); else if (JSON.stringify(mx.get(id)) !== JSON.stringify(r)) out.push({ k, op: '~', l: lbl(r) }); }
      for (const [id, r] of mx) if (!my.has(id)) out.push({ k, op: '-', l: lbl(r) });
    } else if (k === 'giornate') {
      const n = Object.keys(y || {}).length - Object.keys(x || {}).length;
      out.push({ k, op: '~', l: n ? (n > 0 ? '+' : '') + n + ' giorni' : '' });
    } else out.push({ k, op: '~', l: '' });
  }
  return out;
}
function logChange(id, by, before, after) {
  const ch = diffDb(before, after); if (!ch.length) return;
  const f = path.join(userDir(id), 'log.json'), L = readJSON(f, []);
  L.push({ at: new Date().toISOString(), by, ch: ch.slice(0, 30), more: Math.max(0, ch.length - 30) });
  atomic(f, JSON.stringify(L.slice(-800)));
}

/* ---------- API ---------- */
async function api(req, res, url) {
  if (req.method !== 'GET' && req.headers['x-requested-with'] !== 'myoffice') return send(res, 403, { error: 'forbidden' });
  try {
    if (url === '/api/register' && req.method === 'POST') {
      if (limited('r' + ip(req), 8, 3600e3)) return send(res, 429, { error: 'toomany' });
      const { email, password } = JSON.parse(await body(req, 4096) || '{}');
      const em = String(email || '').trim().toLowerCase();
      if (!OPEN_REG && !ADMINS.includes(em)) return send(res, 403, { error: 'closed' });
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em) || em.length > 120) return send(res, 400, { error: 'email' });
      if (typeof password !== 'string' || password.length < 8 || password.length > 200) return send(res, 400, { error: 'password' });
      if (Object.values(users).some(u => u.email === em)) return send(res, 409, { error: 'exists' });
      const id = crypto.randomBytes(9).toString('hex'), salt = crypto.randomBytes(16).toString('hex');
      users[id] = { id, email: em, salt, hash: hashPw(password, salt), created: new Date().toISOString() };
      saveUsers(); fs.mkdirSync(path.join(userDir(id), 'f'), { recursive: true });
      return newSession(req, res, id, 201, { email: em });
    }
    if (url === '/api/login' && req.method === 'POST') {
      const { email, password } = JSON.parse(await body(req, 4096) || '{}');
      const em = String(email || '').trim().toLowerCase();
      if (limited('l' + ip(req) + em, 8) || limited('L' + em, 20)) return send(res, 429, { error: 'toomany' });
      const u = Object.values(users).find(x => x.email === em);
      const h = hashPw(String(password || ''), u ? u.salt : DUMMY_SALT);
      const ok = u && crypto.timingSafeEqual(Buffer.from(h, 'hex'), Buffer.from(u.hash, 'hex'));
      if (!ok) return send(res, 401, { error: 'credentials' });
      u.last = new Date().toISOString(); saveUsers();
      return newSession(req, res, u.id, 200, { email: u.email });
    }
    if (url === '/api/logout' && req.method === 'POST') {
      const t = cookie(req, 'sid'); if (t && sessions[sha(t)]) { delete sessions[sha(t)]; saveSessions(); }
      return send(res, 200, { ok: 1 }, { 'Set-Cookie': sessionCookie(req, '', 0) });
    }
    const u = authUser(req);
    if (!u) return send(res, 401, { error: 'auth' });
    const T = target(u, req);
    if (!T) return send(res, 403, { error: 'forbidden' });
    const dbf = path.join(userDir(T.id), 'db.json');

    if (url === '/api/shares' && req.method === 'GET') {
      return send(res, 200, { mine: u.shares || [] });
    }
    if (url === '/api/shares' && req.method === 'POST') {
      const { email, role } = JSON.parse(await body(req, 1024) || '{}');
      const em = String(email || '').trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em) || em === u.email) return send(res, 400, { error: 'email' });
      u.shares = (u.shares || []).filter(x => x.email !== em);
      if (u.shares.length >= 20) return send(res, 400, { error: 'quota' });
      u.shares.push({ email: em, role: role === 'edit' ? 'edit' : 'read' }); saveUsers();
      return send(res, 200, { mine: u.shares });
    }
    if (url === '/api/shares/remove' && req.method === 'POST') {
      const { email } = JSON.parse(await body(req, 1024) || '{}');
      u.shares = (u.shares || []).filter(x => x.email !== String(email || '').toLowerCase()); saveUsers();
      return send(res, 200, { mine: u.shares });
    }
    if (url === '/api/log' && req.method === 'GET') {
      if (T.role !== 'own') return send(res, 403, { error: 'forbidden' });
      return send(res, 200, { log: readJSON(path.join(userDir(T.id), 'log.json'), []).slice(-300).reverse() });
    }

    if (url === '/api/db' && req.method === 'GET') {
      const d = readJSON(dbf, null);
      const withMe = T.role === 'own' ? Object.values(users).filter(o => (o.shares || []).some(x => x.email === u.email)).map(o => ({ id: o.id, email: o.email, role: o.shares.find(x => x.email === u.email).role })) : undefined;
      return send(res, 200, { user: { email: u.email }, rev: d ? d.rev : 0, db: d ? d.db : null, admin: isAdmin(u), must: !!u.must, role: T.role, owner: T.owner.email, withMe });
    }
    if (url === '/api/password' && req.method === 'POST') {
      const { old, pw } = JSON.parse(await body(req, 4096) || '{}');
      if (limited('p' + u.id, 10)) return send(res, 429, { error: 'toomany' });
      const h = hashPw(String(old || ''), u.salt);
      if (!crypto.timingSafeEqual(Buffer.from(h, 'hex'), Buffer.from(u.hash, 'hex'))) return send(res, 401, { error: 'credentials' });
      if (typeof pw !== 'string' || pw.length < 8 || pw.length > 200) return send(res, 400, { error: 'password' });
      u.salt = crypto.randomBytes(16).toString('hex'); u.hash = hashPw(pw, u.salt); delete u.must;
      const cur = sha(cookie(req, 'sid')); for (const k in sessions) if (sessions[k].uid === u.id && k !== cur) delete sessions[k];
      saveUsers(); saveSessions(); return send(res, 200, { ok: 1 });
    }
    if (url === '/api/account/delete' && req.method === 'POST') {
      const { pw } = JSON.parse(await body(req, 4096) || '{}');
      if (limited('x' + u.id, 10)) return send(res, 429, { error: 'toomany' });
      if (!crypto.timingSafeEqual(Buffer.from(hashPw(String(pw || ''), u.salt), 'hex'), Buffer.from(u.hash, 'hex'))) return send(res, 401, { error: 'credentials' });
      delete users[u.id]; for (const k in sessions) if (sessions[k].uid === u.id) delete sessions[k];
      for (const o of Object.values(users)) if (o.shares) o.shares = o.shares.filter(x => x.email !== u.email);
      saveUsers(); saveSessions(); fs.rmSync(userDir(u.id), { recursive: true, force: true });
      return send(res, 200, { ok: 1 }, { 'Set-Cookie': sessionCookie(req, '', 0) });
    }
    if (url.startsWith('/api/admin/')) {
      if (!isAdmin(u)) return send(res, 403, { error: 'forbidden' });
      if (url === '/api/admin/users' && req.method === 'GET') {
        return send(res, 200, { users: Object.values(users).map(x => {
          const d = readJSON(path.join(userDir(x.id), 'db.json'), null);
          let n = 0; try { n = fs.readdirSync(path.join(userDir(x.id), 'f')).length; } catch {}
          return { id: x.id, email: x.email, created: x.created, last: x.last || '', at: d ? d.at : '', rev: d ? d.rev : 0, files: n, admin: isAdmin(x), must: !!x.must };
        }).sort((a, b) => a.email.localeCompare(b.email)) });
      }
      if (url === '/api/admin/create' && req.method === 'POST') {
        const { email } = JSON.parse(await body(req, 1024) || '{}');
        const em = String(email || '').trim().toLowerCase();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em) || em.length > 120) return send(res, 400, { error: 'email' });
        if (Object.values(users).some(x => x.email === em)) return send(res, 409, { error: 'exists' });
        const id = crypto.randomBytes(9).toString('hex'), salt = crypto.randomBytes(16).toString('hex');
        const tmp = crypto.randomBytes(9).toString('base64').replace(/[^A-Za-z0-9]/g, 'x').slice(0, 10) + crypto.randomInt(10, 99);
        users[id] = { id, email: em, salt, hash: hashPw(tmp, salt), created: new Date().toISOString(), must: true };
        saveUsers(); fs.mkdirSync(path.join(userDir(id), 'f'), { recursive: true });
        return send(res, 201, { email: em, temp: tmp });
      }
      if (url === '/api/admin/reset' && req.method === 'POST') {
        const { id } = JSON.parse(await body(req, 1024) || '{}'), t = users[id];
        if (!t) return send(res, 404, { error: 'notfound' });
        const tmp = crypto.randomBytes(9).toString('base64').replace(/[^A-Za-z0-9]/g, 'x').slice(0, 10) + crypto.randomInt(10, 99);
        t.salt = crypto.randomBytes(16).toString('hex'); t.hash = hashPw(tmp, t.salt); t.must = true;
        for (const k in sessions) if (sessions[k].uid === t.id && t.id !== u.id) delete sessions[k];
        saveUsers(); saveSessions(); return send(res, 200, { email: t.email, temp: tmp });
      }
      if (url === '/api/admin/delete' && req.method === 'POST') {
        const { id } = JSON.parse(await body(req, 1024) || '{}'), t = users[id];
        if (!t || t.id === u.id) return send(res, 400, { error: 'bad' });
        delete users[id]; for (const k in sessions) if (sessions[k].uid === id) delete sessions[k];
        saveUsers(); saveSessions(); fs.rmSync(userDir(id), { recursive: true, force: true });
        return send(res, 200, { ok: 1 });
      }
      return send(res, 404, { error: 'notfound' });
    }
    if (url === '/api/db' && req.method === 'PUT') {
      if (T.role === 'read') return send(res, 403, { error: 'readonly' });
      const j = JSON.parse(await body(req, MAX_DB));
      const cur = readJSON(dbf, null), rev = cur ? cur.rev : 0;
      if (!j || typeof j.db !== 'object' || j.db === null || Array.isArray(j.db)) return send(res, 400, { error: 'bad' });
      if (j.rev !== rev) return send(res, 409, { error: 'conflict', rev });
      fs.mkdirSync(userDir(T.id), { recursive: true });
      try { logChange(T.id, u.email, cur ? cur.db : null, j.db); } catch {}
      atomic(dbf, JSON.stringify({ rev: rev + 1, at: new Date().toISOString(), db: j.db }));
      return send(res, 200, { rev: rev + 1 });
    }
    const m = url.match(/^\/api\/f\/([a-z0-9]{3,40})$/);
    if (m) {
      const dir = path.join(userDir(T.id), 'f'), f = path.join(dir, m[1] + '.json');
      if (req.method !== 'GET' && T.role === 'read') return send(res, 403, { error: 'readonly' });
      if (req.method === 'GET') {
        if (!fs.existsSync(f)) return send(res, 404, { error: 'nofile' });
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
        return fs.createReadStream(f).pipe(res);
      }
      if (req.method === 'PUT') {
        fs.mkdirSync(dir, { recursive: true });
        if (!fs.existsSync(f) && fs.readdirSync(dir).length >= MAX_FILES) return send(res, 413, { error: 'quota' });
        const txt = await body(req, MAX_FILE); JSON.parse(txt);
        atomic(f, txt); return send(res, 200, { ok: 1 });
      }
      if (req.method === 'DELETE') { try { fs.unlinkSync(f); } catch {} return send(res, 200, { ok: 1 }); }
    }
    return send(res, 404, { error: 'notfound' });
  } catch (e) {
    if (e && e.code === 413) return send(res, 413, { error: 'toolarge' });
    return send(res, 400, { error: 'bad' });
  }
}

/* ---------- server ---------- */
http.createServer((req, res) => {
  const url = req.url.split('?')[0];
  if (url === '/health') { res.writeHead(200); return res.end('ok'); }
  if (url.startsWith('/api/')) return api(req, res, url);
  if (url === '/.well-known/assetlinks.json') return send(res, 200, assetLinks());
  let name = FILES[url];
  if (!name && url.startsWith('/icons/') && ICONS.has(url.slice(7))) name = 'icons/' + url.slice(7);
  if (!name) { res.writeHead(404, { 'Content-Type': 'text/plain' }); return res.end('Not found'); }
  fs.readFile(path.join(ROOT, name), (err, data) => {
    if (err) { res.writeHead(500); return res.end('Error'); }
    res.writeHead(200, {
      'Content-Type': TYPES[path.extname(name)],
      'Cache-Control': name.startsWith('icons/') ? 'public, max-age=86400' : 'no-cache',
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'no-referrer',
      'Content-Security-Policy': CSP
    });
    res.end(data);
  });
}).listen(PORT, () => console.log('MyOffice in ascolto sulla porta ' + PORT + ' – dati in ' + DATA));
