const { setCookie } = require('./_lib/auth');
module.exports = async (req, res) => { setCookie(res, ''); res.setHeader('Content-Type', 'application/json'); res.end('{"ok":true}'); };
