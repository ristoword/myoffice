// Server MyOffice (nessuna dipendenza): file statici + account utente + database su disco.
// I dati stanno in DATA_DIR (su Railway: il Volume montato, es. /data).
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = __dirname;
const PORT = process.env.PORT || 3000;
const DATA = process.env.DATA_DIR || process.env.RAILWAY_VOLUME_MOUNT_PATH || path.join(ROOT, 'data');
const OPEN_REG = process.env.ALLOW_REGISTRATION !== '0';
const MAX_DB = 6 * 1024 * 1024, MAX_FILE = 14 * 1024 * 1024, MAX_FILES = 3000, SESSION_MS = 30 * 864e5;

const FILES = {
  '/': 'index.html', '/index.html': 'index.html', '/i18n.js': 'i18n.js', '/sw.js': 'sw.js',
  '/manifest.webmanifest': 'manifest.webmanifest'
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

/* ---------- API ---------- */
async function api(req, res, url) {
  if (req.method !== 'GET' && req.headers['x-requested-with'] !== 'myoffice') return send(res, 403, { error: 'forbidden' });
  try {
    if (url === '/api/register' && req.method === 'POST') {
      if (!OPEN_REG) return send(res, 403, { error: 'closed' });
      if (limited('r' + ip(req), 8, 3600e3)) return send(res, 429, { error: 'toomany' });
      const { email, password } = JSON.parse(await body(req, 4096) || '{}');
      const em = String(email || '').trim().toLowerCase();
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
      return newSession(req, res, u.id, 200, { email: u.email });
    }
    if (url === '/api/logout' && req.method === 'POST') {
      const t = cookie(req, 'sid'); if (t && sessions[sha(t)]) { delete sessions[sha(t)]; saveSessions(); }
      return send(res, 200, { ok: 1 }, { 'Set-Cookie': sessionCookie(req, '', 0) });
    }
    const u = authUser(req);
    if (!u) return send(res, 401, { error: 'auth' });
    const dbf = path.join(userDir(u.id), 'db.json');

    if (url === '/api/db' && req.method === 'GET') {
      const d = readJSON(dbf, null);
      return send(res, 200, { user: { email: u.email }, rev: d ? d.rev : 0, db: d ? d.db : null });
    }
    if (url === '/api/db' && req.method === 'PUT') {
      const j = JSON.parse(await body(req, MAX_DB));
      const cur = readJSON(dbf, null), rev = cur ? cur.rev : 0;
      if (!j || typeof j.db !== 'object' || j.db === null || Array.isArray(j.db)) return send(res, 400, { error: 'bad' });
      if (j.rev !== rev) return send(res, 409, { error: 'conflict', rev });
      fs.mkdirSync(userDir(u.id), { recursive: true });
      atomic(dbf, JSON.stringify({ rev: rev + 1, at: new Date().toISOString(), db: j.db }));
      return send(res, 200, { rev: rev + 1 });
    }
    const m = url.match(/^\/api\/f\/([a-z0-9]{3,40})$/);
    if (m) {
      const dir = path.join(userDir(u.id), 'f'), f = path.join(dir, m[1] + '.json');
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
