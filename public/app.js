(function () {
  'use strict';

  /* ---------- Textos ---------- */
  var MS = { es: ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'], en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] };
  var ML = { es: ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'], en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'] };
  var T = {
    es: {
      title: '¿Cómo vamos?', showing: 'Mostrando ', onlyClosed: '. Solo meses cerrados', openMonth: '. Mes sin cerrar: las cifras pueden cambiar',
      updated: 'Todos los datos actualizados: ', tz: ' (hora de Colombia)', updating: 'Actualizando todos los datos…', refresh: 'Actualizar todo',
      light: 'Ver en claro', dark: 'Ver en oscuro', toDark: 'Ver en oscuro', toLight: 'Ver en claro', lang: 'Idioma', menuBtn: 'Cuenta y ajustes', logout: 'Salir', menu: 'Menú',
      nav: ['Resumen', 'Ingresos', 'Gastos'], soon: 'Pronto',
      askPh: 'Pregunta lo que quieras: ¿cuánto gastamos en noviembre?', askPhS: 'Pregunta lo que quieras', ask: 'Preguntar', askLabel: 'Pregunta sobre las cifras',
      grains: ['Mes', 'Trimestre', 'Semestre', 'Año'], year: 'Año',
      q: ['¿Cuánto ingresamos?', '¿Cuánto gastamos?', '¿Cuánto nos quedó?', '¿A qué ritmo anual vamos?'],
      chartTitle: ['Cuánto ingresamos cada mes', 'Cuánto gastamos cada mes', 'Cuánto nos quedó cada mes', 'Cómo ha cambiado el ARR'],
      first: 'Primer mes del año', avg: function (v) { return 'Promedio de ' + v + ' al mes'; },
      more: 'más', less: 'menos', than: 'que en ', loss: 'Pérdida: gastamos más de lo que ingresó', per100: function (n) { return 'De cada 100 que ingresaron, quedaron ' + n; },
      arrWith: function (m) { return 'ARR con ' + m; },
      tipIng: function (ej, mo) { return 'Ingresos: lo que corresponde al servicio prestado en el periodo. No es la plata ya cobrada.\n\nEjemplo: un contrato anual de ' + ej + ' suma ' + mo + ' cada mes.'; },
      tipGas: 'Gastos: todo lo registrado en el periodo, como equipo, proveedores, oficina y software.\n\nEl detalle está en la pestaña Gastos.',
      tipRes: function (a, b, c) { return 'Resultado: ingresos menos gastos. No es el saldo en el banco.\n\nEjemplo de este periodo: ' + a + ' − ' + b + ' = ' + c + '.'; },
      tipArr: function (a, m, b) { return 'ARR: cuánto ingresaríamos en un año si todos los meses fueran como el último del periodo.\n\nEjemplo: ' + a + ' de ' + m + ' × 12 = ' + b + '. No es plata ya recibida.'; },
      tipPartial: function (ym) { return '\n\nOjo: el personal está cargado desde ' + ym + '. Antes de esa fecha el gasto es parcial.'; },
      sub: function (unit) { return 'En ' + unit + '. Resaltado: el periodo que elegiste. Haz clic en un mes para verlo solo.'; },
      unitCop: 'millones de COP', unitUsd: 'miles de US$',
      noInc: 'Aún no hay ingresos cargados para este año.',
      ppTitle: '¿Cuánto ingreso anual hay por cada persona?', ppSub: function (u, m) { return 'ARR por persona en el tiempo, en ' + u + '. Abajo, de dónde sale: el ARR y las personas de cada mes. Cifras a ' + m + '.'; },
      ppTip: function (n, ej) { return 'Si repartimos el ingreso anual (ARR) entre todas las personas que trabajaron ese mes (nómina y contratistas, incluidos los fundadores), cuánto toca por persona. Sirve para ver si el ingreso crece más rápido que el equipo.\n\nPersonas en el mes: ' + n + '.\n\n' + ej + ' No es lo que gana cada persona.'; },
      ppArr: 'ARR del mes', ppPeople: 'Personas en el equipo', ppPer: 'ARR por persona', ppPeopleN: function (n) { return n + (n === 1 ? ' persona' : ' personas'); },
      ppNoEq: 'Falta la hoja "Datos equipo" en el Maestro financiero. Sin ella no se puede calcular el ARR por persona.',
      ppNoData: 'Aún no hay datos para este año.',
      lastNote: function (m) { return 'Último mes cerrado: ' + m + '. Estas cifras no cambian con el filtro.'; },
      qCli: '¿Cuántos clientes generan ingreso?', qConc: '¿Cuánto dependemos de un solo cliente?', qNeg: '¿Cuántas cuentas estamos negociando?',
      inMonth: function (m) { return 'En ' + m; }, concSub: function (m, c) { return 'Del ingreso de ' + m + ' viene de ' + c; },
      negSub: function (v) { return v + ' propuestos, sin firmar'; }, negNo: 'Falta la pestaña "Negociación" en el archivo de ingresos',
      tipCli: function (m) { return 'Clientes con ingreso causado en ' + m + '. El país de cada cliente es donde se le factura. Una cuenta en negociación todavía no cuenta como cliente.'; },
      tipConc: function (m, n, c) { return 'Concentración: la parte del ingreso que viene del cliente más grande.\n\nEjemplo: de cada 100 que ingresaron en ' + m + ', ' + n + ' vienen de ' + c + '. Entre más alto, más riesgo si ese cliente se va.'; },
      tipNeg: 'Cuentas con propuesta abierta. El valor es el propuesto, no lo firmado, y no cuenta como ingreso.',
      sched: 'Valores programados: aún no hay cierre para este año.',
      s1: 'T', semLabel: 'S',
      explain: 'Qué significa', trm: 'TRM',
      sample: ' · datos de ejemplo',
      ansNo: 'Todavía no puedo responder esa pregunta. El chat con inteligencia artificial se conecta en una etapa siguiente. Por ahora entiendo preguntas sobre ingresos, gastos, resultado, ARR, clientes y cuentas en negociación, por mes o por año.',
      ansNoData: 'No hay datos cargados para ese periodo.',
      exIng: function (y) { return '¿Cuánto ingresamos en ' + y + '?'; }, exArr: '¿Cuál es el ARR?', exNeg: '¿Cuántas cuentas estamos negociando?',
      errRead: 'No se pudieron leer los datos.'
    },
    en: {
      title: 'How are we doing?', showing: 'Showing ', onlyClosed: '. Closed months only', openMonth: '. Month not closed: figures may change',
      updated: 'All data updated: ', tz: ' (Colombia time)', updating: 'Updating all data…', refresh: 'Refresh all',
      light: 'Light view', dark: 'Dark view', toDark: 'Dark view', toLight: 'Light view', lang: 'Language', menuBtn: 'Account and settings', logout: 'Sign out', menu: 'Menu',
      nav: ['Overview', 'Revenue', 'Expenses'], soon: 'Soon',
      askPh: 'Ask anything: how much did we spend in November?', askPhS: 'Ask anything', ask: 'Ask', askLabel: 'Ask about the figures',
      grains: ['Month', 'Quarter', 'Half', 'Year'], year: 'Year',
      q: ['How much did we earn?', 'How much did we spend?', 'What was left?', 'What is our annual pace?'],
      chartTitle: ['Revenue by month', 'Expenses by month', 'Result by month', 'How ARR has changed'],
      first: 'First month of the year', avg: function (v) { return 'Average of ' + v + ' a month'; },
      more: 'more', less: 'less', than: 'than in ', loss: 'Loss: we spent more than we earned', per100: function (n) { return 'Of every 100 earned, ' + n + ' were left'; },
      arrWith: function (m) { return 'ARR with ' + m; },
      tipIng: function (ej, mo) { return 'Revenue: what corresponds to the service delivered in the period. It is not cash already collected.\n\nExample: an annual contract of ' + ej + ' adds ' + mo + ' each month.'; },
      tipGas: 'Expenses: everything recorded in the period, such as team, suppliers, office and software.\n\nDetails are in the Expenses tab.',
      tipRes: function (a, b, c) { return 'Result: revenue minus expenses. It is not the bank balance.\n\nExample for this period: ' + a + ' − ' + b + ' = ' + c + '.'; },
      tipArr: function (a, m, b) { return 'ARR: what we would earn in a year if every month looked like the last one of the period.\n\nExample: ' + a + ' for ' + m + ' × 12 = ' + b + '. It is not cash already received.'; },
      tipPartial: function (ym) { return '\n\nNote: personnel is loaded from ' + ym + '. Before that date, expenses are partial.'; },
      sub: function (unit) { return 'In ' + unit + '. Highlighted: the period you chose. Click a month to see it alone.'; },
      unitCop: 'millions of COP', unitUsd: 'US$ thousands',
      noInc: 'No revenue loaded for this year yet.',
      ppTitle: 'How much annual revenue is there per person?', ppSub: function (u, m) { return 'ARR per person over time, in ' + u + '. Below, where it comes from: ARR and people each month. Figures as of ' + m + '.'; },
      ppTip: function (n, ej) { return 'If we split annual revenue (ARR) among everyone who worked that month (payroll and contractors, founders included), how much falls to each person. It shows whether revenue grows faster than the team.\n\nPeople in the month: ' + n + '.\n\n' + ej + ' It is not what each person earns.'; },
      ppArr: 'ARR of the month', ppPeople: 'People on the team', ppPer: 'ARR per person', ppPeopleN: function (n) { return n + (n === 1 ? ' person' : ' people'); },
      ppNoEq: 'The "Datos equipo" sheet is missing in the financial master file. Without it ARR per person cannot be computed.',
      ppNoData: 'No data for this year yet.',
      lastNote: function (m) { return 'Latest closed month: ' + m + '. These figures do not change with the filter.'; },
      qCli: 'How many clients generate revenue?', qConc: 'How dependent are we on one client?', qNeg: 'How many accounts are we negotiating?',
      inMonth: function (m) { return 'In ' + m; }, concSub: function (m, c) { return 'Of ' + m + ' revenue comes from ' + c; },
      negSub: function (v) { return v + ' proposed, not signed'; }, negNo: 'The "Negociación" tab is missing in the revenue file',
      tipCli: function (m) { return 'Clients with revenue recognized in ' + m + '. Each client\u2019s country is where it is billed. An account in negotiation does not count as a client yet.'; },
      tipConc: function (m, n, c) { return 'Concentration: the share of revenue coming from the largest client.\n\nExample: of every 100 earned in ' + m + ', ' + n + ' come from ' + c + '. The higher it is, the bigger the risk if that client leaves.'; },
      tipNeg: 'Accounts with an open proposal. The value is the proposed one, not signed, and it does not count as revenue.',
      sched: 'Scheduled values: this year has no closing yet.',
      s1: 'Q', semLabel: 'H',
      explain: 'What it means', trm: 'FX',
      sample: ' · sample data',
      ansNo: 'I cannot answer that yet. The AI chat is connected in a later stage. For now I understand questions about revenue, expenses, result, ARR, clients and accounts in negotiation, by month or by year.',
      ansNoData: 'There is no data loaded for that period.',
      exIng: function (y) { return 'How much did we earn in ' + y + '?'; }, exArr: 'What is the ARR?', exNeg: 'How many accounts are we negotiating?',
      errRead: 'The data could not be read.'
    }
  };

  /* ---------- Estado ---------- */
  var ls = function (k, d) { try { return localStorage.getItem(k) || d; } catch (e) { return d; } };
  var save = function (k, v) { try { localStorage.setItem(k, v); } catch (e) { } };
  var S = { lang: ls('lang', 'es'), cur: ls('cur', 'COP'), theme: ls('theme', 'light'), g: 'a', idx: 0, year: null, tab: 'ing', page: 'res', ingOpen: true, menu: false, nav: (window.innerWidth <= 860 ? 'closed' : ls('nav', 'open')), draft: '', answer: '', busy: false, touched: false };
  var D = null, root = document.getElementById('root');

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }
  function nf(v, d) { d = d || 0; return v.toLocaleString(S.lang === 'es' ? 'es-CO' : 'en-US', { maximumFractionDigits: d, minimumFractionDigits: d }); }
  function range(a, b) { var r = []; for (var i = a; i <= b; i++) r.push(i); return r; }
  function tip(text, side) { return '<span class="tp"><b tabindex="0" aria-label="' + T[S.lang].explain + '">?</b><i class="' + (side || 'l') + '">' + esc(text) + '</i></span>'; }

  /* ---------- Cálculos ---------- */
  // Todo se guarda en COP. USD = COP / TRM.
  function fx() {
    var cop = S.cur === 'COP', TR = D.trm, es = S.lang === 'es';
    return {
      cop: cop, TR: TR, es: es,
      money: function (c) {
        var sg = c < 0 ? '−' : '', a = Math.abs(c);
        if (cop) return sg + 'COP ' + nf(a / 1e6, 0) + ' M';
        var u = a / TR;
        if (u >= 1e6) return sg + 'US$ ' + nf(u / 1e6, 2) + ' M';
        return sg + 'US$ ' + nf(u / 1000, 1) + (es ? ' mil' : 'k');
      },
      big: function (c) { return cop ? 'COP ' + nf(c / 1e6, 0) + ' M' : 'US$ ' + nf(c / TR / 1e6, 2) + ' M'; },
      num: function (c) { return nf(cop ? c / 1e6 : c / TR / 1000, 0); },
      cv: function (c) { return cop ? c / 1e6 : c / TR / 1000; }
    };
  }

  // Datos de un año: gastos, ingresos, clientes por mes.
  function yearData(Y) {
    var gas = Array(12).fill(0), incU = Array(12).fill(0), cli = [], i;
    for (i = 0; i < 12; i++) cli.push({});
    D.G.forEach(function (r) { if (+r[0].slice(0, 4) === Y) gas[+r[0].slice(5) - 1] += r[4]; });
    D.I.forEach(function (r) { if (r[0] === Y && r[4] > 0) { incU[r[1] - 1] += r[4]; cli[r[1] - 1][r[2]] = (cli[r[1] - 1][r[2]] || 0) + r[4]; } });
    var inc = incU.map(function (v) { return v * D.trm; });
    return { gas: gas, incU: incU, inc: inc, cli: cli, hasInc: incU.some(function (v) { return v > 0; }) };
  }

  function model() {
    var asOf = D.asOf, aY = +asOf.slice(0, 4), aM = +asOf.slice(5, 7);
    var cy = aM === 1 ? aY - 1 : aY, ci = aM === 1 ? 11 : aM - 2; // último mes cerrado
    var years = {}; D.G.forEach(function (r) { years[+r[0].slice(0, 4)] = 1; }); D.I.forEach(function (r) { years[r[0]] = 1; });
    var yl = Object.keys(years).map(Number).sort();
    var minInc = D.I.length ? Math.min.apply(null, D.I.map(function (r) { return r[0]; })) : 0;
    if (minInc) yl = yl.filter(function (y) { return y >= minInc; });
    if (!yl.length) yl = [cy];
    if (S.year === null || yl.indexOf(S.year) < 0) S.year = yl.indexOf(cy) >= 0 ? cy : yl[0];
    var Y = S.year, sched = Y > cy;
    var closedIdx = Y === cy ? ci : 11;
    var defM = Y === cy ? ci : (Y < cy ? 11 : 0);
    if (!S.touched) S.idx = S.g === 'm' ? defM : S.g === 'q' ? Math.floor(defM / 3) : S.g === 's' ? Math.floor(defM / 6) : 0;

    var g = S.g, idx = S.idx;
    var all = g === 'm' ? [idx] : g === 'q' ? range(idx * 3, idx * 3 + 2) : g === 's' ? range(idx * 6, idx * 6 + 5) : range(0, 11);
    var ms = g === 'm' ? all : all.filter(function (i) { return i <= closedIdx; });
    var open = g === 'm' ? (Y === cy && idx > ci) : ms.length < all.length;
    var last = ms.length ? ms[ms.length - 1] : -1;

    var Dy = yearData(Y);
    var res = Dy.inc.map(function (v, i) { return v - Dy.gas[i]; });
    var arr = Dy.inc.map(function (v) { return v * 12; });

    var eAll = Array(12).fill(null), eSel = Array(12).fill(null), hasEq = !!(D.E && D.E.keys), i;
    if (hasEq) for (i = 0; i < 12; i++) { var ki = D.E.keys.indexOf(Y * 100 + i + 1); if (ki >= 0) { eAll[i] = D.E.all[ki]; eSel[i] = D.E.sel[ki]; } }
    var arrAll = arr.map(function (v, k) { return v > 0 && eAll[k] > 0 ? v / eAll[k] : null; });
    var arrSel = arr.map(function (v, k) { return v > 0 && eSel[k] > 0 ? v / eSel[k] : null; });

    var firstPers = null; D.G.forEach(function (r) { if (r[2] === 'Personal' && (firstPers === null || r[0] < firstPers)) firstPers = r[0]; });
    var partial = firstPers !== null && ms.length > 0 && (Y + '-' + String(ms[0] + 1).padStart(2, '0')) < firstPers;
    var persLabel = firstPers ? MS[S.lang][+firstPers.slice(5) - 1] + ' ' + firstPers.slice(0, 4) : '';

    // Cifras del último mes cerrado (no dependen del filtro)
    var lc = yearData(cy), cm = lc.cli[ci], cn = Object.keys(cm).map(function (k) { return [k, cm[k]]; }).sort(function (a, b) { return b[1] - a[1]; });
    var dealsOk = D.deals !== null && D.deals !== undefined;
    var actD = dealsOk ? D.deals.filter(function (d) { return !d.estado || d.estado === 'En negociación'; }) : [];

    return {
      cy: cy, ci: ci, yl: yl, Y: Y, sched: sched, closedIdx: closedIdx, defM: defM, ms: ms, all: all, open: open, last: last,
      gas: Dy.gas, inc: Dy.inc, incU: Dy.incU, cli: Dy.cli, hasInc: Dy.hasInc, res: res, arr: arr,
      eAll: eAll, eSel: eSel, hasEq: hasEq, arrAll: arrAll, arrSel: arrSel, partial: partial, persLabel: persLabel,
      lastCli: cn.length, lastTop: cn.length ? cn[0] : null, lastUsd: lc.incU[ci],
      dealsOk: dealsOk, pipeN: dealsOk ? actD.length : 0, pipeV: dealsOk ? actD.reduce(function (a, d) { return a + d.propuesto; }, 0) * D.trm : 0
    };
  }

  /* ---------- Respuestas de la caja de preguntas ---------- */
  function answer(q) {
    var F = fx(), M = model(), t = T[S.lang], es = S.lang === 'es', txt = String(q || '').toLowerCase();
    var yy = txt.match(/20\d\d/); var Y = yy ? +yy[0] : M.cy;
    var mi = -1;
    ML.es.concat(ML.en).forEach(function (n, k) { if (txt.indexOf(n) >= 0) mi = k % 12; });
    var YD = yearData(Y), cap = Y === M.cy ? M.ci : 11;
    var months = mi >= 0 ? [mi] : range(0, cap);
    var sum = function (a) { return months.reduce(function (x, i) { return x + a[i]; }, 0); };
    var when = mi >= 0 ? ML[S.lang][mi] + ' ' + Y : (es ? 'enero a ' + ML.es[cap] : 'January to ' + ML.en[cap]) + ' ' + Y;
    var has = function (re) { return re.test(txt); };
    if (has(/arr|ritmo|recurrente|pace/)) {
      var m = mi >= 0 ? mi : cap;
      if (!(YD.inc[m] > 0)) return t.ansNoData;
      return (es ? 'El ARR con el ingreso de ' : 'ARR based on ') + ML[S.lang][m] + ' ' + Y + (es ? ' es ' : ' revenue is ') + F.big(YD.inc[m] * 12) + (es ? ', con ' : ', with ') + Object.keys(YD.cli[m]).length + (es ? ' clientes con ingreso en el mes.' : ' clients with revenue in the month.');
    }
    if (has(/negoci|cuentas|accounts|pipeline|propuest/)) {
      if (!M.dealsOk) return es ? 'Todavía no hay datos de negociación en el archivo de ingresos.' : 'There is no negotiation data in the revenue file yet.';
      return es ? 'Hay ' + M.pipeN + ' cuentas en negociación con un valor propuesto de ' + F.money(M.pipeV) + '. Es valor de propuesta, no firmado.' : 'There are ' + M.pipeN + ' accounts in negotiation with a proposed value of ' + F.money(M.pipeV) + '. This is proposal value, not signed.';
    }
    if (has(/cliente|client/)) {
      var mm = mi >= 0 ? mi : M.ci, yr = mi >= 0 ? Y : M.cy, cc = yearData(yr).cli[mm];
      return Object.keys(cc).length ? (es ? 'En ' : 'In ') + ML[S.lang][mm] + ' ' + yr + (es ? ' hubo ' : ' there were ') + Object.keys(cc).length + (es ? ' clientes con ingreso.' : ' clients with revenue.') : t.ansNoData;
    }
    if (has(/qued|resultado|margen|utilidad|result|left|profit/)) {
      var si = sum(YD.inc), sg = sum(YD.gas);
      if (!(si > 0)) return t.ansNoData;
      return (es ? 'De ' : 'For ') + when + (es ? ', los ingresos fueron ' : ', revenue was ') + F.money(si) + (es ? ' y los gastos ' : ' and expenses ') + F.money(sg) + (es ? ', así que nos quedaron ' : ', so the result is ') + F.money(si - sg) + '.';
    }
    if (has(/gast|cost|expens|spen|spent/)) {
      var g2 = sum(YD.gas);
      if (!(g2 > 0)) return t.ansNoData;
      return (es ? 'Los gastos de ' : 'Expenses for ') + when + (es ? ' suman ' : ' total ') + F.money(g2) + '.';
    }
    if (has(/ingres|vend|factur|earn|revenue|income/)) {
      var i2 = sum(YD.inc);
      if (!(i2 > 0)) return t.ansNoData;
      return (es ? 'De ' : 'For ') + when + (es ? ' ingresamos ' : ' we earned ') + F.money(i2) + (es ? ' (ingreso causado, solo meses cerrados).' : ' (accrued revenue, closed months only).');
    }
    return t.ansNo;
  }

  /* ---------- Vista ---------- */
  function view() {
    var F = fx(), M = model(), t = T[S.lang], es = F.es, Y = M.Y, MN = MS[S.lang], ML_ = ML[S.lang];
    var ms = M.ms, last = M.last, cop = F.cop, g = S.g, idx = S.idx;
    var sum = function (a) { return ms.reduce(function (x, i) { return x + a[i]; }, 0); };
    var vi = sum(M.inc), vg = sum(M.gas), vr = vi - vg, n = ms.length;
    var span = !n ? '' : n === 1 ? ML_[ms[0]] + ' ' + (es ? 'de ' : '') + Y : ML_[ms[0]] + (es ? ' a ' : ' to ') + ML_[last] + (es ? ' de ' : ' ') + Y;
    var when = span + (M.sched ? '' : (g === 'm' ? (M.open ? t.openMonth : '') : (M.open ? t.onlyClosed : '')));
    var cmpTxt = function (a, v) {
      if (n > 1) return t.avg(F.money(v / n));
      if (n === 0) return '';
      var i = ms[0]; if (i === 0) return t.first;
      var d = a[i] - a[i - 1]; return F.money(Math.abs(d)) + ' ' + (d >= 0 ? t.more : t.less) + ' ' + t.than + ML_[i - 1];
    };
    var part = M.partial ? t.tipPartial(M.persLabel) : '';
    var ex12 = F.money(12000 * D.trm);
    var arrNow = last >= 0 ? M.inc[last] * 12 : 0;
    var cards = [
      { v: M.hasInc && n ? F.money(vi) : '—', s: M.hasInc ? cmpTxt(M.inc, vi) : t.noInc, tip: t.tipIng(ex12, F.money(1000 * D.trm)) },
      { v: n && vg > 0 ? F.money(vg) : '—', s: cmpTxt(M.gas, vg), tip: t.tipGas + part },
      { v: M.hasInc && n ? F.money(vr) : '—', s: !M.hasInc || !n ? '' : (vr < 0 ? t.loss : t.per100(nf(vi > 0 ? vr / vi * 100 : 0, 0))), tip: t.tipRes(F.money(vi), F.money(vg), F.money(vr)) + part },
      { v: M.hasInc && n ? F.big(arrNow) : '—', s: n ? t.arrWith(ML_[last]) : '', tip: t.tipArr(F.money(last >= 0 ? M.inc[last] : 0), last >= 0 ? ML_[last] : '', F.big(arrNow)) }
    ];
    var tabs = ['ing', 'gas', 'res', 'arr'];
    var kp = cards.map(function (c, k) {
      var on = S.tab === tabs[k];
      return '<div class="kc"><button class="kb' + (on ? ' on' : '') + '" data-a="tab" data-v="' + tabs[k] + '" aria-pressed="' + on + '"><span class="kq">' + t.q[k] + '</span><span class="kv">' + c.v + '</span><span class="ks">' + esc(c.s) + '</span></button><span class="kt">' + tip(c.tip, k > 1 ? 'r' : 'l') + '</span></div>';
    }).join('');

    // Selector de periodo
    var grains = [['m', 0], ['q', 1], ['s', 2], ['a', 3]].map(function (x) { return '<button data-a="grain" data-v="' + x[0] + '"' + (g === x[0] ? ' class="on"' : '') + '>' + t.grains[x[1]] + '</button>'; }).join('');
    var chip = function (label, active, a, v) { return '<button class="chip' + (active ? ' on' : '') + '" data-a="' + a + '" data-v="' + v + '">' + label + '</button>'; };
    var opts = g === 'm' ? MN.map(function (m, i) { return chip(m, idx === i, 'idx', i); }) :
      g === 'q' ? [0, 1, 2, 3].map(function (q) { return chip(t.s1 + (q + 1), idx === q, 'idx', q); }) :
        g === 's' ? [0, 1].map(function (s) { return chip(t.semLabel + (s + 1), idx === s, 'idx', s); }) :
          M.yl.map(function (y) { return chip(y, y === Y, 'year', y); });
    var yearChips = (g !== 'a' && M.yl.length > 1) ? '<div class="chips">' + M.yl.map(function (y) { return chip(y, y === Y, 'year', y); }).join('') + '</div>' : '';

    // Gráfico de barras
    var data = { ing: M.inc, gas: M.gas, res: M.res, arr: M.arr }[S.tab];
    var ti = tabs.indexOf(S.tab);
    var max = Math.max.apply(null, [1].concat(data.map(Math.abs)));
    var showBars = !(S.tab === 'ing' && !M.hasInc) && !(S.tab === 'arr' && !M.hasInc);
    var bars = MN.map(function (m, i) {
      var v = data[i], sel = ms.indexOf(i) >= 0, lbl = (v === 0 && (S.tab === 'ing' || S.tab === 'gas' || S.tab === 'arr')) ? '' : (v < 0 ? '−' : '') + F.num(Math.abs(v));
      return '<button class="bc' + (sel ? ' sel' : '') + '" data-a="month" data-v="' + i + '" aria-label="' + esc(ML_[i] + ' ' + Y) + '"><span class="bv">' + lbl + '</span><span class="bb" style="height:' + Math.max(3, Math.round(Math.abs(v) / max * 240)) + 'px;background:' + (!sel ? 'var(--g)' : v < 0 ? 'var(--bad)' : 'var(--ac)') + '"></span><span class="bm">' + m + '</span></button>';
    }).join('');
    var unit = cop ? t.unitCop : t.unitUsd;

    // ARR por persona (todo el equipo): línea + de dónde sale (ARR y personas por mes)
    var cv = F.cv;
    var ppLast = last >= 0 ? last : M.closedIdx;
    var pct = function (x) { return (x >= 0 ? '+' : '−') + nf(Math.abs(x) * 100, 1) + '%'; };
    var driver = function (m) {
      var pv = m - 1; if (pv < 0 || !(M.arr[m] > 0) || !(M.arr[pv] > 0) || !M.eAll[m] || !M.eAll[pv]) return '';
      var a = M.arr[m] / M.arr[pv] - 1, pr = M.eAll[m] / M.eAll[pv] - 1, r = M.arrAll[m] / M.arrAll[pv] - 1, e = 0.0005;
      var n0 = M.eAll[pv], n1 = M.eAll[m], dn = n1 - n0;
      var up = r > e, dw = r < -e, aU = a > e, aD = a < -e, tU = dn > 0, tD = dn < 0, why;
      if (!up && !dw) why = es ? 'se mantuvo: ingreso y equipo se movieron al mismo ritmo.' : 'stayed flat: revenue and team moved at the same pace.';
      else if (aU && !tU && !tD) why = es ? 'porque creció el ingreso y el equipo se mantuvo.' : 'because revenue grew and the team stayed the same.';
      else if (aD && !tU && !tD) why = es ? 'porque bajó el ingreso y el equipo se mantuvo.' : 'because revenue fell and the team stayed the same.';
      else if (!aU && !aD && tU) why = es ? 'porque creció el equipo y el ingreso se mantuvo.' : 'because the team grew and revenue stayed the same.';
      else if (!aU && !aD && tD) why = es ? 'porque se redujo el equipo y el ingreso se mantuvo.' : 'because the team shrank and revenue stayed the same.';
      else if (aU && tD) why = es ? 'por las dos cosas: subió el ingreso y bajó el equipo.' : 'for both reasons: revenue rose and the team shrank.';
      else if (aD && tU) why = es ? 'por las dos cosas: bajó el ingreso y creció el equipo.' : 'for both reasons: revenue fell and the team grew.';
      else if (aU && tU) why = up ? (es ? 'porque el ingreso creció más rápido que el equipo.' : 'because revenue grew faster than the team.') : (es ? 'porque el equipo creció más rápido que el ingreso.' : 'because the team grew faster than revenue.');
      else why = up ? (es ? 'porque el equipo se redujo más que el ingreso.' : 'because the team shrank more than revenue.') : (es ? 'porque el ingreso cayó más que el equipo.' : 'because revenue fell more than the team.');
      return (es ? 'En ' + ML_[m] + ' el ARR por persona ' + (up ? 'subió ' : dw ? 'bajó ' : '') : 'In ' + ML_[m] + ' ARR per person ' + (up ? 'rose ' : dw ? 'fell ' : '')) + ((up || dw) ? pct(r) + ' frente a ' + ML_[pv] + ' (de ' + F.money(M.arrAll[pv]) + ' a ' + F.money(M.arrAll[m]) + '), ' : '') + why +
        '\n' + (es ? 'ARR: ' : 'ARR: ') + pct(a) + ' (' + F.big(M.arr[pv]) + ' → ' + F.big(M.arr[m]) + ') · ' + (es ? 'Equipo: ' : 'Team: ') + (dn === 0 ? (es ? 'sin cambio' : 'no change') : (dn > 0 ? '+' : '−') + Math.abs(dn) + (es ? ' personas' : ' people')) + ' (' + n0 + ' → ' + n1 + ')';
    };
    var lineChart = function () {
      var vals = []; M.arrAll.forEach(function (x) { if (x !== null) vals.push(cv(x)); });
      if (!vals.length) return '<div class="empty">' + t.ppNoData + '</div>';
      var mx = Math.max.apply(null, vals) * 1.1, X = function (i) { return Math.round(30 + i * (940 / 11)); }, Yp = function (x) { return Math.round(210 - cv(x) / mx * 190); };
      var amax = Math.max.apply(null, [1].concat(M.arr.map(cv))), pmax = Math.max.apply(null, [1].concat(M.eAll.map(function (x) { return x || 0; })));
      var out = '<svg viewBox="0 0 1000 472" role="img" aria-label="' + esc(t.ppTitle) + '"><line x1="0" y1="212" x2="1000" y2="212" style="stroke:var(--ln)"></line>';
      var d = '', prev = false; M.arrAll.forEach(function (x, i) { if (x === null) { prev = false; return; } d += (prev ? 'L' : 'M') + X(i) + ' ' + Yp(x); prev = true; });
      out += '<path d="' + d + '" style="fill:none;stroke:var(--ac);stroke-width:3"></path>';
      out += '<text x="0" y="262" font-size="13" font-weight="600" style="fill:var(--mu)">' + esc(t.ppArr) + '</text><text x="0" y="372" font-size="13" font-weight="600" style="fill:var(--mu)">' + esc(t.ppPeople) + '</text>';
      MN.forEach(function (m, i) {
        var sel = i === ppLast, dr = driver(i), x = M.arrAll[i], ar = M.arr[i], pe = M.eAll[i];
        out += '<g>' + (dr ? '<title>' + esc(dr) + '</title>' : '');
        if (x !== null) out += '<circle cx="' + X(i) + '" cy="' + Yp(x) + '" r="' + (sel ? 7 : 4) + '" style="fill:var(--ac)"></circle><text x="' + X(i) + '" y="' + (Yp(x) - 12) + '" text-anchor="middle" font-size="13" style="fill:var(--tx)">' + F.num(x) + '</text>';
        out += '<text x="' + X(i) + '" y="232" text-anchor="middle" font-size="13" style="fill:var(--mu)">' + m + '</text>';
        if (ar > 0) { var h1 = Math.max(2, Math.round(cv(ar) / amax * 56)); out += '<rect x="' + (X(i) - 17) + '" y="' + (332 - h1) + '" width="34" height="' + h1 + '" rx="3" style="fill:' + (sel ? 'var(--ac)' : 'var(--g)') + '"></rect><text x="' + X(i) + '" y="' + (332 - h1 - 6) + '" text-anchor="middle" font-size="12" style="fill:var(--tx)">' + F.num(ar) + '</text>'; }
        if (pe) { var h2 = Math.max(2, Math.round(pe / pmax * 56)); out += '<rect x="' + (X(i) - 17) + '" y="' + (442 - h2) + '" width="34" height="' + h2 + '" rx="3" style="fill:' + (sel ? 'var(--ok)' : 'var(--g)') + '"></rect><text x="' + X(i) + '" y="' + (442 - h2 - 6) + '" text-anchor="middle" font-size="12" style="fill:var(--tx)">' + pe + '</text>'; }
        out += '<text x="' + X(i) + '" y="462" text-anchor="middle" font-size="13" style="fill:var(--mu)">' + m + '</text></g>';
      });
      return out + '</svg>';
    };
    var pa = M.arrAll[ppLast], pn = M.eAll[ppLast];
    var ppEx = pa != null && pn ? (es ? 'Ejemplo: ' : 'Example: ') + F.big(M.arr[ppLast]) + ' ÷ ' + pn + ' = ' + F.money(pa) + '.' : '';
    var ppTipTxt = t.ppTip(pn != null ? pn : '—', ppEx);
    var ppWhy = driver(ppLast);

    // Cifras del último mes cerrado
    var cmName = ML_[M.ci] + ' ' + (es ? 'de ' : '') + M.cy;
    var conc = M.lastTop && M.lastUsd > 0 ? Math.round(M.lastTop[1] / M.lastUsd * 100) : null;

    var dp = {}; new Intl.DateTimeFormat('en-US', { timeZone: 'America/Bogota', day: 'numeric', month: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true }).formatToParts(new Date(D.updatedAt)).forEach(function (x) { dp[x.type] = x.value; });
    var hh = +dp.hour, ap = dp.dayPeriod || 'AM';
    var asOfBogota = dp.day + ' ' + MN[+dp.month - 1] + ' ' + dp.year + ', ' + (es ? hh + ':' + dp.minute + ' ' + (ap === 'AM' ? 'a. m.' : 'p. m.') : hh + ':' + dp.minute + ' ' + ap);
    var status = (S.busy ? t.updating : t.updated + asOfBogota + t.tz) + (D.source === 'sample' ? t.sample : '');

    var h = '';
    h += '<div class="mbar"><button class="burger" data-a="nav" title="' + t.menu + '" aria-label="' + t.menu + '"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg></button><img class="lt" src="/logo.png" alt="Dapper"><img class="dk" src="/logo-dark.png" alt="Dapper"></div>';
    h += '<div class="head"><div class="tt"><div><h1>' + t.title + '</h1><div class="when">' + t.showing + esc(when) + '</div>' +
      '<div class="stat"><span role="status">' + esc(status) + '</span><button class="rf" data-a="refresh"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-2.6-6.4M21 3v6h-6"></path></svg>' + t.refresh + '</button></div></div></div>' +
      '<div class="ctl"><div class="seg"><button data-a="theme" data-v="light" aria-label="' + t.light + '" title="' + t.light + '"' + (S.theme === 'light' ? ' class="on"' : '') + '><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"></path></svg></button><button data-a="theme" data-v="dark" aria-label="' + t.dark + '" title="' + t.dark + '"' + (S.theme === 'dark' ? ' class="on"' : '') + '><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"></path></svg></button></div>' +
      '<div class="seg" title="' + t.trm + ' ' + nf(D.trm, 2) + '"><button data-a="cur" data-v="USD"' + (!cop ? ' class="on"' : '') + '>USD</button><button data-a="cur" data-v="COP"' + (cop ? ' class="on"' : '') + '>COP</button></div></div></div>';

    h += '<div class="ask"><form id="askf"><input id="askq" value="' + esc(S.draft) + '" aria-label="' + t.askLabel + '" placeholder="' + esc(window.innerWidth <= 760 ? t.askPhS : t.askPh) + '" autocomplete="off"><button class="go" type="submit">' + t.ask + '</button></form>' +
      '<div class="ex"><button data-a="ex" data-v="ing">' + t.exIng(M.cy) + '</button><button data-a="ex" data-v="arr">' + t.exArr + '</button><button data-a="ex" data-v="neg">' + t.exNeg + '</button></div>' +
      (S.answer ? '<div class="ans">' + esc(S.answer) + '</div>' : '') + '</div>';

    h += '<div class="per"><div class="seg">' + grains + '</div><div class="chips">' + opts.join('') + '</div>' + yearChips + '</div>';
    if (M.sched) h += '<div class="pnote">' + t.sched + '</div>';
    h += '<div class="kpis">' + kp + '</div>';

    h += '<div class="card"><h2>' + t.chartTitle[ti] + '</h2><div class="sub">' + t.sub(unit) + '</div>' + (showBars ? '<div class="bars">' + bars + '</div>' : '<div class="empty">' + t.noInc + '</div>') + '</div>';

    h += '<div class="card"><div class="pp"><div class="l"><div class="tl"><h2>' + t.ppTitle + '</h2>' + tip(ppTipTxt) + '</div><div class="sub">' + t.ppSub(unit, ML_[ppLast] + ' ' + (es ? 'de ' : '') + Y) + '</div></div>' +
      '<div class="leg"><div><div class="n"><i style="background:var(--ac)"></i>' + t.ppPer + '</div><div class="vv">' + (pa != null ? F.money(pa) : '—') + '</div></div><div><div class="n"><i style="background:var(--ok)"></i>' + t.ppPeople + '</div><div class="vv">' + (pn != null ? pn : '—') + '</div></div></div></div>' +
      (M.hasEq ? '<div class="lscroll">' + lineChart() + '</div>' + (ppWhy ? '<div class="why">' + esc(ppWhy).replace(/\n/g, '<br>') + '</div>' : '') : '<div class="empty">' + t.ppNoEq + '</div>') + '</div>';

    h += '<div class="lastc"><div class="nt">' + t.lastNote(cmName) + '</div><div class="three">' +
      '<div><div class="q"><span class="t">' + t.qCli + '</span>' + tip(t.tipCli(cmName)) + '</div><div class="n">' + (M.lastCli ? M.lastCli : '—') + '</div><div class="d">' + t.inMonth(ML_[M.ci]) + '</div></div>' +
      '<div><div class="q"><span class="t">' + t.qConc + '</span>' + tip(conc !== null ? t.tipConc(ML_[M.ci], conc, M.lastTop[0]) : t.tipConc(ML_[M.ci], '—', '—')) + '</div><div class="n">' + (conc !== null ? conc + '%' : '—') + '</div><div class="d">' + (conc !== null ? esc(t.concSub(ML_[M.ci], M.lastTop[0])) : '') + '</div></div>' +
      '<div><div class="q"><span class="t">' + t.qNeg + '</span>' + tip(t.tipNeg, 'r') + '</div><div class="n">' + (M.dealsOk ? M.pipeN : '—') + '</div><div class="d">' + (M.dealsOk ? t.negSub(F.money(M.pipeV)) : t.negNo) + '</div></div></div></div>';
    return h;
  }

  function shell(inner) {
    var t = T[S.lang], closed = S.nav === 'closed', nav = t.nav, es_ = S.lang === 'es';
    var cur = window.IngSub ? window.IngSub(S) : 'res';
    var subs = [['res', es_ ? 'Resumen' : 'Overview'], ['cier', es_ ? 'Cierres' : 'Closed deals'], ['neg', es_ ? 'Negociación' : 'Negotiation'], ['fac', es_ ? 'Facturación' : 'Invoicing', 1], ['esc', es_ ? 'Escenarios' : 'Scenarios', 1]];
    var ic = {
      home: '<path d="M3 12l9-8 9 8M5 10v10h14V10"></path>',
      inc: '<path d="M4 19V5M4 19h16M8 15l4-5 3 3 5-6"></path>',
      gas: '<path d="M3 6h18M3 12h18M3 18h18"></path>'
    };
    var svg = function (k) { return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ic[k] + '</svg>'; };
    var arrow = closed ? '<path d="M5 12h14M13 6l6 6-6 6"></path>' : '<path d="M19 12H5M11 6l-6 6 6 6"></path>';
    return '<div class="app' + (closed ? ' nav-closed' : '') + '"><aside class="side"><div class="sh"><div class="logo"><img class="lt" src="/logo.png" alt="Dapper"><img class="dk" src="/logo-dark.png" alt="Dapper"></div>' +
      '<button class="tg" data-a="nav" title="' + t.menu + '" aria-label="' + t.menu + '"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + arrow + '</svg></button></div>' +
      '<nav class="nav"><button class="nv' + (S.page === 'res' ? ' on' : '') + '" data-a="page" data-v="res" title="' + nav[0] + '">' + svg('home') + '<span class="lb">' + nav[0] + '</span></button>' +
      '<button class="nv' + (S.page === 'ing' ? ' on' : '') + '" data-a="page" data-v="ing" title="' + nav[1] + '" aria-expanded="' + (S.page === 'ing' && S.ingOpen) + '">' + svg('inc') + '<span class="lb">' + nav[1] + '</span><svg class="chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (S.page === 'ing' && S.ingOpen ? '<path d="M6 15l6-6 6 6"></path>' : '<path d="M6 9l6 6 6-6"></path>') + '</svg></button>' +
      (S.page === 'ing' && S.ingOpen ? '<div class="subnav">' + subs.map(function (x) { return x[2] ? '<span class="sn off">' + x[1] + '<small>' + t.soon + '</small></span>' : '<button class="sn' + (cur === x[0] ? ' on' : '') + '" data-a="sub" data-v="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div>' : '') +
      '<span class="nv" title="' + nav[2] + ' (' + t.soon.toLowerCase() + ')">' + svg('gas') + '<span class="lb">' + nav[2] + '</span><small>' + t.soon + '</small></span></nav><div class="sp"></div>' +
      (S.menu ? '<div class="menu"><button class="btn" data-a="theme" data-v="' + (S.theme === 'dark' ? 'light' : 'dark') + '">' + (S.theme === 'dark' ? t.toLight : t.toDark) + '</button>' +
        '<div class="lg">' + t.lang + '<div class="seg"><button data-a="lang" data-v="es"' + (S.lang === 'es' ? ' class="on"' : '') + '>ES</button><button data-a="lang" data-v="en"' + (S.lang === 'en' ? ' class="on"' : '') + '>EN</button></div></div>' +
        '<button class="out" data-a="logout">' + t.logout + '</button></div>' : '') +
      '<button class="who" data-a="menu" title="Wendy Sánchez"><span class="av">WS</span><span class="nm"><b>Wendy Sánchez</b><span>' + t.menuBtn + '</span></span></button></aside>' +
      '<div class="scrim" data-a="nav"></div><main class="main"><div class="wrap">' + inner + '</div></main></div>';
  }

  function pageHead(title, whenTxt) {
    var t = T[S.lang], es = S.lang === 'es', MN = MS[S.lang], cop = S.cur === 'COP', h = '';
    var dp = {}; new Intl.DateTimeFormat('en-US', { timeZone: 'America/Bogota', day: 'numeric', month: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true }).formatToParts(new Date(D.updatedAt)).forEach(function (x) { dp[x.type] = x.value; });
    var hh = +dp.hour, ap = dp.dayPeriod || 'AM';
    var asOfBogota = dp.day + ' ' + MN[+dp.month - 1] + ' ' + dp.year + ', ' + (es ? hh + ':' + dp.minute + ' ' + (ap === 'AM' ? 'a. m.' : 'p. m.') : hh + ':' + dp.minute + ' ' + ap);
    var status = (S.busy ? t.updating : t.updated + asOfBogota + t.tz) + (D.source === 'sample' ? t.sample : '');

    var h = '';
    h += '<div class="mbar"><button class="burger" data-a="nav" title="' + t.menu + '" aria-label="' + t.menu + '"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg></button><img class="lt" src="/logo.png" alt="Dapper"><img class="dk" src="/logo-dark.png" alt="Dapper"></div>';
    h += '<div class="head"><div class="tt"><div><h1>' + title + '</h1><div class="when">' + t.showing + esc(whenTxt) + '</div>' +
      '<div class="stat"><span role="status">' + esc(status) + '</span><button class="rf" data-a="refresh"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-2.6-6.4M21 3v6h-6"></path></svg>' + t.refresh + '</button></div></div></div>' +
      '<div class="ctl"><div class="seg"><button data-a="theme" data-v="light" aria-label="' + t.light + '" title="' + t.light + '"' + (S.theme === 'light' ? ' class="on"' : '') + '><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"></path></svg></button><button data-a="theme" data-v="dark" aria-label="' + t.dark + '" title="' + t.dark + '"' + (S.theme === 'dark' ? ' class="on"' : '') + '><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"></path></svg></button></div>' +
      '<div class="seg" title="' + t.trm + ' ' + nf(D.trm, 2) + '"><button data-a="cur" data-v="USD"' + (!cop ? ' class="on"' : '') + '>USD</button><button data-a="cur" data-v="COP"' + (cop ? ' class="on"' : '') + '>COP</button></div></div></div>';

    return h;
  }
  function ctx() { return { S: S, D: D, T: T, F: fx(), esc: esc, nf: nf, tip: tip, MS: MS, ML: ML, head: pageHead }; }

  /* ---------- Render y eventos ---------- */
  function render() {
    document.documentElement.setAttribute('data-theme', S.theme);
    document.documentElement.lang = S.lang;
    if (!D) return;
    var m = document.querySelector('.main'), st = m ? m.scrollTop : 0;
    root.innerHTML = shell(S.page === 'ing' && window.IngView ? window.IngView(ctx()) : view());
    var m2 = document.querySelector('.main'); if (m2) m2.scrollTop = st;
  }

  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-a]'); if (!el) return;
    var a = el.dataset.a, v = el.dataset.v;
    if (a === 'tab') S.tab = v;
    else if (a === 'month') { S.g = 'm'; S.idx = +v; S.touched = true; }
    else if (a === 'grain') { S.g = v; S.touched = false; }
    else if (a === 'idx') { S.idx = +v; S.touched = true; }
    else if (a === 'year') { S.year = +v; S.touched = false; }
    else if (a === 'cur') { S.cur = v; save('cur', v); }
    else if (a === 'theme') { S.theme = v; save('theme', v); }
    else if (a === 'lang') { S.lang = v; save('lang', v); }
    else if (a === 'page') { if (v === 'ing' && S.page === 'ing') S.ingOpen = !S.ingOpen; else { S.page = v; S.ingOpen = true; if (window.innerWidth <= 860 && v !== 'ing') S.nav = 'closed'; } S.menu = false; }
    else if (a === 'sub') { S.page = 'ing'; window.IngAct(S, 'sub', v); S.menu = false; if (window.innerWidth <= 860) S.nav = 'closed'; }
    else if (a === 'ig') window.IngAct(S, el.dataset.k, v);
    else if (a === 'menu') S.menu = !S.menu;
    else if (a === 'nav') { S.nav = S.nav === 'closed' ? 'open' : 'closed'; if (window.innerWidth > 860) save('nav', S.nav); }
    else if (a === 'refresh') { load(true); return; }
    else if (a === 'editoff') { fetch('/api/edit-login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{"off":true}' }).then(function () { if (S.ig) S.ig.flash = ''; load(true); }); return; }
    else if (a === 'logout') { fetch('/api/logout', { method: 'POST' }).then(function () { location.href = '/login.html'; }); return; }
    else if (a === 'ex') {
      var M = model(), F = fx();
      S.draft = '';
      S.answer = v === 'ing' ? answer(T[S.lang].exIng(M.cy)) : v === 'arr' ? answer(T[S.lang].exArr) : answer(T[S.lang].exNeg);
    }
    render();
  });
  document.addEventListener('change', function (e) { var k = e.target.dataset && e.target.dataset.ig; if (k) { window.IngAct(S, k, e.target.value); render(); } });
  document.addEventListener('input', function (e) { if (e.target.id === 'askq') S.draft = e.target.value; });
  document.addEventListener('submit', function (e) {
    if (e.target.dataset && e.target.dataset.form) { e.preventDefault(); window.IngSubmit(e.target, { S: S, render: render, load: load }); return; }
    if (e.target.id !== 'askf') return; e.preventDefault();
    var q = S.draft.trim(); if (!q) return;
    S.answer = answer(q); render();
  });

  function load(fresh) {
    S.busy = true; if (D) render();
    return fetch('/api/data' + (fresh ? '?fresh=1' : ''), { credentials: 'same-origin' }).then(function (r) {
      if (r.status === 401) { location.href = '/login.html'; return null; }
      return r.json().then(function (j) { if (!r.ok) throw new Error(j.error || r.status); return j; });
    }).then(function (j) { if (!j) return; D = j; S.busy = false; render(); })
      .catch(function (err) {
        S.busy = false;
        if (!D) root.innerHTML = '<div class="big"><b style="color:var(--bad)">' + T[S.lang].errRead + '</b><br><br>' + esc(err.message) + '</div>';
        else render();
      });
  }
  document.documentElement.setAttribute('data-theme', S.theme);
  load(false);
})();
