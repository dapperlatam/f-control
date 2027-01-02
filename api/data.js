const fs = require('fs');
const path = require('path');
const { isAuthed, isEditor } = require('./_lib/auth');
const { batchGet } = require('./_lib/sheets');
const { parseGastos, parseIngresos, parseNegociacion, parseContratos, parseFacturacion, parseEquipo, trmFrom } = require('./_lib/model');

let cache = null; // { at, payload }
const TTL = 30 * 1000;

function todayBogota() {
  return new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Bogota' })).toISOString().slice(0, 10);
}

async function build() {
  if (process.env.SAMPLE === '1') {
    const s = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', 'sample.json'), 'utf8'));
    const I = s.I.map((r) => [2026, r[0], r[1], r[2], r[3], Math.round(r[3] * s.trm)]);
    const ek = []; for (let i = 1; i <= 12; i++) ek.push(202600 + i);
    const E = { keys: ek, all: [18, 20, 23, 27, 29, 30, 31, 30, 31, 31, 31, 28], sel: [11, 12, 15, 17, 18, 19, 19, 19, 20, 20, 21, 21] };
    const st = ['En negociación', 'En negociación', 'En negociación', 'Perdido'], pae = ['Con PAE', 'Sin PAE', 'No aplica', ''];
    const deals = s.deals.map((d, i) => ({ row: i + 5, cuenta: d[0], region: d[1], comercial: d[2], tipo: d[3], propuesto: d[4], meses: d[5], firmado: 0, estado: st[i % 4], pae: pae[i % 4], sinPae: i % 4 === 0 ? Math.round(d[4] * 0.7) : 0, inicio: i % 3 === 0 ? '' : '2026-' + String(1 + (i % 11)).padStart(2, '0') + '-10', cierre: i % 4 === 3 ? '2026-' + String(3 + (i % 9)).padStart(2, '0') + '-20' : '', comentarios: i % 4 === 3 ? 'Sin presupuesto este año' : '' }));
    const C = [['Afidro', '2026-03-01', '', '2027-02-01', 12, 'USD', 1700, 'Nuevo'], ['BDO Colombia', '2026-03-01', '2026-02-20', '2027-03-31', 13, 'COP', 7019708, 'Renovación'], ['Procuraduría', '2026-12-31', '2026-12-15', '2027-12-31', 12, 'COP', 40000000, 'Nuevo'], ['Philip Morris Colombia', '2026-12-01', '2026-12-04', '2027-11-01', 12, 'COP', 4450413, 'Renovación'], ['Nutresa', '2026-10-01', '', '', 0, '', 0, 'Nuevo']].map((c) => ({ cliente: c[0], estado: 'Activo', inicio: c[1], firma: c[2], fin: c[3], meses: c[4], moneda: c[5], mensual: c[6], tipo: c[7], renovN: c[7] === 'Renovación' ? 1 : 0, pae: c[0] === 'Afidro' || c[0] === 'Nutresa' ? 'Con PAE' : 'Sin PAE' }));
    // Facturación de ejemplo, relativa a hoy, con registros marcados como PRUEBA
    const td = todayBogota(), sh = (n) => { const d = new Date(td + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
    const mk = (i, c, fe, v, mo, es, ff, fp, fpg, cm, pr) => ({ row: i + 6, cliente: c, fechaEst: fe, valor: v, moneda: mo, estado: es, fFactura: ff, fEspPago: fp, fPago: fpg, comentario: cm, prueba: pr });
    const FA = [
      mk(0, 'PRUEBA Cliente A (pendiente a tiempo)', sh(10), 12000000, 'COP', 'Pendiente de factura', '', '', '', 'REGISTRO DE PRUEBA, borrar.', true),
      mk(1, 'PRUEBA Cliente B (factura vencida)', sh(-5), 3000, 'USD', 'Pendiente de factura', '', '', '', 'REGISTRO DE PRUEBA, borrar.', true),
      mk(2, 'PRUEBA Cliente C (facturada a tiempo)', sh(2), 8500000, 'COP', 'Facturada', sh(-1), sh(28), '', 'REGISTRO DE PRUEBA, borrar.', true),
      mk(3, 'PRUEBA Cliente D (pago vencido)', sh(-8), 5000000, 'COP', 'Facturada', sh(-8), sh(-2), '', 'REGISTRO DE PRUEBA, borrar.', true),
      mk(4, 'PRUEBA Cliente E (pagada)', sh(-3), 2000, 'USD', 'Pagada', sh(-2), sh(10), sh(-1), 'REGISTRO DE PRUEBA, borrar.', true),
    ];
    return { source: 'sample', trm: s.trm, G: s.G, I, E, C, deals, FA };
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
      const n = await batchGet(process.env.SHEET_INGRESOS_ID, ["'Negociación'!A5:M500"]);
      deals = parseNegociacion(n["'Negociación'!A5:M500"]);
    } catch (e) { /* la pestaña aún no existe: el Resumen muestra las cuentas en negociación como "sin datos" */ deals = null; }
  } else deals = null;
  let C = null;
  if (process.env.SHEET_INGRESOS_ID) {
    try {
      const c = await batchGet(process.env.SHEET_INGRESOS_ID, ['Contratos!A6:V200']);
      C = parseContratos(c['Contratos!A6:V200']);
    } catch (e) { C = null; }
  }
  let FA = null; // pestaña Facturación (null si aún no existe)
  if (process.env.SHEET_INGRESOS_ID) {
    try {
      const f = await batchGet(process.env.SHEET_INGRESOS_ID, ["'Facturación'!A6:J500"]);
      FA = parseFacturacion(f["'Facturación'!A6:J500"]);
    } catch (e) { FA = null; }
  }
  let E = null;
  try {
    const q = await batchGet(id, ["'Datos equipo'!A3:AB69"]);
    E = parseEquipo(q["'Datos equipo'!A3:AB69"]);
  } catch (e) { E = null; /* la hoja Datos equipo aún no existe */ }
  return { source: 'sheets', trm: trmFrom(I), G, I, deals, E, C, FA };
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
    res.end(JSON.stringify(Object.assign({}, cache.payload, { editOn: !!process.env.EDIT_PASSWORD, canEdit: isEditor(req) })));
  } catch (e) {
    res.statusCode = e.status && e.status >= 400 && e.status < 600 ? e.status : 500;
    res.end(JSON.stringify({ error: String(e.message || e) }));
  }
};
