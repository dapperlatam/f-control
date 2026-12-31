// Escritura en el archivo Ingresos_Dapper desde el sitio: crear, editar, pasar a perdido y pasar a cerrado.
// Solo con la clave de edición. Antes de escribir una fila se verifica que la cuenta siga en esa fila.
const { isAuthed, isEditor } = require('./_lib/auth');
const { valuesGet, valuesUpdate, batchUpdate } = require('./_lib/sheets');

const CONTRATOS_ID = 1330455039;
const TIPOS = ['Nuevo', 'Renovación'], PAES = ['Con PAE', 'Sin PAE', 'No aplica'];

async function readBody(req) {
  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch (e) { body = {}; } }
  if (!body) body = await new Promise((ok) => { let d = ''; req.on('data', (c) => (d += c)); req.on('end', () => { try { ok(JSON.parse(d)); } catch (e) { ok({}); } }); });
  return body;
}
function bad(msg) { const e = new Error(msg); e.status = 400; throw e; }

// Texto seguro: sin fórmulas inyectadas
function txt(x, max) { let t = String(x == null ? '' : x).trim().slice(0, max || 300); if (/^[=+\-@]/.test(t)) t = "'" + t; return t; }
function nn(x) { const n = parseFloat(String(x == null ? '' : x).replace(/[^0-9.]/g, '')); return isNaN(n) || n < 0 ? 0 : n; }
function isoOk(d) { return /^\d{4}-\d{2}-\d{2}$/.test(String(d || '')) && !isNaN(Date.parse(d)); }
function dateF(d) { if (!d) return ''; if (!isoOk(d)) bad('Fecha no válida: ' + d); return '=DATE(' + +d.slice(0, 4) + ',' + +d.slice(5, 7) + ',' + +d.slice(8, 10) + ')'; }
function monthsBetween(a, b) {
  const d1 = new Date(a + 'T00:00:00Z'), d2 = new Date(b + 'T00:00:00Z');
  let m = (d2.getUTCFullYear() - d1.getUTCFullYear()) * 12 + d2.getUTCMonth() - d1.getUTCMonth() - (d2.getUTCDate() < d1.getUTCDate() ? 1 : 0);
  return d2.getUTCDate() === 1 ? m + 1 : m;
}

function dealFields(d) {
  const cuenta = txt(d.cuenta, 120); if (!cuenta) bad('Falta el nombre de la cuenta.');
  const tipo = TIPOS.includes(d.tipo) ? d.tipo : bad('Tipo no válido.');
  const pae = d.pae === '' || d.pae == null ? '' : PAES.includes(d.pae) ? d.pae : bad('PAE no válido.');
  return { cuenta, region: txt(d.region, 60), comercial: txt(d.comercial, 80), tipo, propuesto: nn(d.propuesto), meses: nn(d.meses) || '', pae, sinPae: nn(d.sinPae) || '', inicio: d.inicio || '', comentarios: txt(d.comentarios, 500) };
}

async function checkRow(sid, row, expected) {
  if (!Number.isInteger(row) || row < 5 || row > 500) bad('Fila no válida.');
  const v = await valuesGet(sid, `Negociación!A${row}`);
  const cur = String((v[0] && v[0][0]) || '').trim();
  if (!cur || cur !== String(expected || '').trim()) bad('La fila cambió en el Sheet. Actualiza todo y vuelve a intentarlo.');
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
    if (process.env.SAMPLE === '1') return done({ ok: true, sample: true });
    const sid = process.env.SHEET_INGRESOS_ID;
    if (!sid) bad('Falta SHEET_INGRESOS_ID.');

    if (a === 'create') {
      const f = dealFields(data);
      const col = await valuesGet(sid, 'Negociación!A5:A300');
      let last = 0; col.forEach((r, i) => { if (r[0] && String(r[0]).trim()) last = i + 1; });
      const row = 5 + last; if (row > 300) bad('El Sheet de Negociación está lleno (300 filas).');
      await valuesUpdate(sid, `Negociación!A${row}:M${row}`, [[f.cuenta, f.region, f.comercial, f.tipo, f.propuesto, f.meses, '', 'En negociación', f.pae, f.sinPae, dateF(f.inicio), '', f.comentarios]]);
      return done({ ok: true, row });
    }

    if (a === 'update') {
      const row = +b.row; await checkRow(sid, row, b.expected);
      const f = dealFields(data);
      await valuesUpdate(sid, `Negociación!A${row}:F${row}`, [[f.cuenta, f.region, f.comercial, f.tipo, f.propuesto, f.meses]]);
      await valuesUpdate(sid, `Negociación!I${row}:K${row}`, [[f.pae, f.sinPae, dateF(f.inicio)]]);
      await valuesUpdate(sid, `Negociación!M${row}`, [[f.comentarios]]);
      return done({ ok: true });
    }

    if (a === 'lost') {
      const row = +b.row; await checkRow(sid, row, b.expected);
      await valuesUpdate(sid, `Negociación!H${row}`, [['Perdido']]);
      await valuesUpdate(sid, `Negociación!L${row}:M${row}`, [[dateF(data.cierre), txt(data.comentarios, 500)]]);
      return done({ ok: true });
    }

    if (a === 'close') {
      const row = +b.row; await checkRow(sid, row, b.expected);
      const cliente = txt(data.cliente, 120); if (!cliente) bad('Falta el nombre del cliente.');
      const tipo = TIPOS.includes(data.tipo) ? data.tipo : bad('Tipo no válido.');
      const pae = ['Con PAE', 'Sin PAE'].includes(data.pae) ? data.pae : bad('Elige Con PAE o Sin PAE.');
      const moneda = ['USD', 'COP'].includes(data.moneda) ? data.moneda : bad('Elige la moneda.');
      const mensual = nn(data.mensual); if (!mensual) bad('Falta el valor mensual.');
      if (!isoOk(data.firma) || !isoOk(data.inicio) || !isoOk(data.fin)) bad('Faltan la fecha de firma, el inicio o el fin del contrato.');
      if (data.fin < data.inicio) bad('El fin del contrato es anterior al inicio.');
      const renovN = tipo === 'Renovación' ? Math.max(1, Math.round(nn(data.renovN)) || 1) : '';
      const col = await valuesGet(sid, 'Contratos!A6:A300');
      let last = 0; col.forEach((r, i) => { if (r[0] && String(r[0]).trim()) last = i + 1; });
      const r = 6 + last; if (r > 300) bad('El Sheet de Contratos está lleno.');
      const fx = {
        F: `=IF(AND(ISNUMBER(D${r}),ISNUMBER(E${r})),IF(DAY(E${r})=1,DATEDIF(D${r},E${r},"m")+1,DATEDIF(D${r},E${r}+1,"m")),"")`,
        K: `=IF(AND(ISNUMBER(J${r}),I${r}<>""),J${r}/CHOOSE(MATCH(I${r},{"Mensual","Trimestral","Semestral","Anual"},0),1,3,6,12),"")`,
        O: `=COUNTIFS('Facturas y pagos'!$A$6:$A$400,"Factura",'Facturas y pagos'!$B$6:$B$400,A${r})`,
        P: `=COUNTIFS('Facturas y pagos'!$A$6:$A$400,"Pago",'Facturas y pagos'!$B$6:$B$400,A${r})`,
        Q: `=SUMIFS('Facturas y pagos'!$D$6:$D$400,'Facturas y pagos'!$A$6:$A$400,"Pago",'Facturas y pagos'!$B$6:$B$400,A${r})`,
        R: `=IF(NOT(ISNUMBER(D${r})),"Falta inicio del servicio","OK")`,
      };
      await valuesUpdate(sid, `Contratos!A${r}:V${r}`, [[cliente, 'Activo', dateF(data.firma), dateF(data.inicio), dateF(data.fin), fx.F, 'Dapper SAS', moneda, 'Mensual', mensual, fx.K, '', '', '', fx.O, fx.P, fx.Q, fx.R,
        'Creado desde el sitio (Negociación). Frecuencia de facturación, entidad y plazo de pago por confirmar.', tipo, pae, renovN]]);
      // mismo formato que la fila anterior
      await batchUpdate(sid, [
        { copyPaste: { source: { sheetId: CONTRATOS_ID, startRowIndex: r - 2, endRowIndex: r - 1, startColumnIndex: 0, endColumnIndex: 22 }, destination: { sheetId: CONTRATOS_ID, startRowIndex: r - 1, endRowIndex: r, startColumnIndex: 0, endColumnIndex: 22 }, pasteType: 'PASTE_FORMAT' } },
      ]);
      const meses = monthsBetween(data.inicio, data.fin);
      const firmadoUsd = moneda === 'USD' ? Math.round(mensual * Math.max(meses, 1)) : '';
      await valuesUpdate(sid, `Negociación!G${row}:H${row}`, [[firmadoUsd, 'Cerrado']]);
      await valuesUpdate(sid, `Negociación!L${row}`, [[dateF(data.firma)]]);
      return done({ ok: true, contratoRow: r });
    }
    return done({ error: 'Acción no válida' }, 400);
  } catch (e) {
    done({ error: String(e.message || e) }, e.status && e.status >= 400 && e.status < 600 ? e.status : 500);
  }
};
