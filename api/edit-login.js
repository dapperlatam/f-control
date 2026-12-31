const { isAuthed, makeEditToken, setEditCookie, checkEditPassword } = require('./_lib/auth');
async function readBody(req) {
  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch (e) { body = {}; } }
  if (!body) body = await new Promise((ok) => { let d = ''; req.on('data', (c) => (d += c)); req.on('end', () => { try { ok(JSON.parse(d)); } catch (e) { ok({}); } }); });
  return body;
}
module.exports = async (req, res) => {
  res.setHeader('Content-Type', 'application/json');
  if (req.method !== 'POST') { res.statusCode = 405; return res.end('{"ok":false}'); }
  const no = (code, msg) => { res.statusCode = code; res.end(JSON.stringify({ ok: false, error: msg })); };
  if (!isAuthed(req)) return no(401, 'Tu sesión expiró. Entra de nuevo con la clave de acceso.');
  const body = await readBody(req);
  if (body.off) { setEditCookie(res, ''); return res.end('{"ok":true}'); }
  if (!String(process.env.EDIT_PASSWORD || '').trim()) return no(503, 'El servidor no ve la variable EDIT_PASSWORD. Revisa que esté marcada en Production y vuelve a desplegar.');
  if (!process.env.SESSION_SECRET) return no(503, 'El servidor no ve la variable SESSION_SECRET.');
  if (!checkEditPassword(body.password)) return no(401, 'Clave incorrecta. El servidor sí tiene una clave de edición configurada: revisa que sea exactamente la misma.');
  setEditCookie(res, makeEditToken());
  res.end('{"ok":true}');
};
