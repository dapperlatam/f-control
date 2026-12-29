const fs = require('fs');
const path = require('path');
const { isAuthed } = require('./_lib/auth');
const { batchGet } = require('./_lib/sheets');
const { parseGastos, parseIngresos, parseNegociacion, trmFrom } = require('./_lib/model');

let cache = null; // { at, payload }
const TTL = 30 * 1000;

function todayBogota() {
  return new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Bogota' })).toISOString().slice(0, 10);
}

async function build() {
  if (process.env.SAMPLE === '1') {
    const s = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', 'sample.json'), 'utf8'));
    const I = s.I.map((r) => [2026, r[0], r[1], r[2], r[3], Math.round(r[3] * s.trm)]);
    return { source: 'sample', trm: s.trm, G: s.G, I, deals: s.deals.map((d) => ({ cuenta: d[0], region: d[1], comercial: d[2], tipo: d[3], propuesto: d[4], meses: d[5], firmado: 0, estado: '' })) };
  }
  const id = process.env.SHEET_MAESTRO_ID;
  if (!id || !process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL || !process.env.GOOGLE_PRIVATE_KEY) {
    const e = new Error('Faltan variables de entorno (SHEET_MAESTRO_ID, GOOGLE_SERVICE_ACCOUNT_EMAIL, GOOGLE_PRIVATE_KEY).'); e.status = 500; throw e;
  }
  const m = await batchGet(id, ['Datos!A5:I3000', "'Datos ingresos'!A5:I1000"]);
  const G = parseGastos(m['Datos!A5:I3000']);
  const I = parseIngresos(m["'Datos ingresos'!A5:I1000"]);
  let deals = [];
  if (process.env.SHEET_INGRESOS_ID) {
    try {
      const n = await batchGet(process.env.SHEET_INGRESOS_ID, ["'Negociación'!A5:H500"]);
      deals = parseNegociacion(n["'Negociación'!A5:H500"]);
    } catch (e) { /* la pestaña aún no existe: el Resumen muestra las cuentas en negociación como "sin datos" */ deals = null; }
  } else deals = null;
  return { source: 'sheets', trm: trmFrom(I), G, I, deals };
}

module.exports = async (req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store');
  if (!isAuthed(req)) { res.statusCode = 401; return res.end('{"error":"auth"}'); }
  try {
    const fresh = /[?&]fresh=1/.test(req.url || '');
    if (!cache || fresh || Date.now() - cache.at > TTL) {
      const p = await build();
      cache = { at: Date.now(), payload: Object.assign(p, { asOf: todayBogota(), updatedAt: new Date().toISOString() }) };
    }
    res.end(JSON.stringify(cache.payload));
  } catch (e) {
    res.statusCode = e.status && e.status >= 400 && e.status < 600 ? e.status : 500;
    res.end(JSON.stringify({ error: String(e.message || e) }));
  }
};
