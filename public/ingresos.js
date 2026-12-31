/* Pestaña Ingresos: Resumen de ingresos, Cierres del mes y Negociación.
   Se apoya en app.js (estado S, datos D, formato de dinero, tooltips). */
(function () {
  var L = {
    es: {
      title: 'Ingresos', subs: ['Resumen', 'Cierres', 'Negociación', 'Facturación', 'Escenarios'], soon: 'Pronto',
      grains: ['Mes', 'Trimestre', 'Semestre', 'Año'], q: 'T', s: 'S', all: 'Todos', allf: 'Todas',
      kCaus: 'Ingreso causado', kArr: 'ARR del último mes', kClose: 'Contratos cerrados', kPipe: 'En negociación',
      tCaus: 'Ingreso que se reconoce mes a mes desde el inicio del servicio: valor del contrato dividido entre sus meses. No es plata recibida ni facturada.',
      tArr: 'Ingreso causado del último mes del periodo multiplicado por 12.',
      tClose: 'Contratos cuya firma cae en el periodo. Si la firma aún no está en el Sheet se usa el inicio del servicio.',
      tPipe: 'Valor propuesto de las cuentas que hoy están en negociación (no incluye perdidas ni cerradas).',
      monthly: 'Ingreso causado por mes', byClient: 'Desagregación por cliente', client: 'Cliente', country: 'País', total: 'Total', share: '% del periodo',
      noInc: 'No hay ingreso causado en este periodo.', cashNote: 'Facturado, recaudado y por cobrar aparecerán cuando las facturas tengan valor en el Sheet (pestaña Facturación).',
      cl: 'Cierres del periodo', clSub: 'Contratos firmados en el periodo seleccionado.', type: 'Tipo', sign: 'Firma', start: 'Inicio servicio', end: 'Fin contrato', months: 'Meses', cur: 'Moneda', amount: 'Monto total del contrato',
      nuevo: 'Nuevo', ren: 'Renovación', nuevos: 'Nuevos', rens: 'Renovaciones', noClose: 'No hay contratos cerrados en este periodo.', noSign: 'sin firma en el Sheet: se usa el inicio',
      noData: 'Todavía no hay contratos en el archivo de ingresos.', noDeals: 'Todavía no hay datos de negociación en el archivo de ingresos.',
      active: 'En negociación', lost: 'Perdidos', accounts: 'Cuentas', latam: 'LATAM', region: 'Región', seller: 'Comercial', pae: 'PAE', proposed: 'Valor propuesto', altPae: 'Alternativa sin PAE', startN: 'Inicio negociación', endN: 'Cierre negociación', comments: 'Comentarios',
      fType: 'Tipo', fRegion: 'Región', fSeller: 'Comercial', fPae: 'PAE', status: 'Estado', account: 'Cuenta', mths: 'Meses',
      line: 'Negociaciones a lo largo del año', lineSub: 'Cuentas abiertas al cierre de cada mes y cuentas perdidas en el mes, según las fechas de inicio y cierre de negociación.',
      open: 'Abiertas', lostM: 'Perdidas en el mes', noDate: function (n) { return n + (n === 1 ? ' cuenta no tiene' : ' cuentas no tienen') + ' fecha de inicio y no entra en esta gráfica.'; },
      noneLost: 'No hay cuentas perdidas registradas.', noneNeg: 'No hay cuentas en negociación con estos filtros.', soonTxt: 'Esta subpestaña se construye en la siguiente fase.', unit: function (c) { return c; }
    },
    en: {
      title: 'Revenue', subs: ['Overview', 'Closed deals', 'Negotiation', 'Invoicing', 'Scenarios'], soon: 'Soon',
      grains: ['Month', 'Quarter', 'Half', 'Year'], q: 'Q', s: 'H', all: 'All', allf: 'All',
      kCaus: 'Accrued revenue', kArr: 'ARR of the last month', kClose: 'Closed contracts', kPipe: 'In negotiation',
      tCaus: 'Revenue recognized month by month from the service start: contract value divided by its months. It is not cash received or invoiced.',
      tArr: 'Accrued revenue of the last month in the period times 12.',
      tClose: 'Contracts signed in the period. If the signing date is not in the Sheet yet, the service start is used.',
      tPipe: 'Proposed value of accounts currently in negotiation (excludes lost and closed).',
      monthly: 'Accrued revenue by month', byClient: 'Breakdown by client', client: 'Client', country: 'Country', total: 'Total', share: '% of period',
      noInc: 'No accrued revenue in this period.', cashNote: 'Invoiced, collected and receivable will appear once invoices have values in the Sheet (Invoicing tab).',
      cl: 'Closed in the period', clSub: 'Contracts signed in the selected period.', type: 'Type', sign: 'Signed', start: 'Service start', end: 'Contract end', months: 'Months', cur: 'Currency', amount: 'Total contract value',
      nuevo: 'New', ren: 'Renewal', nuevos: 'New', rens: 'Renewals', noClose: 'No contracts closed in this period.', noSign: 'no signing date in the Sheet: service start used',
      noData: 'There are no contracts in the revenue file yet.', noDeals: 'There is no negotiation data in the revenue file yet.',
      active: 'In negotiation', lost: 'Lost', accounts: 'Accounts', latam: 'LATAM', region: 'Region', seller: 'Salesperson', pae: 'PAE', proposed: 'Proposed value', altPae: 'Alternative without PAE', startN: 'Negotiation start', endN: 'Negotiation close', comments: 'Comments',
      fType: 'Type', fRegion: 'Region', fSeller: 'Salesperson', fPae: 'PAE', status: 'Status', account: 'Account', mths: 'Months',
      line: 'Negotiations through the year', lineSub: 'Accounts open at the end of each month and accounts lost in the month, based on negotiation start and close dates.',
      open: 'Open', lostM: 'Lost in the month', noDate: function (n) { return n + (n === 1 ? ' account has' : ' accounts have') + ' no start date and are left out of this chart.'; },
      noneLost: 'No lost accounts recorded.', noneNeg: 'No accounts in negotiation with these filters.', soonTxt: 'This sub-tab is built in the next phase.'
    }
  };

  function ig(S) { if (!S.ig) S.ig = { sub: 'res', g: 'm', idx: null, year: null, tipo: 'all', ctipo: 'all', reg: 'all', com: 'all', pae: 'all', est: 'act' }; return S.ig; }

  window.IngAct = function (S, k, v) {
    var o = ig(S);
    if (k === 'g') { o.g = v; o.idx = null; } else if (k === 'idx' || k === 'year') o[k] = +v; else o[k] = v;
  };

  function dim(y, m) { return new Date(y, m, 0).getDate(); }
  function iso(y, m, d) { return y + '-' + String(m).padStart(2, '0') + '-' + String(d).padStart(2, '0'); }

  window.IngView = function (c) {
    var S = c.S, D = c.D, F = c.F, es = S.lang === 'es', t = L[S.lang], esc = c.esc, nf = c.nf, o = ig(S), TR = D.trm;
    var MN = c.MS[S.lang], ML_ = c.ML[S.lang];
    var asY = +D.asOf.slice(0, 4), asM = +D.asOf.slice(5, 7);
    // Años disponibles
    var ys = {}; ys[asY] = 1;
    D.I.forEach(function (r) { ys[r[0]] = 1; });
    (D.C || []).forEach(function (x) { [x.firma, x.inicio].forEach(function (d) { if (d) ys[+d.slice(0, 4)] = 1; }); });
    (D.deals || []).forEach(function (x) { [x.inicio, x.cierre].forEach(function (d) { if (d) ys[+d.slice(0, 4)] = 1; }); });
    var yl = Object.keys(ys).map(Number).sort();
    if (o.year === null || yl.indexOf(o.year) < 0) o.year = asY;
    var Y = o.year;
    var nIdx = { m: 12, q: 4, s: 2, a: 1 }[o.g];
    if (o.idx === null || o.idx >= nIdx) o.idx = o.g === 'm' ? asM - 1 : o.g === 'q' ? Math.floor((asM - 1) / 3) : o.g === 's' ? (asM > 6 ? 1 : 0) : 0;
    var per = { m: [o.idx, o.idx], q: [o.idx * 3, o.idx * 3 + 2], s: [o.idx * 6, o.idx * 6 + 5], a: [0, 11] }[o.g];
    var from = iso(Y, per[0] + 1, 1), to = iso(Y, per[1] + 1, dim(Y, per[1] + 1));
    var inPer = function (d) { return d && d >= from && d <= to; };
    var span = o.g === 'a' ? String(Y) : o.g === 'm' ? ML_[per[0]] + ' ' + (es ? 'de ' : '') + Y : ML_[per[0]] + (es ? ' a ' : ' to ') + ML_[per[1]] + (es ? ' de ' : ' ') + Y;

    var h = '';
    h += c.head(t.title, span);

    // Subpestañas
    var keys = ['res', 'cier', 'neg', 'fac', 'esc'];
    h += '<div class="subs">' + keys.map(function (k, i) {
      var live = i < 3;
      return live ? '<button class="sb' + (o.sub === k ? ' on' : '') + '" data-a="ig" data-k="sub" data-v="' + k + '">' + t.subs[i] + '</button>' : '<span class="sb off">' + t.subs[i] + '<small>' + t.soon + '</small></span>';
    }).join('') + '</div>';

    // Selector de periodo (no se usa en Negociación)
    var chip = function (label, on, k, v) { return '<button class="chip' + (on ? ' on' : '') + '" data-a="ig" data-k="' + k + '" data-v="' + v + '">' + label + '</button>'; };
    var opts = o.g === 'm' ? MN.map(function (m, i) { return chip(m, i === o.idx, 'idx', i); }) : o.g === 'q' ? [0, 1, 2, 3].map(function (i) { return chip(t.q + (i + 1), i === o.idx, 'idx', i); }) : o.g === 's' ? [0, 1].map(function (i) { return chip(t.s + (i + 1), i === o.idx, 'idx', i); }) : [];
    var gr = ['m', 'q', 's', 'a'].map(function (g, i) { return '<button data-a="ig" data-k="g" data-v="' + g + '"' + (o.g === g ? ' class="on"' : '') + '>' + t.grains[i] + '</button>'; }).join('');
    var yc = yl.length > 1 ? '<div class="chips">' + yl.map(function (y) { return chip(y, y === Y, 'year', y); }).join('') + '</div>' : '';
    var perBar = '<div class="per"><div class="seg">' + gr + '</div><div class="chips">' + opts.join('') + '</div>' + yc + '</div>';

    var kpi = function (q, v, s, tp, side) { return '<div class="kc"><div class="kb st"><span class="kq">' + q + '</span><span class="kv">' + v + '</span><span class="ks">' + esc(s) + '</span></div><span class="kt">' + c.tip(tp, side) + '</span></div>'; };
    var cop = F.cop;
    var money = function (cc) { return F.money(cc); };
    var toCop = function (amt, cur) { return cur === 'USD' ? amt * TR : amt; };
    var exact = function (amt, cur) { return (cur === 'USD' ? 'US$ ' : 'COP ') + nf(Math.round(amt), 0); };
    var badge = function (tp) { return '<span class="bd ' + (/renov/i.test(tp) ? 'ren' : 'nue') + '">' + (/renov/i.test(tp) ? t.ren : t.nuevo) + '</span>'; };
    var fmtD = function (d) { return d ? (+d.slice(8)) + ' ' + MN[+d.slice(5, 7) - 1] + ' ' + d.slice(0, 4) : '—'; };

    // Contratos y negociaciones
    var C = D.C, deals = D.deals;
    var contr = (C || []).map(function (x) {
      var monto = x.meses > 0 || x.mensual > 0 ? x.mensual * Math.max(x.meses, 1) : null;
      var cd = x.firma || x.inicio;
      return { x: x, cd: cd, sinFirma: !x.firma, monto: monto, cop: monto === null ? null : toCop(monto, x.moneda) };
    });
    var closed = contr.filter(function (r) { return inPer(r.cd); });
    var pipe = (deals || []).filter(function (d) { return d.estado === 'En negociación'; });

    if (o.sub === 'res') {
      var months = []; for (var i = per[0]; i <= per[1]; i++) months.push(i);
      var yearM = Array(12).fill(0), cli = {};
      D.I.forEach(function (r) {
        if (r[0] !== Y) return; var cc = r[5] || r[4] * TR; yearM[r[1] - 1] += cc;
        if (r[1] - 1 >= per[0] && r[1] - 1 <= per[1]) { var k = r[2]; if (!cli[k]) cli[k] = { n: k, p: r[3], v: 0 }; cli[k].v += cc; }
      });
      var caus = months.reduce(function (a, i) { return a + yearM[i]; }, 0), arr = yearM[per[1]] * 12;
      var closedV = closed.reduce(function (a, r) { return a + (r.cop || 0); }, 0);
      var pipeV = pipe.reduce(function (a, d) { return a + d.propuesto; }, 0) * TR;
      h += '<div class="kpis">' + kpi(t.kCaus, money(caus), span, t.tCaus, 'l') + kpi(t.kArr, money(arr), ML_[per[1]] + ' × 12', t.tArr, 'l') +
        kpi(t.kClose, String(closed.length), closed.length ? money(closedV) : '—', t.tClose, 'r') + kpi(t.kPipe, deals ? String(pipe.length) : '—', deals ? money(pipeV) : '', t.tPipe, 'r') + '</div>';
      // Barras mensuales del año
      var mx = Math.max.apply(null, [1].concat(yearM)), bars = '<svg viewBox="0 0 1000 250" class="bb" role="img" aria-label="' + esc(t.monthly) + '"><line x1="0" y1="200" x2="1000" y2="200" style="stroke:var(--ln)"></line>';
      MN.forEach(function (m, i) {
        var x = 30 + i * 80, hh = Math.round(yearM[i] / mx * 160), on = i >= per[0] && i <= per[1];
        if (yearM[i] > 0) bars += '<rect x="' + (x) + '" y="' + (200 - hh) + '" width="50" height="' + hh + '" rx="4" style="fill:' + (on ? 'var(--ac)' : 'var(--g)') + '"></rect><text x="' + (x + 25) + '" y="' + (192 - hh) + '" text-anchor="middle" font-size="13" style="fill:var(--tx)">' + F.num(yearM[i]) + '</text>';
        bars += '<text x="' + (x + 25) + '" y="226" text-anchor="middle" font-size="13" style="fill:var(--mu)">' + m + '</text>';
      });
      h += '<div class="card"><h2>' + t.monthly + ' ' + Y + '</h2><div class="sub">' + (cop ? 'COP M' : 'US$ ' + (es ? 'miles' : 'k')) + '</div>' + (yearM.some(function (v) { return v > 0; }) ? bars + '</svg>' : '<div class="empty">' + t.noInc + '</div>') + '</div>';
      var rows = Object.keys(cli).map(function (k) { return cli[k]; }).sort(function (a, b) { return b.v - a.v; });
      var tb = rows.map(function (r) { return '<tr><td>' + esc(r.n) + '</td><td>' + esc(r.p) + '</td><td class="r">' + money(r.v) + '</td><td class="r">' + (caus ? nf(r.v / caus * 100, 1) + '%' : '') + '</td></tr>'; }).join('');
      h += '<div class="card"><h2>' + t.byClient + '</h2><div class="sub">' + esc(span) + '</div>' + (rows.length ? '<div class="tw"><table><thead><tr><th>' + t.client + '</th><th>' + t.country + '</th><th class="r">' + t.kCaus + '</th><th class="r">' + t.share + '</th></tr></thead><tbody>' + tb + '<tr class="tot"><td>' + t.total + '</td><td></td><td class="r">' + money(caus) + '</td><td class="r">100%</td></tr></tbody></table></div>' : '<div class="empty">' + t.noInc + '</div>') + '<div class="pnote">' + t.cashNote + '</div></div>';
    }

    if (o.sub === 'cier') {
      var isRen = function (r) { return /renov/i.test(r.x.tipo); };
      var nN = closed.filter(function (r) { return !isRen(r); }).length, nR = closed.length - nN;
      var fl2 = closed.filter(function (r) { return o.ctipo === 'all' || (o.ctipo === 'ren') === isRen(r); }).sort(function (a, b) { return (a.cd || '') < (b.cd || '') ? -1 : 1; });
      var tot = fl2.reduce(function (a, r) { return a + (r.cop || 0); }, 0);
      h += perBar;
      h += '<div class="fl"><div class="seg">' + [['all', t.all + ' (' + closed.length + ')'], ['nue', t.nuevos + ' (' + nN + ')'], ['ren', t.rens + ' (' + nR + ')']].map(function (x) { return '<button data-a="ig" data-k="ctipo" data-v="' + x[0] + '"' + (o.ctipo === x[0] ? ' class="on"' : '') + '>' + x[1] + '</button>'; }).join('') + '</div></div>';
      if (!C) h += '<div class="card"><div class="empty">' + t.noData + '</div></div>';
      else {
        var body = fl2.map(function (r) {
          var x = r.x;
          return '<tr><td>' + esc(x.cliente) + '</td><td>' + badge(x.tipo) + '</td><td>' + (r.sinFirma ? '<span class="mu" title="' + esc(t.noSign) + '">*</span>' : fmtD(x.firma)) + '</td><td>' + fmtD(x.inicio) + '</td><td>' + fmtD(x.fin) + '</td><td class="r">' + (x.meses || '—') + '</td><td>' + (x.moneda || '—') + '</td><td class="r">' + (r.monto === null ? '—' : exact(r.monto, x.moneda)) + '</td></tr>';
        }).join('');
        var anySin = fl2.some(function (r) { return r.sinFirma; });
        h += '<div class="card"><h2>' + t.cl + '</h2><div class="sub">' + t.clSub + '</div>' + (fl2.length ? '<div class="tw"><table><thead><tr><th>' + t.client + '</th><th>' + t.type + '</th><th>' + t.sign + '</th><th>' + t.start + '</th><th>' + t.end + '</th><th class="r">' + t.months + '</th><th>' + t.cur + '</th><th class="r">' + t.amount + '</th></tr></thead><tbody>' + body + '<tr class="tot"><td>' + t.total + ' (' + fl2.length + ')</td><td></td><td></td><td></td><td></td><td></td><td></td><td class="r">' + F.big(tot) + '</td></tr></tbody></table></div>' : '<div class="empty">' + t.noClose + '</div>') + (anySin ? '<div class="pnote">* ' + t.noSign + '.</div>' : '') + '</div>';
      }
    }

    if (o.sub === 'neg') {
      if (!deals) { h += '<div class="card"><div class="empty">' + t.noDeals + '</div></div>'; return h; }
      var isAct = o.est === 'act';
      var base = deals.filter(function (d) { return isAct ? d.estado === 'En negociación' : d.estado === 'Perdido'; });
      var uniq = function (f) { var s = {}; base.forEach(function (d) { if (d[f]) s[d[f]] = 1; }); return Object.keys(s).sort(); };
      var sel = function (k, lab, f, vals) { return '<label class="sl"><span>' + lab + '</span><select data-ig="' + k + '"><option value="all">' + t.allf + '</option>' + vals.map(function (v) { return '<option' + (o[k] === v ? ' selected' : '') + '>' + esc(v) + '</option>'; }).join('') + '</select></label>'; };
      var shown = base.filter(function (d) { return (o.tipo === 'all' || d.tipo === o.tipo) && (o.reg === 'all' || d.region === o.reg) && (o.com === 'all' || d.comercial === o.com) && (o.pae === 'all' || (d.pae || '—') === o.pae); });
      var tipoVals = ['Nuevo', 'Renovación'], paeVals = ['Con PAE', 'Sin PAE', 'No aplica'];
      h += '<div class="fl"><div class="seg"><button data-a="ig" data-k="est" data-v="act"' + (isAct ? ' class="on"' : '') + '>' + t.active + ' (' + deals.filter(function (d) { return d.estado === 'En negociación'; }).length + ')</button><button data-a="ig" data-k="est" data-v="per"' + (!isAct ? ' class="on"' : '') + '>' + t.lost + ' (' + deals.filter(function (d) { return d.estado === 'Perdido'; }).length + ')</button></div>' +
        sel('tipo', t.fType, 'tipo', tipoVals) + sel('reg', t.fRegion, 'region', uniq('region')) + sel('com', t.fSeller, 'comercial', uniq('comercial')) + sel('pae', t.fPae, 'pae', paeVals) + '</div>';
      var cnt = function (f) { return shown.filter(f).length; };
      var sumV = shown.reduce(function (a, d) { return a + d.propuesto; }, 0) * TR;
      h += '<div class="kpis">' + kpi(t.accounts, String(shown.length), isAct ? t.active : t.lost, t.tPipe, 'l') + kpi(t.latam, String(cnt(function (d) { return d.region === 'LATAM'; })), es ? 'cuentas con cobertura LATAM' : 'accounts with LATAM coverage', t.tPipe, 'l') +
        kpi(t.nuevos + ' / ' + t.rens, cnt(function (d) { return d.tipo === 'Nuevo'; }) + ' / ' + cnt(function (d) { return d.tipo === 'Renovación'; }), '', t.tPipe, 'r') + kpi(t.proposed, money(sumV), es ? 'suma del valor propuesto' : 'sum of proposed value', t.tPipe, 'r') + '</div>';
      var rowsN = shown.map(function (d) {
        return '<tr><td>' + esc(d.cuenta) + '</td><td>' + badge(d.tipo || 'Nuevo') + '</td><td>' + esc(d.region) + '</td><td>' + esc(d.comercial) + '</td><td>' + esc(d.pae || '—') + '</td><td class="r">US$ ' + nf(d.propuesto, 0) + '</td><td class="r">' + (d.sinPae ? 'US$ ' + nf(d.sinPae, 0) : '—') + '</td><td class="r">' + (d.meses || '—') + '</td><td>' + fmtD(d.inicio) + '</td>' + (isAct ? '' : '<td>' + fmtD(d.cierre) + '</td><td>' + esc(d.comentarios || '') + '</td>') + '</tr>';
      }).join('');
      h += '<div class="card"><div class="tw">' + (shown.length ? '<table><thead><tr><th>' + t.account + '</th><th>' + t.type + '</th><th>' + t.region + '</th><th>' + t.seller + '</th><th>' + t.pae + '</th><th class="r">' + t.proposed + '</th><th class="r">' + t.altPae + '</th><th class="r">' + t.mths + '</th><th>' + t.startN + '</th>' + (isAct ? '' : '<th>' + t.endN + '</th><th>' + t.comments + '</th>') + '</tr></thead><tbody>' + rowsN + '<tr class="tot"><td>' + t.total + ' (' + shown.length + ')</td><td></td><td></td><td></td><td></td><td class="r">US$ ' + nf(sumV / TR, 0) + '</td><td colspan="' + (isAct ? 3 : 5) + '"></td></tr></tbody></table>' : '<div class="empty">' + (isAct ? t.noneNeg : t.noneLost) + '</div>') + '</div></div>';
      // Línea de tiempo del año (según los filtros)
      var nd = 0, openM = Array(12).fill(0), lostM = Array(12).fill(0);
      var all = deals.filter(function (d) { return (o.tipo === 'all' || d.tipo === o.tipo) && (o.reg === 'all' || d.region === o.reg) && (o.com === 'all' || d.comercial === o.com) && (o.pae === 'all' || (d.pae || '—') === o.pae); });
      all.forEach(function (d) {
        if (!d.inicio) { nd++; return; }
        for (var m = 0; m < 12; m++) {
          var end = iso(Y, m + 1, dim(Y, m + 1));
          if (d.inicio <= end && (!d.cierre || d.cierre > end)) openM[m]++;
        }
        if (d.estado === 'Perdido' && d.cierre && +d.cierre.slice(0, 4) === Y) lostM[+d.cierre.slice(5, 7) - 1]++;
      });
      var mx2 = Math.max.apply(null, [1].concat(openM, lostM)), sv = '<svg viewBox="0 0 1000 260" class="bb" role="img" aria-label="' + esc(t.line) + '"><line x1="0" y1="200" x2="1000" y2="200" style="stroke:var(--ln)"></line>';
      MN.forEach(function (m, i) {
        var x = 22 + i * 80, h1 = Math.round(openM[i] / mx2 * 150), h2 = Math.round(lostM[i] / mx2 * 150);
        if (openM[i]) sv += '<rect x="' + x + '" y="' + (200 - h1) + '" width="26" height="' + h1 + '" rx="3" style="fill:var(--ac)"></rect><text x="' + (x + 13) + '" y="' + (192 - h1) + '" text-anchor="middle" font-size="12" style="fill:var(--tx)">' + openM[i] + '</text>';
        if (lostM[i]) sv += '<rect x="' + (x + 30) + '" y="' + (200 - h2) + '" width="26" height="' + h2 + '" rx="3" style="fill:var(--bad)"></rect><text x="' + (x + 43) + '" y="' + (192 - h2) + '" text-anchor="middle" font-size="12" style="fill:var(--tx)">' + lostM[i] + '</text>';
        sv += '<text x="' + (x + 28) + '" y="224" text-anchor="middle" font-size="13" style="fill:var(--mu)">' + m + '</text>';
      });
      var anyV = openM.some(function (v) { return v; }) || lostM.some(function (v) { return v; });
      h += '<div class="card"><h2>' + t.line + ' ' + Y + '</h2><div class="sub">' + t.lineSub + '</div><div class="leg2"><span><i style="background:var(--ac)"></i>' + t.open + '</span><span><i style="background:var(--bad)"></i>' + t.lostM + '</span></div>' + (anyV ? sv + '</svg>' : '<div class="empty">' + (es ? 'Aún no hay fechas de negociación en el Sheet.' : 'There are no negotiation dates in the Sheet yet.') + '</div>') + (nd ? '<div class="pnote">' + t.noDate(nd) + '</div>' : '') + '</div>';
      h = h.replace('<div class="fl">', (yl.length > 1 ? '<div class="per">' + yc + '</div>' : '') + '<div class="fl">');
    }
    return h;
  };
})();
