// Convierte las hojas del Maestro en el modelo que usa el sitio.
const MES = { ene: 1, feb: 2, mar: 3, abr: 4, may: 5, jun: 6, jul: 7, ago: 8, sep: 9, set: 9, oct: 10, nov: 11, dic: 12 };

function num(x) {
  const n = parseFloat(String(x == null ? '' : x).replace(/[^0-9.\-]/g, ''));
  return isNaN(n) ? 0 : n;
}
function monthOf(txt) {
  const t = String(txt || '').trim().toLowerCase();
  if (/^\d{1,2}$/.test(t)) return +t;
  return MES[t.slice(0, 3)] || 0;
}

// Datos!A5:I  -> [aaaa-mm, entidad, bloque, rubro, COP]
function parseGastos(rows) {
  const out = [];
  rows.forEach((r) => {
    const year = parseInt(r[1], 10), m = monthOf(r[0]);
    if (!year || !m || !r[2] || !r[3]) return;
    const cop = num(r[5]);
    if (Math.abs(cop) < 1) return;
    out.push([year + '-' + String(m).padStart(2, '0'), String(r[2]).trim(), String(r[3]).trim(), String(r[4] || '').trim(), Math.round(cop)]);
  });
  return out;
}

// 'Datos ingresos'!A5:I -> [año, mes, cliente, país, USD, COP]
function parseIngresos(rows) {
  const out = [];
  rows.forEach((r) => {
    const year = parseInt(r[1], 10), m = parseInt(r[0], 10);
    const name = String(r[4] || '').trim();
    if (!year || !m || !name) return;
    const mm = name.match(/^(.*?)\s*\(([^)]+)\)\s*$/);
    const usd = num(r[6]), cop = num(r[5]);
    if (usd <= 0 && cop <= 0) return;
    out.push([year, m, mm ? mm[1].trim() : name, mm ? mm[2].trim() : '', usd, cop]);
  });
  return out;
}

// La TRM sale de las propias filas de ingresos (COP dividido entre USD).
function trmFrom(ing) {
  const r = ing.filter((x) => x[4] > 0 && x[5] > 0).map((x) => x[5] / x[4]).sort((a, b) => a - b);
  return r.length ? Math.round(r[Math.floor(r.length / 2)] * 100) / 100 : 0;
}

// 'Negociación'!A5:H -> {count, usd}
function isoDate(x) {
  const t = String(x == null ? '' : x).trim();
  let m = t.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (m) return m[3] + '-' + m[2].padStart(2, '0') + '-' + m[1].padStart(2, '0');
  m = t.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  if (m) return m[1] + '-' + m[2].padStart(2, '0') + '-' + m[3].padStart(2, '0');
  return '';
}

// 'Negociación'!A5:M -> cuentas con su estado (En negociación / Perdido / Cerrado)
function parseNegociacion(rows) {
  return rows.map((r, i) => ({ r, row: i + 5 })).filter((x) => x.r[0]).map((x) => { const r = x.r; return {
    row: x.row, cuenta: String(r[0]).trim(), region: r[1] || '', comercial: r[2] || '', tipo: r[3] || '',
    propuesto: num(r[4]), meses: num(r[5]), firmado: num(r[6]), estado: String(r[7] || 'En negociación').trim() || 'En negociación',
    pae: r[8] || '', sinPae: num(r[9]), inicio: isoDate(r[10]), cierre: isoDate(r[11]), comentarios: r[12] || '',
  }; });
}

// 'Facturación'!A6:J -> facturas esperadas con su estado guardado (Pendiente de factura / Facturada / Pagada).
// "Retrasado" no se guarda: lo calcula el sitio por fecha. La fila real del Sheet es index+6.
function parseFacturacion(rows) {
  const EST = ['Pendiente de factura', 'Facturada', 'Pagada'];
  return rows.map((r, i) => ({ r, row: i + 6 })).filter((x) => x.r[0] && String(x.r[0]).trim()).map((x) => {
    const r = x.r, est = String(r[4] || '').trim();
    return {
      row: x.row, cliente: String(r[0]).trim(), fechaEst: isoDate(r[1]), valor: num(r[2]),
      moneda: String(r[3] || 'COP').trim().toUpperCase() === 'USD' ? 'USD' : 'COP',
      estado: EST.includes(est) ? est : 'Pendiente de factura',
      fFactura: isoDate(r[5]), fEspPago: isoDate(r[6]), fPago: isoDate(r[7]), comentario: r[8] || '',
      prueba: /prueba/i.test(String(r[9] || '')) || /^prueba\b/i.test(String(r[0])),
    };
  });
}

// Contratos!A6:V -> contratos. El nombre se limpia ("Coca Cola Renovación # 2" -> "Coca Cola", renovación 2);
// el monto total lo calcula el sitio (valor mensual por meses).
function parseContratos(rows) {
  return rows.filter((r) => r[0] && String(r[0]).trim()).map((r) => {
    const raw = String(r[0]).trim();
    const m = raw.match(/\s*renovaci[oó]n\s*#?\s*(\d+)?\s*$/i);
    const nombre = m ? raw.slice(0, m.index).trim() : raw;
    const tipo = String(r[19] || '').trim() || (m ? 'Renovación' : 'Nuevo');
    const nr = num(r[21]) || (m && m[1] ? +m[1] : 0);
    return {
      cliente: nombre, estado: r[1] || '', firma: isoDate(r[2]), inicio: isoDate(r[3]), fin: isoDate(r[4]),
      meses: num(r[5]), moneda: String(r[7] || '').trim().toUpperCase(), mensual: num(r[10]),
      tipo, renovN: /renov/i.test(tipo) ? nr : 0, pae: String(r[20] || '').trim(),
    };
  });
}

// 'Datos equipo'!A3:AB69 -> { keys:[202601,...], all:[n,...], sel:[n,...] } (solo conteos, sin nombres)
function parseEquipo(rows) {
  if (!rows || rows.length < 3) return null;
  const keys = [];
  for (let c = 3; c < rows[0].length; c++) { const k = parseInt(rows[0][c], 10); if (k) keys.push(k); }
  if (!keys.length) return null;
  const all = keys.map(() => 0), sel = keys.map(() => 0);
  rows.slice(2).forEach((r) => {
    if (!r[1] || !String(r[1]).trim()) return;
    const isSel = String(r[2] || '').trim() === 'Sí';
    keys.forEach((k, i) => { const v = parseInt(r[3 + i], 10) || 0; if (v > 0) { all[i] += 1; if (isSel) sel[i] += 1; } });
  });
  return { keys, all, sel };
}

module.exports = { parseGastos, parseIngresos, parseNegociacion, parseContratos, parseFacturacion, trmFrom, num, parseEquipo };
