(function () {
  'use strict';

  /* ---------- Textos ---------- */
  var BLOCK_EN = { 'Personal': 'Personnel', 'Servicios profesionales': 'Professional services', 'Funcionamiento general': 'General operations', 'Tecnología y software': 'Technology and software' };
  var BLOCK_TIP = {
    es: {
      'Personal': 'Pagos a las personas del equipo: nómina laboral, contratistas y costos asociados (comisiones, liquidaciones). No incluye viáticos: esos van en Funcionamiento general.',
      'Servicios profesionales': 'Proveedores externos que prestan un servicio, como asesoría legal. No son personas del equipo.',
      'Funcionamiento general': 'Oficina y operación diaria: arriendo, servicios públicos, internet, celular, cafetería, mantenimiento, papelería, viáticos y eventos.',
      'Tecnología y software': 'Software y herramientas: suscripciones, inteligencia artificial, datos y automatización, analítica y nube (AWS, GCP).'
    },
    en: {
      'Personal': 'Payments to team members: payroll, contractors and related costs (commissions, severance). Travel is not included: it goes in General operations.',
      'Servicios profesionales': 'External providers delivering a service, such as legal advisory. They are not team members.',
      'Funcionamiento general': 'Office and daily operations: rent, utilities, internet, phone, cafeteria, maintenance, stationery, travel and events.',
      'Tecnología y software': 'Software and tools: subscriptions, artificial intelligence, data and automation, analytics and cloud (AWS, GCP).'
    }
  };
  var T = {
    es: {
      role: 'Administradora, puede editar', light: 'Claro', dark: 'Oscuro', soon: 'Pronto', title: 'Resumen financiero de Dapper',
      sub: function (d) { return 'Datos al ' + d + '. Los cortes se hacen a fin de mes, por eso el último mes cerrado es ' + '{m}' + '.'; },
      fYear: 'Año', fEnt: 'Entidad (gastos)', fBlk: 'Tipo de gasto', fView: 'Gráficas', abs: 'Cifras', all: 'Todas', allB: 'Todos', fMonth: 'Mes',
      tipYear: 'Años con datos en el Maestro. Los años futuros muestran solo gastos fijos programados.',
      tipView: 'Cifras: valor de cada mes. %: peso de cada tipo dentro del gasto del mes, y crecimiento frente al mes anterior en ingresos.',
      fNote: 'Año, entidad y tipo filtran todo lo de abajo. El mes se elige en las cifras del mes, o haciendo clic en una barra. Entidad y tipo afectan solo a los gastos.',
      mHead: 'Cifras del mes', cIng: 'INGRESOS', cGas: 'GASTOS', cRes: 'RESULTADO', oTitle: 'Otros indicadores',
      o1: 'Clientes con ingreso', o2: 'Ingreso promedio por cliente', o3: 'Concentración del mayor cliente', o4: 'Cuentas en negociación', o5: 'Contratos cerrados en el periodo',
      tipClosed: 'Valor de los contratos que se firmaron en el mes. No es lo que entra ni lo que se causa: sirve para ver el ciclo de venta. Se activa cuando los contratos tengan fecha de firma y valor firmado en el archivo de ingresos.',
      closedPend: 'Pendiente: fecha de firma', menu: 'Menú',
      tipArr: 'Ingreso recurrente anualizado: el ingreso del mes elegido multiplicado por 12. Es una cifra anual, pero se calcula con un solo mes, por eso cambia cuando cambias el mes.',
      tipClients: 'Cliente con ingreso causado en el mes. El país de cada cliente es donde se le factura, no donde usa Dapper. Ejemplo: inDrive usa toda Latinoamérica y aparece en Colombia porque se le factura allá.',
      tipPartial: function (ym) { return 'La nómina y los contratistas están cargados desde ' + ym + '. Antes de esa fecha el gasto no incluye personal, por eso es parcial.'; },
      tipRes: 'Es la diferencia: ingresos menos gastos. El margen es esa diferencia expresada como porcentaje de los ingresos. No es un margen bruto contable porque resta todos los gastos registrados. Mientras el gasto esté incompleto, el margen se ve más alto que el real.',
      tipTicket: 'Ingreso del mes dividido entre los clientes con ingreso en ese mes.',
      tipConc: 'Qué parte del ingreso del mes viene de un solo cliente. Si es alta, el ingreso depende de pocos clientes.',
      tipInc: 'Valor del contrato dividido entre sus meses, desde que inicia el servicio. No es la fecha de firma ni la de pago.',
      tipProp: 'Valor de la propuesta, no firmado. El valor firmado es un campo nuevo que se llena al cerrar el negocio.',
      noDeals: 'Aún no hay pestaña "Negociación" en el archivo de ingresos.',
      g1: 'Gastos por mes en', g5: 'Gastos por tipo', i1: 'Ingresos por mes en', p1: 'Ingresos y gastos por mes en',
      a1: 'Cuentas', a2: 'Clientes activos', a3: 'En negociación', a4: 'Valor propuesto en negociación', a6: 'Ver detalle de cuentas',
      upd: 'Actualizado', refresh: 'Actualizar', logout: 'Salir', loading: 'Actualizando...',
      chatBtn: 'Preguntar', chatTitle: 'Pregunta a tus datos', chatSub: 'Responde con las cifras del Maestro', close: 'Cerrar', ph: 'Escribe tu pregunta', send: 'Enviar',
      hello: 'Hola. Pregúntame por gastos, ingresos, ARR o cuentas. Respondo con los datos del Maestro.',
      gen: 'El chat con inteligencia artificial se conecta en una etapa siguiente. Por ahora respondo las tres preguntas de ejemplo con las cifras reales.'
    },
    en: {
      role: 'Administrator, can edit', light: 'Light', dark: 'Dark', soon: 'Soon', title: 'Dapper financial overview',
      fYear: 'Year', fEnt: 'Entity (expenses)', fBlk: 'Expense type', fView: 'Charts', abs: 'Figures', all: 'All', allB: 'All', fMonth: 'Month',
      tipYear: 'Years with data in the master file. Future years show scheduled fixed expenses only.',
      tipView: 'Figures: value for each month. %: share of each type within the month, and month-over-month growth for revenue.',
      fNote: 'Year, entity and type filter everything below. The month is chosen in the month figures, or by clicking a bar. Entity and type affect expenses only.',
      mHead: 'Month figures', cIng: 'REVENUE', cGas: 'EXPENSES', cRes: 'RESULT', oTitle: 'Other indicators',
      o1: 'Clients with revenue', o2: 'Average revenue per client', o3: 'Largest client concentration', o4: 'Accounts in negotiation', o5: 'Contracts closed in the period',
      tipClosed: 'Value of the contracts signed in the month. It is not cash in or revenue recognized: it shows the sales cycle. It turns on once contracts have a signing date and a signed value in the revenue file.',
      closedPend: 'Pending: signing date', menu: 'Menu',
      tipArr: 'Annualized recurring revenue: the chosen month\u2019s revenue times 12. It is an annual figure, but computed from one month, so it changes when you change the month.',
      tipClients: 'Client with revenue recognized in the month. Each client\u2019s country is where it is billed, not where it uses Dapper. Example: inDrive uses all of Latin America and shows under Colombia because it is billed there.',
      tipPartial: function (ym) { return 'Payroll and contractors are loaded from ' + ym + '. Before that, expenses exclude personnel, so they are partial.'; },
      tipRes: 'It is the difference: revenue minus expenses. Margin is that difference as a percentage of revenue. Not an accounting gross margin because it subtracts all recorded expenses. While expenses are incomplete, the margin looks higher than the real one.',
      tipTicket: 'Revenue for the month divided by the clients with revenue that month.',
      tipConc: 'Share of the month\u2019s revenue coming from a single client. If high, revenue depends on few clients.',
      tipInc: 'Contract value divided by its months, from the service start. Not the signing date or the payment date.',
      tipProp: 'Proposal value, not signed. Signed value is a new field filled in when the deal closes.',
      noDeals: 'There is no "Negociación" tab in the revenue file yet.',
      g1: 'Expenses by month in', g5: 'Expenses by type', i1: 'Revenue by month in', p1: 'Revenue and expenses by month in',
      a1: 'Accounts', a2: 'Active clients', a3: 'In negotiation', a4: 'Proposed value in negotiation', a6: 'See account detail',
      upd: 'Updated', refresh: 'Refresh', logout: 'Sign out', loading: 'Refreshing...',
      chatBtn: 'Ask', chatTitle: 'Ask your data', chatSub: 'Answers from the financial master file', close: 'Close', ph: 'Type your question', send: 'Send',
      hello: 'Hi. Ask me about expenses, revenue, ARR or accounts. I answer from the master file.',
      gen: 'The AI chat is connected in a later stage. For now I answer the three sample questions with the real figures.'
    }
  };
  var MONTHS = { es: ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'], en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] };
  var MONTHS_LONG_ES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  var PALETTE = ['var(--c1)', 'var(--c2)', 'var(--c3)', 'var(--c4)', 'var(--c5)', 'var(--c6)'];

  /* ---------- Estado ---------- */
  var ls = function (k, d) { try { return localStorage.getItem(k) || d; } catch (e) { return d; } };
  var S = { lang: ls('lang', 'es'), cur: ls('cur', 'COP'), theme: ls('theme', 'light'), year: null, month: 'closed', ent: 'all', blk: 'all', view: 'abs', per: 'ytd', pf: 0, pt: 11, nav: (window.innerWidth <= 800 ? 'closed' : ls('nav', 'open')), chatOpen: false, chat: [], busy: false };
  var D = null, root = document.getElementById('root');

  /* ---------- Utilidades ---------- */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }
  function nf(v, d) { d = d || 0; return v.toLocaleString(S.lang === 'es' ? 'es-CO' : 'en-US', { maximumFractionDigits: d, minimumFractionDigits: d }); }
  function tip(text, cls) { return '<span class="tp ' + (cls || '') + '"><b tabindex="0">i</b><i>' + esc(text) + '</i></span>'; }
  function bname(b) { return S.lang === 'en' && BLOCK_EN[b] ? BLOCK_EN[b] : b; }
  function btip(b) { return BLOCK_TIP[S.lang][b] || ''; }

  /* ---------- Modelo ---------- */
  function model() {
    var es = S.lang === 'es', TR = D.trm, t = T[S.lang], cop = S.cur === 'COP';
    var asOf = D.asOf, aY = +asOf.slice(0, 4), aM = +asOf.slice(5, 7);
    var cy = aM === 1 ? aY - 1 : aY, ci = aM === 1 ? 11 : aM - 2; // último mes cerrado
    var years = {}; D.G.forEach(function (r) { years[+r[0].slice(0, 4)] = 1; }); D.I.forEach(function (r) { years[r[0]] = 1; });
    var yl = Object.keys(years).map(Number).sort();
    var minInc = D.I.length ? Math.min.apply(null, D.I.map(function (r) { return r[0]; })) : 0;
    if (minInc) yl = yl.filter(function (y) { return y >= minInc; });
    if (!yl.length) yl = [cy];
    if (S.year === null || yl.indexOf(S.year) < 0) S.year = yl.indexOf(cy) >= 0 ? cy : yl[0];
    var Y = S.year;
    var endIdx = Y === cy ? ci : (Y < cy ? 11 : 11);
    var defM = Y === cy ? ci : (Y < cy ? 11 : 0);
    var mSel = S.month === 'closed' ? defM : +S.month;
    var blocks = [];
    ['Personal', 'Servicios profesionales', 'Funcionamiento general', 'Tecnología y software'].forEach(function (b) { blocks.push(b); });
    D.G.forEach(function (r) { if (blocks.indexOf(r[2]) < 0) blocks.push(r[2]); });
    var ents = []; D.G.forEach(function (r) { if (ents.indexOf(r[1]) < 0) ents.push(r[1]); });
    var color = {}; blocks.forEach(function (b, i) { color[b] = PALETTE[i % PALETTE.length]; });
    var per = S.per, ra = 0, rb = endIdx;
    if (per === 'full') rb = 11;
    else if (per.charAt(0) === 'Q') { ra = (+per.charAt(1) - 1) * 3; rb = ra + 2; }
    else if (per.charAt(0) === 'S') { ra = (+per.charAt(1) - 1) * 6; rb = ra + 5; }
    else if (per === 'custom') { ra = Math.min(+S.pf, +S.pt); rb = Math.max(+S.pf, +S.pt); }
    var rows = D.G.filter(function (r) { return +r[0].slice(0, 4) === Y && (S.ent === 'all' || r[1] === S.ent) && (S.blk === 'all' || r[2] === S.blk); });
    var tot = []; for (var i = 0; i < 12; i++) { var o = { all: 0 }; blocks.forEach(function (b) { o[b] = 0; }); tot.push(o); }
    rows.forEach(function (r) { var m = +r[0].slice(5) - 1; tot[m][r[2]] += r[4]; tot[m].all += r[4]; });
    var gas = tot.map(function (x) { return x.all; });
    var incU = Array(12).fill(0), cli = []; for (i = 0; i < 12; i++) cli.push({});
    D.I.forEach(function (r) { if (r[0] === Y && r[4] > 0) { incU[r[1] - 1] += r[4]; cli[r[1] - 1][r[2]] = (cli[r[1] - 1][r[2]] || 0) + r[4]; } });
    var inc = incU.map(function (v) { return v * TR; });
    var hasInc = incU.some(function (v) { return v > 0; });
    var sum = function (a, to) { return a.slice(0, to + 1).reduce(function (x, y) { return x + y; }, 0); };
    var firstPers = null; D.G.forEach(function (r) { if (r[2] === 'Personal' && (firstPers === null || r[0] < firstPers)) firstPers = r[0]; });
    var persOn = S.blk === 'all' || S.blk === 'Personal';
    var ymSel = Y + '-' + String(mSel + 1).padStart(2, '0');
    var partialM = persOn && firstPers !== null && ymSel < firstPers;
    var partialY = persOn && firstPers !== null && (Y + '-' + String(ra + 1).padStart(2, '0')) < firstPers;
    var persLabel = firstPers ? MONTHS[S.lang][+firstPers.slice(5) - 1] + ' ' + firstPers.slice(0, 4) : '';
    var eAll = Array(12).fill(null), eSel = Array(12).fill(null), hasEq = !!(D.E && D.E.keys);
    if (hasEq) for (i = 0; i < 12; i++) { var ki = D.E.keys.indexOf(Y * 100 + i + 1); if (ki >= 0) { eAll[i] = D.E.all[ki]; eSel[i] = D.E.sel[ki]; } }
    var pers = Array(12).fill(0); D.G.forEach(function (r) { if (r[2] === 'Personal' && +r[0].slice(0, 4) === Y) pers[+r[0].slice(5) - 1] += r[4]; });
    var arr = inc.map(function (v) { return v * 12; });
    var arrAll = arr.map(function (v, k) { return v > 0 && eAll[k] > 0 ? v / eAll[k] : null; });
    var arrSel = arr.map(function (v, k) { return v > 0 && eSel[k] > 0 ? v / eSel[k] : null; });
    var ratio = inc.map(function (v, k) { return v > 0 && pers[k] > 0 ? pers[k] / v : null; });
    return { eAll: eAll, eSel: eSel, hasEq: hasEq, pers: pers, arr: arr, arrAll: arrAll, arrSel: arrSel, ratio: ratio, es: es, TR: TR, t: t, cop: cop, cy: cy, ci: ci, yl: yl, Y: Y, endIdx: endIdx, mSel: mSel, blocks: blocks, ents: ents, color: color, tot: tot, gas: gas, incU: incU, inc: inc, cli: cli, hasInc: hasInc, sum: sum, ra: ra, rb: rb, per: per, rsum: function (a, lo, hi) { return a.slice(lo, hi + 1).reduce(function (x, y) { return x + y; }, 0); }, partialM: partialM, partialY: partialY, persLabel: persLabel };
  }
  function short(M, c) { return M.cop ? nf(c / 1e6, 1) + ' M' : 'US$ ' + nf(c / M.TR / 1000, 1) + (M.es ? ' mil' : 'k'); }
  function full(M, c) { return M.cop ? 'COP ' + nf(c) : 'US$ ' + nf(c / M.TR); }

  /* ---------- Vistas ---------- */
  function kp(cls, label, tp, val, sub) { return '<div class="kp ' + cls + '"><div class="l">' + label + (tp || '') + '</div><div class="v">' + val + '</div><div class="s">' + sub + '</div></div>'; }
  function barBtn(i, mSel, tipTxt, inner, top) { return '<button class="bar' + (i === mSel ? ' sel' : '') + '" data-a="month" data-v="' + i + '" title="' + esc(tipTxt) + '" aria-label="' + esc(tipTxt) + '"><div class="t">' + (top || '') + '</div>' + inner + '</button>'; }
  function monthRow(M) { return '<div class="mon">' + MONTHS[S.lang].map(function (m, i) { return '<div class="' + (i === M.mSel ? 'sel' : '') + '">' + m + '</div>'; }).join('') + '</div>'; }

  function view() {
    var M = model(), t = M.t, es = M.es, Y = M.Y, mSel = M.mSel, TR = M.TR, pct = S.view === 'pct';
    var MN = MONTHS[S.lang], mLabel = MN[mSel] + ' ' + Y;
    var mIng = M.inc[mSel], mGas = M.gas[mSel], mRes = mIng - mGas;
    var prev = mSel > 0 ? M.inc[mSel - 1] : 0;
    var growth = (prev > 0 && M.hasInc) ? (mIng / prev - 1) * 100 : null;
    var ra = M.ra, rb = M.rb, yIng = M.hasInc ? M.rsum(M.inc, ra, rb) : 0, yGas = M.rsum(M.gas, ra, rb), yRes = yIng - yGas;
    var nMonthsG = Math.max(1, M.gas.slice(ra, rb + 1).filter(function (v) { return v > 0; }).length);
    var nMonthsI = Math.max(1, M.inc.slice(ra, rb + 1).filter(function (v) { return v > 0; }).length);
    var cm = M.cli[mSel], cn = Object.keys(cm).map(function (k) { return [k, cm[k]]; }).sort(function (a, b) { return b[1] - a[1]; }), nCli = cn.length, mUsd = M.incU[mSel];
    var marg = function (r, i, p) { return i > 0 ? (es ? 'Ingresos menos gastos. Margen: ' : 'Revenue minus expenses. Margin: ') + nf(r / i * 100, 1) + (es ? '% de los ingresos' : '% of revenue') + (p ? (es ? ' (gasto parcial)' : ' (partial expenses)') : '') : ''; };
    var dealsOk = D.deals !== null && D.deals !== undefined;
    var pipeN = dealsOk ? D.deals.length : 0, pipeV = dealsOk ? D.deals.reduce(function (a, d) { return a + d.propuesto; }, 0) * TR : 0;
    var closedTxt = MN[M.ci] + ' ' + M.cy;
    var asOfTxt = (function () { var p = D.asOf.split('-'); return es ? (+p[2]) + ' de ' + MONTHS_LONG_ES[+p[1] - 1] + ' de ' + p[0] : D.asOf; })();
    var partTip = t.tipPartial(M.persLabel);

    var monthOpts = '<option value="closed"' + (S.month === 'closed' ? ' selected' : '') + '>' + (es ? 'Último mes cerrado' : 'Latest closed month') + (Y === M.cy ? ' (' + MN[M.ci] + ' ' + Y + ')' : '') + '</option>' +
      MN.map(function (m, i) { return '<option value="' + i + '"' + (S.month !== 'closed' && +S.month === i ? ' selected' : '') + '>' + m + ' ' + Y + '</option>'; }).join('');

    var html = '';
    html += '<div class="head"><div><h1>' + t.title + '</h1><div class="sub">' + (es ? 'Datos al ' + asOfTxt + '. Los cortes se hacen a fin de mes, por eso el último mes cerrado es ' + MONTHS_LONG_ES[M.ci] + '.' : 'Data as of ' + D.asOf + '. Cutoffs are made at month end, so the latest closed month is ' + MN[M.ci] + '.') + '</div></div>' +
      '<div class="bar-info"><span>' + t.upd + ' ' + new Date(D.updatedAt).toLocaleTimeString(es ? 'es-CO' : 'en-US', { hour: '2-digit', minute: '2-digit' }) + (D.source === 'sample' ? ' · ' + (es ? 'datos de ejemplo' : 'sample data') : '') + ' · TRM ' + nf(TR, 2) + '</span><button data-a="refresh">' + (S.busy ? t.loading : t.refresh) + '</button></div></div>';

    html += '<div class="filters">' +
      '<div class="f"><span>' + t.fYear + tip(t.tipYear) + '</span><div class="chips">' + M.yl.map(function (y) { return '<button data-a="year" data-v="' + y + '"' + (y === Y ? ' class="on"' : '') + '>' + y + '</button>'; }).join('') + '</div></div>' +
      '<label>' + t.fEnt + '<select data-s="ent"><option value="all">' + t.all + '</option>' + M.ents.map(function (e) { return '<option' + (S.ent === e ? ' selected' : '') + '>' + esc(e) + '</option>'; }).join('') + '</select></label>' +
      '<label>' + t.fBlk + '<select data-s="blk"><option value="all">' + t.allB + '</option>' + M.blocks.map(function (b) { return '<option value="' + esc(b) + '"' + (S.blk === b ? ' selected' : '') + '>' + esc(bname(b)) + '</option>'; }).join('') + '</select></label>' +
      '<div class="f"><span>' + t.fView + tip(t.tipView, 'tpr') + '</span><div class="seg"><button data-a="view" data-v="abs"' + (!pct ? ' class="on"' : '') + '>' + t.abs + '</button><button data-a="view" data-v="pct"' + (pct ? ' class="on"' : '') + '>%</button></div></div>' +
      '<div class="note">' + t.fNote + '</div></div>';

    // cifras del mes
    html += '<div><div class="sec-h"><h2>' + t.mHead + '</h2><label>' + t.fMonth + '<select data-s="month">' + monthOpts + '</select></label></div><div class="grid g4">' +
      kp('i', t.cIng, '', M.hasInc ? short(M, mIng) : '—', growth === null ? (M.hasInc ? '' : (es ? 'Sin ingresos cargados en ' + Y : 'No revenue loaded for ' + Y)) : (growth >= 0 ? '+' : '') + nf(growth, 1) + '% ' + (es ? 'frente a ' : 'vs ') + MN[mSel - 1]) +
      kp('g', t.cGas, M.partialM ? tip(partTip) : '', mGas > 0 ? short(M, mGas) : '—', es ? 'Suma de todos los gastos del mes' : 'Sum of all expenses for the month') +
      kp('r', t.cRes, tip(t.tipRes), M.hasInc && mGas > 0 ? short(M, mRes) : '—', M.hasInc && mGas > 0 ? marg(mRes, mIng, M.partialM) : '') +
      kp('i', 'ARR', tip(t.tipArr, 'tpr'), M.hasInc ? short(M, mIng * 12) : '—', M.hasInc ? (es ? 'Ingreso de ' + mLabel + ' por 12' : mLabel + ' revenue times 12') : '') +
      '</div></div>';

    // cifras del periodo
    var rangeTxt = (ra === rb ? MN[ra] : MN[ra] + (es ? ' a ' : ' to ') + MN[rb]) + ' ' + Y;
    var perOpts = [['ytd', (es ? 'Año a la fecha' : 'Year to date') + (Y === M.cy ? ' (' + (es ? 'hasta ' : 'through ') + MN[M.endIdx] + ')' : '')], ['full', es ? 'Año completo' : 'Full year'],
      ['Q1', (es ? 'Trimestre ' : 'Quarter ') + '1'], ['Q2', (es ? 'Trimestre ' : 'Quarter ') + '2'], ['Q3', (es ? 'Trimestre ' : 'Quarter ') + '3'], ['Q4', (es ? 'Trimestre ' : 'Quarter ') + '4'],
      ['S1', (es ? 'Semestre ' : 'Half ') + '1'], ['S2', (es ? 'Semestre ' : 'Half ') + '2'], ['custom', es ? 'Personalizado' : 'Custom']];
    var perSel = '<label>' + (es ? 'Periodo' : 'Period') + '<select data-s="per">' + perOpts.map(function (o) { return '<option value="' + o[0] + '"' + (S.per === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select></label>';
    if (S.per === 'custom') {
      var mo = function (k, cur) { return '<select data-s="' + k + '">' + MN.map(function (m, i) { return '<option value="' + i + '"' + (+cur === i ? ' selected' : '') + '>' + m + '</option>'; }).join('') + '</select>'; };
      perSel += '<label>' + (es ? 'Desde' : 'From') + mo('pf', S.pf) + '</label><label>' + (es ? 'Hasta' : 'To') + mo('pt', S.pt) + '</label>';
    }
    var openNames = []; if (Y === M.cy) for (var oi = M.ci + 1; oi <= rb; oi++) openNames.push(MN[oi]);
    var perNote = Y > M.cy ? (es ? 'Valores programados: aún no hay cierre para este año.' : 'Scheduled values: this year has no closing yet.') :
      (openNames.length ? (es ? 'Incluye ' + openNames.join(', ') + ', que aún no está' + (openNames.length > 1 ? 'n' : '') + ' cerrado' + (openNames.length > 1 ? 's' : '') + '.' : 'Includes ' + openNames.join(', ') + ', not closed yet.') : '');
    var avgTxt = es ? 'Suma de los meses. Promedio mensual ' : 'Sum of the months. Monthly average ';
    var gh = function (txt) { return '<div class="grp">' + txt + '</div>'; };
    var pend = function (lbl, tp, sub) { return '<div class="card sm"><div class="l">' + lbl + tip(tp, 'tpr') + '</div><div class="v">—</div><small>' + sub + '</small></div>'; };
    html += '<div><div class="sec-h"><div><h2>' + (es ? 'Cifras del periodo: ' : 'Period figures: ') + rangeTxt + '</h2>' + (perNote ? '<div class="sub">' + perNote + '</div>' : '') + '</div><div class="selrow">' + perSel + '</div></div>' +
      gh(es ? 'Ingresos' : 'Revenue') + '<div class="grid g5">' +
      kp('i', es ? 'CAUSADO' : 'ACCRUED', tip(es ? 'Ingreso que corresponde al periodo según el contrato (valor dividido entre sus meses desde el inicio del servicio). No es lo que se facturó ni lo que entró en caja.' : 'Revenue earned in the period per contract. Not invoiced, not cash.'), M.hasInc ? short(M, yIng) : '—', M.hasInc ? avgTxt + short(M, yIng / nMonthsI) : (es ? 'Sin datos' : 'No data')) +
      pend(es ? 'RECAUDADO' : 'COLLECTED', es ? 'Dinero que entró en el periodo, según los pagos registrados en la pestaña "Facturas y pagos" del archivo de ingresos.' : 'Cash received in the period, from the payments registered.', es ? 'Pendiente: revisión de pagos' : 'Pending: payments review') +
      pend(es ? 'FACTURADO' : 'INVOICED', es ? 'Valor de las facturas emitidas en el periodo. Hoy las facturas no tienen valor cargado.' : 'Value of invoices issued in the period.', es ? 'Pendiente: valor de facturas' : 'Pending: invoice values') +
      pend(es ? 'POR COBRAR' : 'RECEIVABLE', es ? 'Facturado menos recaudado. Se activa cuando las facturas tengan valor.' : 'Invoiced minus collected.', es ? 'Pendiente: valor de facturas' : 'Pending: invoice values') +
      '<div class="card sm"><div class="l">' + t.o5 + tip(t.tipClosed, 'tpr') + '</div><div class="v">—</div><small>' + t.closedPend + '</small></div>' +
      '</div><div class="grid g4" style="margin-top:14px">' +
      '<div class="card sm"><div class="l">' + t.o1 + tip(t.tipClients) + '</div><div class="v">' + (M.hasInc ? nCli : '—') + '</div><small>' + mLabel + '</small></div>' +
      '<div class="card sm"><div class="l">' + t.o2 + tip(t.tipTicket) + '</div><div class="v">' + (M.hasInc && nCli > 0 ? short(M, mIng / nCli) : '—') + '</div><small>' + mLabel + '</small></div>' +
      '<div class="card sm"><div class="l">' + t.o3 + tip(t.tipConc) + '</div><div class="v">' + (M.hasInc && nCli > 0 ? nf(cn[0][1] / mUsd * 100, 0) + '% <small>' + esc(cn[0][0]) + '</small>' : '—') + '</div><small>' + mLabel + '</small></div>' +
      '<div class="card sm"><div class="l">' + t.o4 + tip(dealsOk ? t.tipProp : t.noDeals, 'tpr') + '</div><div class="v">' + (dealsOk ? pipeN : '—') + '</div>' + (dealsOk ? '<small>' + short(M, pipeV) + (es ? ' propuestos' : ' proposed') + '</small>' : '') + '</div>' +
      '</div>' +
      gh(es ? 'Gastos' : 'Expenses') + '<div class="grid g3">' +
      kp('g', es ? 'TOTAL GASTOS' : 'TOTAL EXPENSES', M.partialY ? tip(partTip) : '', yGas > 0 ? short(M, yGas) : '—', avgTxt + short(M, yGas / nMonthsG)) +
      '</div>' +
      gh(es ? 'Equipo' : 'Team') + '<div class="grid g4">' +
      '<div class="card sm"><div class="l">' + (es ? 'Personas en el equipo' : 'People on the team') + tip(es ? 'Personas que trabajaron en el mes, de nómina y por contrato, incluidos Luis Alberto, Ingrid y Marina.' : 'People who worked in the month, payroll and contractors.', 'tpr') + '</div><div class="v">' + (M.hasEq && M.eAll[mSel] !== null ? M.eAll[mSel] : '—') + '</div><small>' + (M.hasEq && M.eSel[mSel] !== null ? (es ? 'Equipo Dapper: ' : 'Dapper team: ') + M.eSel[mSel] : '') + ' · ' + mLabel + '</small></div>' +
      '<div class="card sm"><div class="l">' + (es ? 'ARR por persona (todos)' : 'ARR per person (all)') + tip(es ? 'ARR del mes (ingreso causado por 12) dividido entre todas las personas que trabajaron ese mes, de nómina y por contrato.' : 'ARR of the month divided by everyone who worked that month.', 'tpr') + '</div><div class="v">' + (M.arrAll[mSel] !== null ? short(M, M.arrAll[mSel]) : '—') + '</div><small>' + mLabel + '</small></div>' +
      '<div class="card sm"><div class="l">' + (es ? 'ARR por persona (equipo Dapper)' : 'ARR per person (Dapper team)') + tip(es ? 'ARR del mes dividido entre las 22 personas que Dapper presenta como su equipo (ver hoja Equipo por mes del archivo de personal).' : 'ARR of the month divided by the people Dapper presents as its team.', 'tpr') + '</div><div class="v">' + (M.arrSel[mSel] !== null ? short(M, M.arrSel[mSel]) : '—') + '</div><small>' + mLabel + '</small></div>' +
      '<div class="card sm"><div class="l">' + (es ? 'Costo de personal sobre ingresos' : 'Personnel cost over revenue') + (M.partialY ? tip(partTip) : tip(es ? 'Gasto de Personal dividido entre el ingreso causado del periodo. No depende de los filtros de entidad ni de tipo de gasto.' : 'Personnel expense divided by revenue in the period.', 'tpr')) + '</div><div class="v">' + (yIng > 0 && M.rsum(M.pers, ra, rb) > 0 ? nf(M.rsum(M.pers, ra, rb) / yIng * 100, 1) + '%' : '—') + '</div><small>' + (yIng > 0 ? short(M, M.rsum(M.pers, ra, rb)) + (es ? ' de ' : ' of ') + short(M, yIng) : '') + '</small></div>' +
      '</div>' +
      gh(es ? 'Resultado' : 'Result') + '<div class="grid g3">' +
      kp('r', t.cRes, tip(t.tipRes, 'tpr'), M.hasInc ? short(M, yRes) : '—', M.hasInc && yGas > 0 ? marg(yRes, yIng, M.partialY) : '') +
      '</div></div>';

    // gastos por mes (apilado) + por tipo
    var gmax = Math.max.apply(null, [1].concat(M.gas));
    var gb = M.tot.map(function (x, i) {
      var segs = M.blocks.filter(function (b) { return x[b] > 0; }).map(function (b) { return '<div style="height:' + (Math.round((pct ? x[b] / x.all : x[b] / gmax) * 190 * 10) / 10) + 'px;background:' + M.color[b] + '"></div>'; }).join('');
      var tp2 = MN[i] + ' ' + Y + ': ' + full(M, x.all) + (x.all > 0 ? ' (' + M.blocks.filter(function (b) { return x[b] > 0; }).map(function (b) { return bname(b) + ' ' + nf(x[b] / x.all * 100, 0) + '%'; }).join(', ') + ')' : '');
      return barBtn(i, mSel, tp2, '<div class="stack">' + segs + '</div>', pct ? '' : (x.all > 0 ? (M.cop ? nf(x.all / 1e6, 0) : nf(x.all / TR / 1000, 0)) : ''));
    }).join('');
    var legend = M.blocks.map(function (b) { return '<span><i class="sw" style="background:' + M.color[b] + '"></i>' + esc(bname(b)) + (btip(b) ? tip(btip(b)) : '') + '</span>'; }).join('');
    var sx = M.tot[mSel];
    var types = M.blocks.filter(function (b) { return S.blk === 'all' || S.blk === b; }).map(function (b) {
      return '<div class="trow"><div class="top2"><span>' + esc(bname(b)) + '</span><b>' + full(M, sx[b]) + '</b></div><div class="track"><i style="background:' + M.color[b] + ';width:' + (sx.all > 0 ? Math.round(sx[b] / sx.all * 1000) / 10 : 0) + '%"></i></div><div class="pc">' + (sx.all > 0 ? nf(sx[b] / sx.all * 100, 1) : '0') + '%</div></div>';
    }).join('');
    html += '<div class="row"><div class="card w3"><div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px"><h2>' + t.g1 + ' ' + Y + '</h2><div class="legend">' + legend + '</div></div>' +
      '<div class="bars" style="height:230px">' + gb + '</div>' + monthRow(M) + '</div>' +
      '<div class="card w2"><h2>' + t.g5 + '</h2><div class="sub" style="margin-bottom:18px">' + mLabel + '</div><div style="display:flex;flex-direction:column;gap:16px">' + types +
      '<div style="display:flex;justify-content:space-between;font-size:16px;font-weight:600;padding-top:12px;border-top:1px solid var(--ln)"><span>Total</span><span>' + full(M, sx.all) + '</span></div></div></div></div>';

    // ingresos por mes + cuentas
    var imax = Math.max.apply(null, [1].concat(M.inc));
    var ib = M.inc.map(function (v, i) {
      var g = (i > 0 && M.inc[i - 1] > 0) ? (v / M.inc[i - 1] - 1) * 100 : null;
      var top = !M.hasInc ? '' : (pct ? (g === null ? '' : (g >= 0 ? '+' : '') + nf(g, 0) + '%') : (M.cop ? nf(v / 1e6, 0) : nf(v / TR / 1000, 0)));
      return barBtn(i, mSel, MN[i] + ' ' + Y + ': ' + (M.hasInc ? full(M, v) : '-'), '<div style="width:100%;height:' + (M.hasInc ? Math.round(v / imax * 150) : 0) + 'px;background:var(--ok)"></div>', top);
    }).join('');
    html += '<div class="row"><div class="card w3"><h2>' + t.i1 + ' ' + Y + tip(t.tipInc) + '</h2><div class="sub">' + (M.hasInc ? (M.cop ? (es ? 'Millones de COP' : 'Millions of COP') : (es ? 'Miles de US$' : 'US$ thousands')) + (pct ? (es ? '. Se muestra el cambio frente al mes anterior.' : '. Showing change vs previous month.') : '') : (es ? 'Aún no hay ingresos cargados para este año.' : 'No revenue loaded for this year yet.')) + '</div>' +
      '<div class="bars" style="height:190px">' + ib + '</div>' + monthRow(M) +
      '<div class="detail">' + (M.hasInc ? MN[mSel] + ' ' + Y + ': ' + full(M, mIng) + '  ·  ARR ' + full(M, mIng * 12) + '  ·  ' + nCli + (es ? ' clientes' : ' clients') : '') + '</div></div>' +
      '<div class="card w2" style="display:flex;flex-direction:column;gap:16px"><h2>' + t.a1 + '</h2><div class="grid" style="grid-template-columns:repeat(2,minmax(0,1fr));gap:12px">' +
      '<div style="background:var(--ib);border-radius:10px;padding:16px"><div style="font-size:30px;font-weight:600;color:var(--ok)">' + (M.hasInc ? nCli : '—') + '</div><div style="font-size:14px">' + t.a2 + tip(t.tipClients) + '</div></div>' +
      '<div style="background:var(--sf);border-radius:10px;padding:16px"><div style="font-size:30px;font-weight:600;color:var(--ac)">' + (dealsOk ? pipeN : '—') + '</div><div style="font-size:14px">' + t.a3 + '</div></div></div>' +
      '<div style="font-size:15px;color:var(--mu)">' + t.a4 + tip(dealsOk ? t.tipProp : t.noDeals) + ' <strong style="color:var(--ac)">' + (dealsOk ? short(M, pipeV) : '—') + '</strong></div>' +
      '<span style="font-weight:600;font-size:15px;color:var(--mu);opacity:.6">' + t.a6 + ' (' + t.soon.toLowerCase() + ')</span></div></div>';

    // ARR, ARR por persona, costo de personal sobre ingresos
    var unitTxt = M.cop ? (es ? 'Millones de COP' : 'Millions of COP') : (es ? 'Miles de US$' : 'US$ thousands');
    var cv = function (v) { return M.cop ? v / 1e6 : v / TR / 1000; };
    var amax = Math.max.apply(null, [1].concat(M.arr)), rmax = Math.max.apply(null, [0.01].concat(M.ratio.map(function (x) { return x || 0; })));
    var ab = M.arr.map(function (v, i) {
      return barBtn(i, mSel, MN[i] + ' ' + Y + ': ARR ' + (v > 0 ? full(M, v) : '-'), '<div style="width:100%;height:' + (v > 0 ? Math.round(v / amax * 150) : 0) + 'px;background:var(--ok)"></div>', v > 0 ? nf(cv(v), 0) : '');
    }).join('');
    var rb2 = M.ratio.map(function (v, i) {
      return barBtn(i, mSel, MN[i] + ' ' + Y + ': ' + (v === null ? '-' : nf(v * 100, 1) + '% (' + full(M, M.pers[i]) + (es ? ' de ' : ' of ') + full(M, M.inc[i]) + ')'), '<div style="width:100%;height:' + (v === null ? 0 : Math.round(v / rmax * 150)) + 'px;background:var(--ac)"></div>', v === null ? '' : nf(v * 100, 0) + '%');
    }).join('');
    html += '<div class="row"><div class="card w3"><h2>' + (es ? 'ARR por mes ' : 'ARR by month ') + Y + tip(t.tipArr) + '</h2><div class="sub">' + unitTxt + '</div><div class="bars" style="height:190px">' + ab + '</div>' + monthRow(M) + '</div>' +
      '<div class="card w2"><h2>' + (es ? 'Costo de personal sobre ingresos' : 'Personnel cost over revenue') + tip(es ? 'Gasto de Personal de cada mes dividido entre el ingreso causado de ese mes. Si el mes aún no tiene ingresos cargados no se muestra.' : 'Personnel expense over revenue, by month.') + '</h2><div class="sub">' + (es ? 'Porcentaje de los ingresos' : 'Percent of revenue') + '</div><div class="bars" style="height:190px">' + rb2 + '</div>' + monthRow(M) + '</div></div>';
    var lineChart = function (series) {
      var W = 960, H = 280, L = 50, R = 14, Tp = 14, B = 26, all = [];
      series.forEach(function (sr) { sr.v.forEach(function (x) { if (x !== null) all.push(cv(x)); }); });
      if (!all.length) return '<div class="sub">' + (es ? 'Aún no hay datos para este año.' : 'No data for this year yet.') + '</div>';
      var mx = Math.max.apply(null, all) * 1.1, mn = 0, xs = function (i) { return L + (W - L - R) * i / 11; }, ys = function (x) { return Tp + (H - Tp - B) * (1 - (cv(x) - mn) / (mx - mn)); };
      var g = '';
      for (var k = 0; k <= 3; k++) { var yy = Tp + (H - Tp - B) * k / 3; g += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + yy + '" y2="' + yy + '" stroke="var(--ln)"/><text x="' + (L - 6) + '" y="' + (yy + 4) + '" text-anchor="end" font-size="11" fill="var(--mu)">' + nf(mx * (1 - k / 3), 0) + '</text>'; }
      MN.forEach(function (m, i) { g += '<text x="' + xs(i) + '" y="' + (H - 8) + '" text-anchor="middle" font-size="11" fill="' + (i === mSel ? 'var(--tx)' : 'var(--mu)') + '">' + m + '</text>'; });
      series.forEach(function (sr) {
        var pts = [], d = '';
        sr.v.forEach(function (x, i) { if (x !== null) { pts.push(i); d += (d ? 'L' : 'M') + xs(i).toFixed(1) + ' ' + ys(x).toFixed(1); } });
        g += '<path d="' + d + '" fill="none" stroke="' + sr.c + '" stroke-width="2.5"/>';
        pts.forEach(function (i) { g += '<circle cx="' + xs(i).toFixed(1) + '" cy="' + ys(sr.v[i]).toFixed(1) + '" r="' + (i === mSel ? 5 : 3.5) + '" fill="' + sr.c + '"><title>' + MN[i] + ' ' + Y + ' · ' + sr.n + ': ' + full(M, sr.v[i]) + '</title></circle>'; });
        var li = pts[pts.length - 1]; if (li !== undefined) g += '<text x="' + (xs(li) - 4) + '" y="' + (ys(sr.v[li]) - 10) + '" text-anchor="end" font-size="12" font-weight="600" fill="' + sr.c + '">' + nf(cv(sr.v[li]), 0) + '</text>';
      });
      return '<svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;height:auto;display:block" role="img">' + g + '</svg>';
    };
    html += '<div class="card"><div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px"><h2>' + (es ? 'ARR por persona en el tiempo ' : 'ARR per person over time ') + Y + tip(es ? 'ARR del mes (ingreso causado por 12) dividido entre las personas que trabajaron ese mes. Una línea cuenta a todo el equipo, incluidos los de prestación de servicios; la otra solo al equipo Dapper.' : 'Monthly ARR divided by the people who worked that month.') + '</h2><div class="legend"><span><i class="sw" style="background:var(--ac)"></i>' + (es ? 'Todo el equipo' : 'Everyone') + '</span><span><i class="sw" style="background:var(--ok)"></i>' + (es ? 'Equipo Dapper' : 'Dapper team') + '</span></div></div>' +
      '<div class="sub">' + unitTxt + (es ? ' por persona' : ' per person') + '</div>' +
      (M.hasEq ? lineChart([{ n: es ? 'Todo el equipo' : 'Everyone', v: M.arrAll, c: 'var(--ac)' }, { n: es ? 'Equipo Dapper' : 'Dapper team', v: M.arrSel, c: 'var(--ok)' }]) : '<div class="sub">' + (es ? 'Falta la hoja "Datos equipo" en el Maestro.' : 'The "Datos equipo" sheet is missing in the Maestro.') + '</div>') +
      '<div class="detail">' + (M.arrAll[mSel] !== null ? MN[mSel] + ' ' + Y + ': ' + M.eAll[mSel] + (es ? ' personas, ' : ' people, ') + full(M, M.arrAll[mSel]) + (es ? ' por persona' : ' per person') + (M.arrSel[mSel] !== null ? '  ·  ' + (es ? 'equipo Dapper (' : 'Dapper team (') + M.eSel[mSel] + '): ' + full(M, M.arrSel[mSel]) : '') : '') + '</div></div>';

    // ingresos vs gastos
    var pmax = Math.max.apply(null, [1].concat(M.inc, M.gas));
    var pb = M.inc.map(function (v, i) {
      var g = M.gas[i], r = v - g;
      var tp3 = MN[i] + ' ' + Y + ': ' + (es ? 'ingresos ' : 'revenue ') + full(M, v) + ' · ' + (es ? 'gastos ' : 'expenses ') + full(M, g) + ' · ' + (es ? 'resultado ' : 'result ') + full(M, r);
      return barBtn(i, mSel, tp3, '<div style="width:100%;display:flex;align-items:flex-end;gap:3px;height:160px"><div style="flex:1;height:' + Math.round(v / pmax * 150) + 'px;background:var(--ok)"></div><div style="flex:1;height:' + Math.round(g / pmax * 150) + 'px;background:var(--bad)"></div></div>', '');
    }).join('');
    html += '<div class="card"><div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px"><h2>' + t.p1 + ' ' + Y + tip(t.tipRes) + '</h2><div class="legend"><span><i class="sw" style="background:var(--ok)"></i>' + t.cIng + '</span><span><i class="sw" style="background:var(--bad)"></i>' + t.cGas + '</span></div></div>' +
      '<div class="bars" style="height:170px">' + pb + '</div>' + monthRow(M) +
      '<div class="detail">' + MN[mSel] + ' ' + Y + ': ' + (es ? 'ingresos ' : 'revenue ') + full(M, mIng) + '  ·  ' + (es ? 'gastos ' : 'expenses ') + full(M, mGas) + '  ·  ' + (es ? 'resultado ' : 'result ') + full(M, mRes) + (mIng > 0 ? ' (' + nf(mRes / mIng * 100, 1) + '%)' : '') + '</div></div>';
    return html;
  }

  function sunIcon() { return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>'; }
  function moonIcon() { return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>'; }

  function shell(inner) {
    var t = T[S.lang], dark = S.theme === 'dark';
    var navOpen = S.nav !== 'closed';
    return '<div class="layout' + (navOpen ? '' : ' nav-closed') + '"><aside class="side"><div class="logo"><img src="/logo.png" alt="Dapper"></div><nav class="nav"><a class="on" href="/">' + (S.lang === 'es' ? 'Resumen' : 'Overview') + '</a><span>' + (S.lang === 'es' ? 'Gastos' : 'Expenses') + '<small>' + t.soon + '</small></span><span>' + (S.lang === 'es' ? 'Ingresos' : 'Revenue') + '<small>' + t.soon + '</small></span></nav></aside><div class="scrim" data-a="nav"></div>' +
      '<main class="main"><div class="top"><button class="burger" data-a="nav" title="' + t.menu + '" aria-label="' + t.menu + '"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg></button>' +
      '<div class="seg"><button data-a="theme" data-v="light" title="' + t.light + '" aria-label="' + t.light + '"' + (!dark ? ' class="on"' : '') + '>' + sunIcon() + '</button><button data-a="theme" data-v="dark" title="' + t.dark + '" aria-label="' + t.dark + '"' + (dark ? ' class="on"' : '') + '>' + moonIcon() + '</button></div>' +
      '<div class="seg"><button data-a="lang" data-v="es"' + (S.lang === 'es' ? ' class="on"' : '') + '>ES</button><button data-a="lang" data-v="en"' + (S.lang === 'en' ? ' class="on"' : '') + '>EN</button></div>' +
      '<div class="seg"><button data-a="cur" data-v="COP"' + (S.cur === 'COP' ? ' class="on"' : '') + '>COP</button><button data-a="cur" data-v="USD"' + (S.cur === 'USD' ? ' class="on"' : '') + '>USD</button></div>' +
      '<div class="user"><b class="av">WS</b><div><b style="font-weight:600">Wendy Sánchez</b><small>' + t.role + '</small></div></div>' +
      '<button data-a="logout" style="background:none;border:0;color:var(--mu);font-size:14px;text-decoration:underline">' + t.logout + '</button></div>' +
      '<div class="content">' + inner + '</div></main><div id="chat"></div></div><div id="fab"></div>';
  }

  /* ---------- Chat ---------- */
  function chatAnswers() {
    var M = model(), es = M.es, mSel = M.mSel, Y = M.Y;
    var yG = M.sum(M.gas, M.endIdx), yI = M.sum(M.inc, M.endIdx), mI = M.inc[mSel];
    var n = D.deals ? D.deals.length : 0, v = D.deals ? D.deals.reduce(function (a, d) { return a + d.propuesto; }, 0) : 0;
    var cc = Object.keys(M.cli[mSel]).length, MN = MONTHS[S.lang];
    return es ? [
      ['¿Cuánto son los gastos de ' + Y + '?', 'Los gastos de ' + Y + ' hasta ' + MN[M.endIdx] + ' suman ' + full(M, yG) + (M.partialY ? '. Es parcial: el personal está cargado solo desde ' + M.persLabel + '.' : '.')],
      ['¿Cuál es el ARR actual?', 'El ARR con el ingreso de ' + MN[mSel] + ' ' + Y + ' es ' + full(M, mI * 12) + ', con ' + cc + ' clientes con ingreso en el mes.'],
      ['¿Cuántas cuentas hay en negociación?', D.deals ? 'Hay ' + n + ' cuentas en negociación con un valor propuesto de US$ ' + nf(v) + '. Es valor de propuesta, no firmado.' : 'Todavía no hay datos de negociación en el archivo de ingresos.']
    ] : [
      ['How much are ' + Y + ' expenses?', Y + ' expenses through ' + MN[M.endIdx] + ' total ' + full(M, yG) + (M.partialY ? '. It is partial: personnel is loaded only from ' + M.persLabel + '.' : '.')],
      ['What is the current ARR?', 'ARR based on ' + MN[mSel] + ' ' + Y + ' revenue is ' + full(M, mI * 12) + ', with ' + cc + ' clients with revenue in the month.'],
      ['How many accounts are in negotiation?', D.deals ? 'There are ' + n + ' accounts in negotiation with a proposed value of US$ ' + nf(v) + '. This is proposal value, not signed.' : 'There is no negotiation data in the revenue file yet.']
    ];
  }
  function renderChat() {
    var t = T[S.lang], c = document.getElementById('chat'), f = document.getElementById('fab');
    if (!c || !f) return;
    if (!S.chatOpen) { c.innerHTML = ''; f.innerHTML = '<button class="fab" data-a="chat-open"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg>' + t.chatBtn + '</button>'; return; }
    f.innerHTML = '';
    var qa = chatAnswers();
    c.innerHTML = '<aside class="chat"><div class="hd"><div><b>' + t.chatTitle + '</b><small>' + t.chatSub + '</small></div><button data-a="chat-close">' + t.close + '</button></div>' +
      '<div class="msgs" id="msgs"><div class="msg bot">' + esc(t.hello) + '</div>' + S.chat.map(function (m) { return '<div class="msg ' + m.who + '">' + esc(m.text) + '</div>'; }).join('') + '</div>' +
      '<div class="chips2">' + qa.map(function (x, i) { return '<button data-a="chat-q" data-v="' + i + '">' + esc(x[0]) + '</button>'; }).join('') + '</div>' +
      '<form class="in" id="chatf"><input id="chati" placeholder="' + esc(t.ph) + '" autocomplete="off"><button>' + t.send + '</button></form></aside>';
    var ms = document.getElementById('msgs'); if (ms) ms.scrollTop = ms.scrollHeight;
  }

  /* ---------- Render y eventos ---------- */
  function render() {
    document.documentElement.setAttribute('data-theme', S.theme);
    document.documentElement.lang = S.lang;
    if (!D) return;
    var scroll = window.scrollY;
    root.innerHTML = shell(view());
    renderChat();
    window.scrollTo(0, scroll);
  }

  function save(k, v) { try { localStorage.setItem(k, v); } catch (e) { } }
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-a]'); if (!el) return;
    var a = el.dataset.a, v = el.dataset.v;
    if (a === 'month') S.month = String(v);
    else if (a === 'year') { S.year = +v; S.month = 'closed'; }
    else if (a === 'view') S.view = v;
    else if (a === 'nav') { S.nav = S.nav === 'closed' ? 'open' : 'closed'; if (window.innerWidth > 800) save('nav', S.nav); }
    else if (a === 'theme') { S.theme = v; save('theme', v); }
    else if (a === 'lang') { S.lang = v; save('lang', v); }
    else if (a === 'cur') { S.cur = v; save('cur', v); }
    else if (a === 'refresh') { load(true); return; }
    else if (a === 'logout') { fetch('/api/logout', { method: 'POST' }).then(function () { location.href = '/login.html'; }); return; }
    else if (a === 'chat-open') { S.chatOpen = true; renderChat(); return; }
    else if (a === 'chat-close') { S.chatOpen = false; renderChat(); return; }
    else if (a === 'chat-q') { var qa = chatAnswers()[+v]; S.chat.push({ who: 'me', text: qa[0] }, { who: 'bot', text: qa[1] }); renderChat(); return; }
    render();
  });
  document.addEventListener('change', function (e) {
    var el = e.target.closest('[data-s]'); if (!el) return;
    var k = el.dataset.s; S[k] = el.value; render();
  });
  document.addEventListener('submit', function (e) {
    if (e.target.id !== 'chatf') return; e.preventDefault();
    var i = document.getElementById('chati'), q = i.value.trim(); if (!q) return;
    S.chat.push({ who: 'me', text: q }, { who: 'bot', text: T[S.lang].gen }); renderChat();
  });

  function load(fresh) {
    S.busy = true; if (D) render();
    return fetch('/api/data' + (fresh ? '?fresh=1' : ''), { credentials: 'same-origin' }).then(function (r) {
      if (r.status === 401) { location.href = '/login.html'; return null; }
      return r.json().then(function (j) { if (!r.ok) throw new Error(j.error || r.status); return j; });
    }).then(function (j) { if (!j) return; D = j; S.busy = false; render(); })
      .catch(function (err) {
        S.busy = false;
        if (!D) root.innerHTML = '<div class="big"><b style="color:var(--bad)">No se pudieron leer los datos.</b><br><br>' + esc(err.message) + '</div>';
        else render();
      });
  }
  document.documentElement.setAttribute('data-theme', S.theme);
  load(false);
})();
