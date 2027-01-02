// Escritura de la pestaña Facturación del archivo Ingresos_Dapper desde el sitio: crear y editar facturas esperadas.
// Solo con la clave de edición. Antes de escribir una fila se verifica que el cliente siga en esa fila.
const { isAuthed, isEditor } = require('./_lib/auth');
const { valuesGet, valuesUpdate, batchUpdate } = require('./_lib/sheets');

const FAC_ID = 1700000001; // sheetId de la pestaña Facturación
const ESTADOS = ['Pendiente de factura', 'Facturada', 'Pagada'], MONEDAS = ['COP', 'USD'];

async function readBody(req) {
  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch (e) { body = {}; } }
  if (!body) body = await new Promise((ok) => { let d = ''; req.on('data', (c) => (d += c)); req.on('end', () => { try { ok(JSON.parse(d)); } catch (e) { ok({}); } }); });
  return body;
}
function bad(msg) { const e = new Error(msg); e.status = 400; throw e; }
function txt(x, max) { let t = String(x == null ? '' : x).trim().slice(0, max || 300); if (/^[=+\-@]/.test(t)) t = "'" + t; return t; }
function nn(x) { const n = parseFloat(String(x == null ? '' : x).replace(/[^0-9.]/g, '')); return isNaN(n) || n < 0 ? 0 : n; }
function isoOk(d) { return /^\d{4}-\d{2}-\d{2}$/.test(String(d || '')) && !isNaN(Date.parse(d)); }
function dateF(d) { if (!d) return ''; if (!isoOk(d)) bad('Fecha no válida: ' + d); return '=DATE(' + +d.slice(0, 4) + ',' + +d.slice(5, 7) + ',' + +d.slice(8, 10) + ')'; }

function fields(d) {
  const cliente = txt(d.cliente, 120); if (!cliente) bad('Falta el nombre del cliente.');
  if (!isoOk(d.fechaEst)) bad('Falta la fecha estimada de factura.');
  const valor = nn(d.valor); if (!valor) bad('Falta el valor.');
  const moneda = MONEDAS.includes(d.moneda) ? d.moneda : bad('Elige la moneda.');
  const estado = ESTADOS.includes(d.estado) ? d.estado : bad('Elige el estado.');
  const fFactura = d.fFactura || '', fEspPago = d.fEspPago || '', fPago = d.fPago || '';
  if ((estado === 'Facturada' || estado === 'Pagada') && !isoOk(fFactura)) bad('Para el estado ' + estado + ' falta la fecha de factura.');
  if (estado === 'Pagada' && !isoOk(fPago)) bad('Para el estado Pagada falta la fecha de pago.');
  if (fFactura && !isoOk(fFactura)) bad('La fecha de factura no es válida.');
  if (fEspPago && !isoOk(fEspPago)) bad('La fecha esperada de pago no es válida.');
  if (fPago && !isoOk(fPago)) bad('La fecha de pago no es válida.');
  return { cliente, fechaEst: d.fechaEst, valor, moneda, estado, fFactura, fEspPago, fPago, comentario: txt(d.comentario, 500) };
}
const rowVals = (f) => [f.cliente, dateF(f.fechaEst), f.valor, f.moneda, f.estado, dateF(f.fFactura), dateF(f.fEspPago), dateF(f.fPago), f.comentario];

async function checkRow(sid, row, expected) {
  if (!Number.isInteger(row) || row < 6 || row > 300) bad('Fila no válida.');
  const v = await valuesGet(sid, `Facturación!A${row}`);
  const cur = String((v[0] && v[0][0]) || '').trim();
  if (!cur || cur !== String(expected || '').trim()) bad('La fila cambió en el Sheet. Actualiza todo y vuelve a intentarlo.');
}

// Formato de una fila nueva: celdas lila con borde, fechas y número
function rowFormat(r) {
  const border = { style: 'SOLID', width: 1 }, rg = (c0, c1) => ({ sheetId: FAC_ID, startRowIndex: r - 1, endRowIndex: r, startColumnIndex: c0, endColumnIndex: c1 });
  const nf = (c0, c1, type, pattern) => ({ repeatCell: { range: rg(c0, c1), cell: { userEnteredFormat: { numberFormat: { type, pattern } } }, fields: 'userEnteredFormat.numberFormat' } });
  return [
    { repeatCell: { range: rg(0, 10), cell: { userEnteredFormat: { backgroundColor: { red: 0.88235295, green: 0.8392157, blue: 0.9098039 }, borders: { top: border, bottom: border, left: border, right: border }, textFormat: { fontFamily: 'Arial', fontSize: 10 } } }, fields: 'userEnteredFormat.backgroundColor,userEnteredFormat.borders,userEnteredFormat.textFormat' } },
    nf(1, 2, 'DATE', 'dd/mm/yyyy'), nf(5, 8, 'DATE', 'dd/mm/yyyy'), nf(2, 3, 'NUMBER', '#,##0'),
  ];
}

module.exports = async (req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store');
  const done = (o, code) => { res.statusCode = code || 200; res.end(JSON.stringify(o)); };
  try {
    if (req.method !== 'POST') return done({ error: 'Método no permitido' }, 405);
    if (!isAuthed(req)) return done({ error: 'auth' }, 401);
    if (!isEditor(req)) return done({ error: 'Necesitas la clave de edición.' }, 403);
    const b = await readBody(req), a = b.action, data = b.data || {};
    if (process.env.SAMPLE === '1') { fields(data); return done({ ok: true, sample: true }); }
    const sid = process.env.SHEET_INGRESOS_ID;
    if (!sid) bad('Falta SHEET_INGRESOS_ID.');

    if (a === 'create') {
      const f = fields(data);
      const col = await valuesGet(sid, 'Facturación!A6:A300');
      let last = 0; col.forEach((r, i) => { if (r[0] && String(r[0]).trim()) last = i + 1; });
      const row = 6 + last; if (row > 300) bad('La pestaña Facturación está llena (300 filas).');
      await valuesUpdate(sid, `Facturación!A${row}:I${row}`, [rowVals(f)]);
      await batchUpdate(sid, rowFormat(row));
      return done({ ok: true, row });
    }

    if (a === 'update') {
      const row = +b.row; await checkRow(sid, row, b.expected);
      const f = fields(data);
      await valuesUpdate(sid, `Facturación!A${row}:I${row}`, [rowVals(f)]);
      return done({ ok: true });
    }
    return done({ error: 'Acción no válida' }, 400);
  } catch (e) {
    done({ error: String(e.message || e) }, e.status && e.status >= 400 && e.status < 600 ? e.status : 500);
  }
};
