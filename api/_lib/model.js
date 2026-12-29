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
function parseNegociacion(rows) {
  const deals = rows.filter((r) => r[0]).map((r) => ({
    cuenta: String(r[0]).trim(), region: r[1] || '', comercial: r[2] || '', tipo: r[3] || '',
    propuesto: num(r[4]), meses: num(r[5]), firmado: num(r[6]), estado: r[7] || '',
  }));
  return deals;
}

module.exports = { parseGastos, parseIngresos, parseNegociacion, trmFrom, num };
