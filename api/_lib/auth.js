// Acceso temporal con clave compartida. Se reemplaza por inicio de sesión con Google.
const crypto = require('crypto');
const COOKIE = 'dapper_session';
const MAX_AGE = 60 * 60 * 12; // 12 horas

function sign(value) {
  return crypto.createHmac('sha256', process.env.SESSION_SECRET || '').update(value).digest('hex');
}
function makeToken() {
  const exp = String(Math.floor(Date.now() / 1000) + MAX_AGE);
  return exp + '.' + sign(exp);
}
function parseCookies(req) {
  const out = {};
  (req.headers.cookie || '').split(';').forEach((p) => {
    const i = p.indexOf('=');
    if (i > 0) out[p.slice(0, i).trim()] = decodeURIComponent(p.slice(i + 1).trim());
  });
  return out;
}
function isAuthed(req) {
  if (!process.env.SESSION_SECRET || !process.env.APP_PASSWORD) return false;
  const tok = parseCookies(req)[COOKIE];
  if (!tok) return false;
  const [exp, sig] = tok.split('.');
  if (!exp || !sig || Number(exp) < Date.now() / 1000) return false;
  const good = sign(exp);
  const a = Buffer.from(sig), b = Buffer.from(good);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
function setCookie(res, token) {
  const secure = process.env.VERCEL ? '; Secure' : '';
  res.setHeader('Set-Cookie', `${COOKIE}=${encodeURIComponent(token)}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${token ? MAX_AGE : 0}${secure}`);
}
function checkPassword(pw) {
  const real = process.env.APP_PASSWORD || '';
  const a = Buffer.from(String(pw || '')), b = Buffer.from(real);
  return real.length > 0 && a.length === b.length && crypto.timingSafeEqual(a, b);
}
module.exports = { isAuthed, setCookie, makeToken, checkPassword };
