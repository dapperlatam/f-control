/* Pestaña Ingresos: Resumen, Cierres y Negociación (las subpestañas viven en el menú lateral).
   Se apoya en app.js (estado S, datos D, formato de dinero, tooltips). */
(function () {
  var PS = 10; // filas por página

  var L = {
    es: {
      title: 'Ingresos', soon: 'Pronto', grains: ['Mes', 'Trimestre', 'Semestre', 'Año'], q: 'T', s: 'S', all: 'Todos', allf: 'Todas',
      // Resumen
      qCaus: '¿Cuánto ingresamos?', qFac: '¿Cuánto de lo que ingresó se facturó?', qRec: '¿Cuánto de lo facturado ya entró?', qCob: '¿Cuánto nos deben?', qArr: '¿A qué ritmo vamos?',
      nCaus: 'Ingreso causado', nFac: 'Ingreso facturado', nRec: 'Ingreso recaudado', nCob: 'Ingreso por cobrar', nArr: 'ARR',
      noFac: 'sin datos aún', arrSub: function (m) { return 'ARR de ' + m; },
      tCaus: function (a, b) { return 'Es el ingreso que corresponde al servicio ya prestado, se haya facturado o cobrado, o no. Ejemplo: un contrato de ' + a + ' a 12 meses causa ' + b + ' cada mes.'; },
      tFac: function (a) { return 'Parte del ingreso causado que ya tiene factura enviada. Ejemplo: en enero se causaron ' + a + '; si ya enviaste la factura por ese valor, está facturado; si todavía no, está causado pero sin facturar. Aún no hay valores de facturas en el Sheet.'; },
      tRec: function (a) { return 'Plata de esas facturas que ya entró al banco. Ejemplo: se facturaron ' + a + ' en enero y el cliente pagó en marzo: se causó y se facturó en enero, y se recaudó en marzo. Aún no hay valores de facturas en el Sheet.'; },
      tCob: function (a, b, d) { return 'Lo facturado menos lo recaudado. Ejemplo: facturaste ' + a + ' y el cliente ha pagado ' + b + ': quedan ' + d + ' por cobrar. Aún no hay valores de facturas en el Sheet.'; },
      tArr: function (a, b) { return 'Es el ingreso causado del último mes con ingresos multiplicado por 12: a qué ritmo anual vamos hoy. Ejemplo: si el mes causó ' + a + ', el ARR es ' + b + '.'; },
      monthly: 'Ingreso causado por mes', byClient: 'Desagregación por cliente', client: 'Cliente', country: 'País', total: 'Total', share: '% del periodo',
      noInc: 'No hay ingreso causado en este periodo.', search: 'Buscar cliente', allCountries: 'Todos los países',
      // Cierres
      cl: 'Cierres del periodo', clSub: 'Contratos firmados en el periodo seleccionado.',
      qN: '¿Cuántos contratos cerramos?', qNn: '¿Cuántos fueron nuevos?', qNr: '¿Cuántos fueron renovaciones?', qNp: '¿Cuántos incluyen PAE?', qNv: '¿Por cuánto valor cerramos?',
      nN: 'Contratos cerrados', nNn: 'Cierres nuevos', nNr: 'Cierres de renovación', nNp: 'Cierres con PAE', nNv: 'Valor total cerrado',
      tN: 'Contratos cuya firma cae en el periodo. Si la firma aún no está en el Sheet se usa el inicio del servicio. Ejemplo: si en diciembre se firmaron 3 contratos, aquí salen 3.',
      tNn: 'Contratos de clientes que firman con Dapper por primera vez. Ejemplo: Procuraduría.', tNr: 'Contratos de clientes que ya tenían contrato y lo renovaron. Ejemplo: Coca-Cola renovó su contrato anual.',
      tNp: 'Cierres que incluyen un Public Affairs Engineer (PAE) dedicado al cliente.', tNv: 'Suma del monto total de los contratos del periodo (valor mensual por meses), en la moneda que elijas arriba.',
      type: 'Tipo', renN: 'N° renovación', sign: 'Firma', start: 'Inicio servicio', end: 'Fin contrato', months: 'Meses', cur: 'Moneda', amount: 'Monto total del contrato', pae: 'PAE',
      nuevo: 'Nuevo', ren: 'Renovación', nuevos: 'Nuevos', rens: 'Renovaciones', conPae: 'Con PAE', sinPae: 'Sin PAE', noClose: 'No hay contratos cerrados con estos filtros.', noSign: 'sin firma en el Sheet: se usa el inicio del servicio',
      noData: 'Todavía no hay contratos en el archivo de ingresos.', noDeals: 'Todavía no hay datos de negociación en el archivo de ingresos.',
      // Negociación
      active: 'En negociación', lost: 'Perdidos', region: 'Región', seller: 'Comercial', proposed: 'Valor propuesto', altPae: 'Alternativa sin PAE', startN: 'Inicio negociación', endN: 'Cierre negociación', comments: 'Comentarios',
      fType: 'Tipo', fRegion: 'Región', fSeller: 'Comercial', fPae: 'PAE', account: 'Cuenta', mths: 'Meses',
      qA: '¿Cuántas cuentas hay en negociación?', qAl: '¿Cuántas son LATAM?', qAt: '¿Cuántas son nuevas y cuántas renovaciones?', qAv: '¿Cuánto valor hay en juego?',
      qP: '¿Cuántas cuentas perdimos?',
      nA: 'Cuentas en negociación', nP: 'Cuentas perdidas', nAl: 'Cuentas con cobertura LATAM', nAt: 'Nuevas / Renovaciones', nAv: 'Valor propuesto total',
      tA: 'Cuentas que hoy están negociando con el equipo comercial, con los filtros que elijas.', tAl: 'Cuentas cuya cobertura propuesta es todo Latinoamérica.', tAt: 'Cuántas son clientes nuevos y cuántas renuevan un contrato existente.', tAv: 'Suma del valor propuesto (el primero que aparece en la tabla). No suma la alternativa sin PAE.',
      line: 'Negociaciones a lo largo del año', lineSub: 'Cuentas abiertas al cierre de cada mes y cuentas perdidas en el mes, según las fechas de inicio y cierre de negociación.',
      open: 'Abiertas', lostM: 'Perdidas en el mes', noDate: function (n) { return n + (n === 1 ? ' cuenta no tiene' : ' cuentas no tienen') + ' fecha de inicio y no entra en esta gráfica.'; },
      noneLost: 'No hay cuentas perdidas con estos filtros.', noneNeg: 'No hay cuentas en negociación con estos filtros.', showing: function (a, b, n) { return 'Mostrando ' + a + ' a ' + b + ' de ' + n; }, noDates: 'Aún no hay fechas de negociación en el Sheet.'
    },
    en: {
      title: 'Revenue', soon: 'Soon', grains: ['Month', 'Quarter', 'Half', 'Year'], q: 'Q', s: 'H', all: 'All', allf: 'All',
      qCaus: 'How much did we earn?', qFac: 'How much of it was invoiced?', qRec: 'How much of the invoiced amount has come in?', qCob: 'How much are we owed?', qArr: 'What pace are we on?',
      nCaus: 'Accrued revenue', nFac: 'Invoiced revenue', nRec: 'Collected revenue', nCob: 'Receivable revenue', nArr: 'ARR',
      noFac: 'no data yet', arrSub: function (m) { return 'ARR of ' + m; },
      tCaus: function (a, b) { return 'Revenue for service already delivered, whether or not it was invoiced or collected. Example: a ' + a + ' contract over 12 months accrues ' + b + ' per month.'; },
      tFac: function (a) { return 'Part of the accrued revenue that already has an invoice sent. Example: ' + a + ' accrued in January; if you already sent the invoice for that amount it is invoiced, otherwise it is accrued but not invoiced. There are no invoice values in the Sheet yet.'; },
      tRec: function (a) { return 'Cash from those invoices already in the bank. Example: ' + a + ' invoiced in January and paid in March: accrued and invoiced in January, collected in March. There are no invoice values in the Sheet yet.'; },
      tCob: function (a, b, d) { return 'Invoiced minus collected. Example: you invoiced ' + a + ' and the client has paid ' + b + ': ' + d + ' is receivable. There are no invoice values in the Sheet yet.'; },
      tArr: function (a, b) { return 'Accrued revenue of the last month with revenue times 12: the annual pace today. Example: if the month accrued ' + a + ', ARR is ' + b + '.'; },
      monthly: 'Accrued revenue by month', byClient: 'Breakdown by client', client: 'Client', country: 'Country', total: 'Total', share: '% of period',
      noInc: 'No accrued revenue in this period.', search: 'Search client', allCountries: 'All countries',
      cl: 'Closed in the period', clSub: 'Contracts signed in the selected period.',
      qN: 'How many contracts did we close?', qNn: 'How many were new?', qNr: 'How many were renewals?', qNp: 'How many include PAE?', qNv: 'What was the closed value?',
      nN: 'Closed contracts', nNn: 'New closings', nNr: 'Renewal closings', nNp: 'Closings with PAE', nNv: 'Total closed value',
      tN: 'Contracts signed in the period. If the signing date is not in the Sheet yet, the service start is used. Example: 3 contracts signed in December show 3.',
      tNn: 'Contracts from clients signing with Dapper for the first time. Example: Procuraduría.', tNr: 'Contracts from clients that already had one and renewed. Example: Coca-Cola renewed its annual contract.',
      tNp: 'Closings that include a dedicated Public Affairs Engineer (PAE).', tNv: 'Sum of the total contract value (monthly value times months), in the currency selected above.',
      type: 'Type', renN: 'Renewal no.', sign: 'Signed', start: 'Service start', end: 'Contract end', months: 'Months', cur: 'Currency', amount: 'Total contract value', pae: 'PAE',
      nuevo: 'New', ren: 'Renewal', nuevos: 'New', rens: 'Renewals', conPae: 'With PAE', sinPae: 'Without PAE', noClose: 'No contracts closed with these filters.', noSign: 'no signing date in the Sheet: service start used',
      noData: 'There are no contracts in the revenue file yet.', noDeals: 'There is no negotiation data in the revenue file yet.',
      active: 'In negotiation', lost: 'Lost', region: 'Region', seller: 'Salesperson', proposed: 'Proposed value', altPae: 'Alternative without PAE', startN: 'Negotiation start', endN: 'Negotiation close', comments: 'Comments',
      fType: 'Type', fRegion: 'Region', fSeller: 'Salesperson', fPae: 'PAE', account: 'Account', mths: 'Months',
      qA: 'How many accounts are in negotiation?', qAl: 'How many are LATAM?', qAt: 'How many are new and how many renewals?', qAv: 'How much value is at stake?',
      qP: 'How many accounts did we lose?',
      nA: 'Accounts in negotiation', nP: 'Lost accounts', nAl: 'Accounts with LATAM coverage', nAt: 'New / Renewals', nAv: 'Total proposed value',
      tA: 'Accounts currently negotiating with the sales team, with the filters you choose.', tAl: 'Accounts whose proposed coverage is all of Latin America.', tAt: 'How many are new clients and how many renew an existing contract.', tAv: 'Sum of the proposed value (the first one in the table). It does not add the alternative without PAE.',
      line: 'Negotiations through the year', lineSub: 'Accounts open at the end of each month and accounts lost in the month, based on negotiation start and close dates.',
      open: 'Open', lostM: 'Lost in the month', noDate: function (n) { return n + (n === 1 ? ' account has' : ' accounts have') + ' no start date and are left out of this chart.'; },
      noneLost: 'No lost accounts with these filters.', noneNeg: 'No accounts in negotiation with these filters.', showing: function (a, b, n) { return 'Showing ' + a + ' to ' + b + ' of ' + n; }, noDates: 'There are no negotiation dates in the Sheet yet.'
    }
  };


  // Textos de la sub-pestaña Facturación
  var LF = {
    es: {
      sub: 'Facturas esperadas por mes, con su estado. El estado Retrasado se calcula solo por fecha.',
      qEsp: '¿Cuánto esperamos facturar este mes?', qFact: '¿Cuánto ya se facturó?', qPag: '¿Cuánto ya se pagó?', qRet: '¿Cuánto está retrasado?',
      nEsp: 'Facturas esperadas', nFact: 'Facturado del mes', nPag: 'Pagado del mes', nRet: 'Retrasado en todos los meses',
      tEsp: 'Suma de las facturas cuya fecha estimada cae en el mes elegido, sin importar su estado. Ejemplo: si hay 3 facturas estimadas para enero, aquí se suman las 3.',
      tFact: 'Parte de lo esperado del mes que ya tiene factura enviada (estado Facturada o Pagada). Ejemplo: de 3 facturas de enero, si 2 ya se enviaron, se suman esas 2.',
      tPag: 'Parte de lo esperado del mes que ya fue pagada por el cliente. Ejemplo: de 3 facturas de enero, si 1 ya se pagó, se suma esa 1.',
      tRet: 'Facturas que pasaron su fecha sin facturarse, o facturadas cuyo pago esperado ya pasó, en cualquier mes. Se calcula solo con la fecha de hoy.',
      client: 'Cliente', est: 'Fecha estimada', val: 'Valor', state: 'Estado', fInv: 'Factura', fDue: 'Pago esperado', fPaid: 'Pago', comm: 'Comentario',
      sPend: 'Pendiente de factura', sInv: 'Facturada', sPaid: 'Pagada', sLate: 'Retrasado', lateInv: 'Factura atrasada', latePay: 'Pago atrasado',
      fState: 'Estado', fAll: 'Todos', fLateAll: 'Retrasado (todos los meses)', search: 'Buscar cliente',
      none: 'No hay facturas esperadas en este mes con estos filtros.', noTab: 'Todavía no existe la pestaña Facturación en el archivo de ingresos.',
      test: 'PRUEBA', testNote: 'Las filas marcadas PRUEBA son ejemplos para probar esta sección. Se borran a mano del Sheet.',
      total: 'Total', newB: '+ Nueva factura', edit: 'Editar', mIn: 'de', nInv: function (n) { return n + (n === 1 ? ' factura' : ' facturas'); }
    },
    en: {
      sub: 'Expected invoices by month, with their status. Late is worked out automatically from the dates.',
      qEsp: 'How much do we expect to invoice this month?', qFact: 'How much has been invoiced?', qPag: 'How much has been paid?', qRet: 'How much is late?',
      nEsp: 'Expected invoices', nFact: 'Invoiced this month', nPag: 'Paid this month', nRet: 'Late across all months',
      tEsp: 'Sum of the invoices whose estimated date falls in the chosen month, whatever their status. Example: 3 invoices estimated for January add up here.',
      tFact: 'Part of the month\'s expected amount that already has an invoice sent (Invoiced or Paid). Example: if 2 of 3 January invoices went out, those 2 add up.',
      tPag: 'Part of the month\'s expected amount the client has already paid. Example: if 1 of 3 January invoices is paid, that 1 adds up.',
      tRet: 'Invoices past their date without being invoiced, or invoiced ones whose expected payment date has passed, in any month. Uses today\'s date.',
      client: 'Client', est: 'Estimated date', val: 'Value', state: 'Status', fInv: 'Invoice', fDue: 'Expected payment', fPaid: 'Payment', comm: 'Comment',
      sPend: 'Invoice pending', sInv: 'Invoiced', sPaid: 'Paid', sLate: 'Late', lateInv: 'Invoice overdue', latePay: 'Payment overdue',
      fState: 'Status', fAll: 'All', fLateAll: 'Late (all months)', search: 'Search client',
      none: 'No expected invoices this month with these filters.', noTab: 'The Facturación tab does not exist yet in the revenue file.',
      test: 'TEST', testNote: 'Rows marked TEST are examples to try this section. Delete them by hand in the Sheet.',
      total: 'Total', newB: '+ New invoice', edit: 'Edit', mIn: 'of', nInv: function (n) { return n + (n === 1 ? ' invoice' : ' invoices'); }
    }
  };

  function ig(S) { if (!S.ig) S.ig = { sub: 'res', g: 'a', idx: null, year: null, tipo: 'all', ctipo: 'all', cpae: 'all', reg: 'all', com: 'all', pae: 'all', est: 'act', q: '', cty: 'all', pc: 0, pk: 0, pn: 0, pf: 0, fmn: null, fs: 'all', fq: '' }; return S.ig; }
  window.IngSub = function (S) { return ig(S).sub; };
  window.IngAct = function (S, k, v) {
    var o = ig(S);
    if (k === 'pc' || k === 'pk' || k === 'pn' || k === 'pf') { o[k] = +v; return; }
    if (k === 'modal') { var mm = String(v || '').split(':'); o.modal = v ? { t: mm[0], row: mm[1] ? +mm[1] : 0 } : null; return; }
    if (k === 'g') { o.g = v; o.idx = null; } else if (k === 'idx' || k === 'year' || k === 'fmn') o[k] = +v; else o[k] = v;
    o.pc = 0; o.pk = 0; o.pn = 0; o.pf = 0;
  };

  // Envío de formularios de edición (login de edición, nueva cuenta, editar, perdido, cerrado)
  window.IngSubmit = function (form, env) {
    var S = env.S, o = ig(S), kind = form.dataset.form, fd = {}, err = form.querySelector('.err'), btn = form.querySelector('button[type=submit]');
    new FormData(form).forEach(function (v, k) { fd[k] = v; });
    var fail = function (m) { if (err) err.textContent = m; if (btn) btn.disabled = false; };
    if (btn) btn.disabled = true; if (err) err.textContent = '';
    var url = '/api/negociacion', body;
    if (kind === 'login') { url = '/api/edit-login'; body = { password: fd.password }; }
    else if (kind === 'fnew') { url = '/api/facturacion'; body = { action: 'create', data: fd }; }
    else if (kind === 'fedit') { url = '/api/facturacion'; body = { action: 'update', row: +form.dataset.row, expected: form.dataset.exp, data: fd }; }
    else if (kind === 'new') body = { action: 'create', data: fd };
    else body = { action: { edit: 'update', lost: 'lost', close: 'close' }[kind], row: +form.dataset.row, expected: form.dataset.exp, data: fd };
    fetch(url, { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, j: j, st: r.status }; }); })
      .then(function (x) {
        if (!x.ok) return fail(x.j.error || ((S.lang === 'es' ? 'Error del servidor (código ' : 'Server error (code ') + x.st + ').'));
        o.modal = null; o.flash = kind === 'login' ? '' : (S.lang === 'es' ? 'Guardado en el Sheet.' : 'Saved to the Sheet.');
        env.load(true);
      }).catch(function () { fail(S.lang === 'es' ? 'No se pudo conectar. Intenta de nuevo.' : 'Could not connect. Try again.'); });
  };

  function dim(y, m) { return new Date(y, m, 0).getDate(); }
  function iso(y, m, d) { return y + '-' + String(m).padStart(2, '0') + '-' + String(d).padStart(2, '0'); }

  window.IngView = function (c) {
    var S = c.S, D = c.D, F = c.F, es = S.lang === 'es', t = L[S.lang], esc = c.esc, nf = c.nf, o = ig(S), TR = D.trm;
    var MN = c.MS[S.lang], ML_ = c.ML[S.lang], cop = F.cop;
    var asY = +D.asOf.slice(0, 4), asM = +D.asOf.slice(5, 7);
    var ys = {}; ys[asY] = 1;
    D.I.forEach(function (r) { ys[r[0]] = 1; });
    (D.C || []).forEach(function (x) { [x.firma, x.inicio].forEach(function (d) { if (d) ys[+d.slice(0, 4)] = 1; }); });
    (D.deals || []).forEach(function (x) { [x.inicio, x.cierre].forEach(function (d) { if (d) ys[+d.slice(0, 4)] = 1; }); });
    (D.FA || []).forEach(function (x) { if (x.fechaEst) ys[+x.fechaEst.slice(0, 4)] = 1; });
    var y0 = Math.min.apply(null, Object.keys(ys).map(Number)), yl = []; for (var yy = y0; yy <= asY; yy++) yl.push(yy);
    Object.keys(ys).map(Number).forEach(function (y) { if (yl.indexOf(y) < 0) yl.push(y); }); yl.sort();
    if (o.year === null || yl.indexOf(o.year) < 0) o.year = asY;
    var Y = o.year;
    var nIdx = { m: 12, q: 4, s: 2, a: 1 }[o.g];
    if (o.idx === null || o.idx >= nIdx) o.idx = o.g === 'm' ? asM - 1 : o.g === 'q' ? Math.floor((asM - 1) / 3) : o.g === 's' ? (asM > 6 ? 1 : 0) : 0;
    var per = { m: [o.idx, o.idx], q: [o.idx * 3, o.idx * 3 + 2], s: [o.idx * 6, o.idx * 6 + 5], a: [0, 11] }[o.g];
    var from = iso(Y, per[0] + 1, 1), to = iso(Y, per[1] + 1, dim(Y, per[1] + 1));
    var inPer = function (d) { return d && d >= from && d <= to; };
    var spanTxt = o.g === 'a' ? String(Y) : o.g === 'm' ? ML_[per[0]] + ' ' + (es ? 'de ' : '') + Y : ML_[per[0]] + (es ? ' a ' : ' to ') + ML_[per[1]] + (es ? ' de ' : ' ') + Y;

    var h = c.head(t.title, spanTxt);

    var chip = function (label, on, k, v) { return '<button class="chip' + (on ? ' on' : '') + '" data-a="ig" data-k="' + k + '" data-v="' + v + '">' + label + '</button>'; };
    var opts = o.g === 'm' ? MN.map(function (m, i) { return chip(m, i === o.idx, 'idx', i); }) : o.g === 'q' ? [0, 1, 2, 3].map(function (i) { return chip(t.q + (i + 1), i === o.idx, 'idx', i); }) : o.g === 's' ? [0, 1].map(function (i) { return chip(t.s + (i + 1), i === o.idx, 'idx', i); }) : [];
    var gr = ['m', 'q', 's', 'a'].map(function (g, i) { return '<button data-a="ig" data-k="g" data-v="' + g + '"' + (o.g === g ? ' class="on"' : '') + '>' + t.grains[i] + '</button>'; }).join('');
    var yc = '<div class="chips">' + yl.map(function (y) { return chip(y, y === Y, 'year', y); }).join('') + '</div>';
    var perBar = '<div class="per ip"><div class="seg">' + gr + '</div>' + yc + '<div class="chips">' + opts.join('') + '</div></div>';

    var kpi = function (q, v, s, tp, side, dim_) { return '<div class="kc"><div class="kb st"><span class="kq">' + q + '</span><span class="kv' + (dim_ ? ' ' + (dim_ === true ? 'dm' : dim_) : '') + '">' + v + '</span><span class="ks">' + esc(s) + '</span></div><span class="kt">' + c.tip(tp, side) + '</span></div>'; };
    var money = function (cc) { return F.money(cc); };
    var toCop = function (amt, cur) { return cur === 'USD' ? amt * TR : amt; };
    var exact = function (amt, cur) { return (cur === 'USD' ? 'US$ ' : 'COP ') + nf(Math.round(amt), 0); };
    var badge = function (tp) { return '<span class="bd ' + (/renov/i.test(tp) ? 'ren' : 'nue') + '">' + (/renov/i.test(tp) ? t.ren : t.nuevo) + '</span>'; };
    var fmtD = function (d) { return d ? (+d.slice(8)) + ' ' + MN[+d.slice(5, 7) - 1] + ' ' + d.slice(0, 4) : '—'; };
    var pager = function (total, page, key) {
      var n = Math.ceil(total / PS); if (n <= 1) return '';
      var a = page * PS + 1, b = Math.min(total, a + PS - 1), btns = '';
      btns += '<button class="chip pg" data-a="ig" data-k="' + key + '" data-v="' + Math.max(0, page - 1) + '"' + (page === 0 ? ' disabled' : '') + ' aria-label="‹">‹</button>';
      for (var i = 0; i < n; i++) btns += chip(i + 1, i === page, key, i).replace('class="chip', 'class="chip pg');
      btns += '<button class="chip pg" data-a="ig" data-k="' + key + '" data-v="' + Math.min(n - 1, page + 1) + '"' + (page >= n - 1 ? ' disabled' : '') + ' aria-label="›">›</button>';
      return '<div class="pgr"><span class="mu">' + t.showing(a, b, total) + '</span><div class="chips">' + btns + '</div></div>';
    };

    var C = D.C, deals = D.deals;
    var contr = (C || []).map(function (x) {
      var monto = x.meses > 0 || x.mensual > 0 ? x.mensual * Math.max(x.meses, 1) : null;
      var cd = x.firma || x.inicio;
      return { x: x, cd: cd, sinFirma: !x.firma, monto: monto, cop: monto === null ? null : toCop(monto, x.moneda) };
    });
    var closed = contr.filter(function (r) { return inPer(r.cd); });

    /* ---------- Resumen ---------- */
    if (o.sub === 'res') {
      var months = []; for (var i = per[0]; i <= per[1]; i++) months.push(i);
      var yearM = Array(12).fill(0), cli = {};
      D.I.forEach(function (r) {
        if (r[0] !== Y) return; var cc = r[5] || r[4] * TR; yearM[r[1] - 1] += cc;
        if (r[1] - 1 >= per[0] && r[1] - 1 <= per[1]) { var k = r[2]; if (!cli[k]) cli[k] = { n: k, p: r[3], v: 0 }; cli[k].v += cc; }
      });
      var caus = months.reduce(function (a, i2) { return a + yearM[i2]; }, 0);
      var lastM = per[1]; for (var j = per[1]; j >= per[0]; j--) { if (yearM[j] > 0) { lastM = j; break; } }
      var arr = yearM[lastM] * 12;
      var ex = F.money(12000 * TR), ex1 = F.money(1000 * TR), ex3 = F.money(3000 * TR), ex2 = F.money(2000 * TR);
      h += perBar;
      h += '<div class="kpis k5">' +
        kpi(t.qCaus, money(caus), t.nCaus + ' · ' + spanTxt, t.tCaus(ex, ex1), 'l') +
        kpi(t.qFac, '—', t.nFac + ' · ' + spanTxt + ' (' + t.noFac + ')', t.tFac(ex1), 'l', true) +
        kpi(t.qRec, '—', t.nRec + ' · ' + spanTxt + ' (' + t.noFac + ')', t.tRec(ex1), 'l', true) +
        kpi(t.qCob, '—', t.nCob + ' · ' + spanTxt + ' (' + t.noFac + ')', t.tCob(ex3, ex2, ex1), 'r', true) +
        kpi(t.qArr, money(arr), t.nArr + ' · ' + ML_[lastM] + ' ' + Y, t.tArr(ex1, F.money(12000 * TR)), 'r') + '</div>';
      var mx = Math.max.apply(null, [1].concat(yearM)), bars = '<svg viewBox="0 0 1000 250" class="bb" role="img" aria-label="' + esc(t.monthly) + '"><line x1="0" y1="200" x2="1000" y2="200" style="stroke:var(--ln)"></line>';
      MN.forEach(function (m, i3) {
        var x = 30 + i3 * 80, hh = Math.round(yearM[i3] / mx * 160), on = i3 >= per[0] && i3 <= per[1];
        if (yearM[i3] > 0) bars += '<rect x="' + x + '" y="' + (200 - hh) + '" width="50" height="' + hh + '" rx="4" style="fill:' + (on ? 'var(--ac)' : 'var(--g)') + '"></rect><text x="' + (x + 25) + '" y="' + (192 - hh) + '" text-anchor="middle" font-size="13" style="fill:var(--tx)">' + F.num(yearM[i3]) + '</text>';
        bars += '<text x="' + (x + 25) + '" y="226" text-anchor="middle" font-size="13" style="fill:var(--mu)">' + m + '</text>';
      });
      h += '<div class="card"><h2>' + t.monthly + ' ' + Y + '</h2><div class="sub">' + (cop ? 'COP M' : 'US$ ' + (es ? 'miles' : 'k')) + '</div>' + (yearM.some(function (v) { return v > 0; }) ? bars + '</svg>' : '<div class="empty">' + t.noInc + '</div>') + '</div>';
      // Tabla por cliente: buscador, país y paginación
      var all = Object.keys(cli).map(function (k) { return cli[k]; }).sort(function (a, b) { return b.v - a.v; });
      var countries = {}; all.forEach(function (r) { if (r.p) countries[r.p] = 1; });
      var rows = all.filter(function (r) { return (o.cty === 'all' || r.p === o.cty) && (!o.q || r.n.toLowerCase().indexOf(o.q.toLowerCase()) >= 0); });
      var totF = rows.reduce(function (a, r) { return a + r.v; }, 0);
      if (o.pc * PS >= rows.length) o.pc = 0;
      var page = rows.slice(o.pc * PS, o.pc * PS + PS);
      var tb = page.map(function (r) { return '<tr><td>' + esc(r.n) + '</td><td>' + esc(r.p) + '</td><td class="r">' + money(r.v) + '</td><td class="r">' + (caus ? nf(r.v / caus * 100, 1) + '%' : '') + '</td></tr>'; }).join('');
      var flt = '<div class="fl"><label class="sl"><span>' + t.search + '</span><input type="search" data-ig="q" value="' + esc(o.q) + '" placeholder="' + t.client + '"></label>' +
        '<label class="sl"><span>' + t.country + '</span><select data-ig="cty"><option value="all">' + t.allCountries + '</option>' + Object.keys(countries).sort().map(function (k) { return '<option' + (o.cty === k ? ' selected' : '') + '>' + esc(k) + '</option>'; }).join('') + '</select></label></div>';
      h += '<div class="card"><h2>' + t.byClient + '</h2><div class="sub">' + esc(spanTxt) + '</div>' + (all.length ? flt + '<div class="tw"><table><thead><tr><th>' + t.client + '</th><th>' + t.country + '</th><th class="r">' + t.nCaus + '</th><th class="r">' + t.share + '</th></tr></thead><tbody>' + tb + '<tr class="tot"><td>' + t.total + ' (' + rows.length + ')</td><td></td><td class="r">' + money(totF) + '</td><td class="r">' + (caus ? nf(totF / caus * 100, 1) + '%' : '') + '</td></tr></tbody></table></div>' + pager(rows.length, o.pc, 'pc') : '<div class="empty">' + t.noInc + '</div>') + '</div>';
    }

    /* ---------- Cierres ---------- */
    if (o.sub === 'cier') {
      var isRen = function (r) { return /renov/i.test(r.x.tipo); };
      var fl2 = closed.filter(function (r) { return (o.ctipo === 'all' || (o.ctipo === 'ren') === isRen(r)) && (o.cpae === 'all' || (o.cpae === 'con') === (r.x.pae === 'Con PAE')); }).sort(function (a, b) { return (a.cd || '') < (b.cd || '') ? -1 : 1; });
      var nN = fl2.filter(function (r) { return !isRen(r); }).length, nR = fl2.length - nN, nP = fl2.filter(function (r) { return r.x.pae === 'Con PAE'; }).length;
      var tot = fl2.reduce(function (a, r) { return a + (r.cop || 0); }, 0);
      h += perBar;
      var sg = function (k, cur, items) { return '<div class="seg">' + items.map(function (x) { return '<button data-a="ig" data-k="' + k + '" data-v="' + x[0] + '"' + (cur === x[0] ? ' class="on"' : '') + '>' + x[1] + '</button>'; }).join('') + '</div>'; };
      h += '<div class="fl">' + sg('ctipo', o.ctipo, [['all', t.all], ['nue', t.nuevos], ['ren', t.rens]]) + sg('cpae', o.cpae, [['all', t.all + ' PAE'], ['con', t.conPae], ['sin', t.sinPae]]) + '</div>';
      h += '<div class="kpis k5">' + kpi(t.qN, String(fl2.length), t.nN + ' · ' + spanTxt, t.tN, 'l') + kpi(t.qNn, String(nN), t.nNn + ' · ' + spanTxt, t.tNn, 'l') + kpi(t.qNr, String(nR), t.nNr + ' · ' + spanTxt, t.tNr, 'l') +
        kpi(t.qNp, String(nP), t.nNp + ' · ' + spanTxt, t.tNp, 'r') + kpi(t.qNv, fl2.length ? money(tot) : '—', t.nNv + ' · ' + spanTxt, t.tNv, 'r') + '</div>';
      if (!C) h += '<div class="card"><div class="empty">' + t.noData + '</div></div>';
      else {
        if (o.pk * PS >= fl2.length) o.pk = 0;
        var pg = fl2.slice(o.pk * PS, o.pk * PS + PS);
        var body = pg.map(function (r) {
          var x = r.x;
          return '<tr><td>' + esc(x.cliente) + '</td><td>' + badge(x.tipo) + '</td><td class="r">' + (isRen(r) ? x.renovN || '—' : '') + '</td><td>' + (x.pae ? (x.pae === 'Con PAE' ? '<b>' + t.conPae + '</b>' : t.sinPae) : '—') + '</td><td>' + (r.sinFirma ? '<span class="mu" title="' + esc(t.noSign) + '">*</span>' : fmtD(x.firma)) + '</td><td>' + fmtD(x.inicio) + '</td><td>' + fmtD(x.fin) + '</td><td class="r">' + (x.meses || '—') + '</td><td>' + (x.moneda || '—') + '</td><td class="r">' + (r.monto === null ? '—' : exact(r.monto, x.moneda)) + '</td></tr>';
        }).join('');
        var anySin = fl2.some(function (r) { return r.sinFirma; });
        h += '<div class="card"><h2>' + t.cl + '</h2><div class="sub">' + t.clSub + '</div>' + (fl2.length ? '<div class="tw"><table><thead><tr><th>' + t.client + '</th><th>' + t.type + '</th><th class="r">' + t.renN + '</th><th>' + t.pae + '</th><th>' + t.sign + '</th><th>' + t.start + '</th><th>' + t.end + '</th><th class="r">' + t.months + '</th><th>' + t.cur + '</th><th class="r">' + t.amount + '</th></tr></thead><tbody>' + body + '<tr class="tot"><td>' + t.total + ' (' + fl2.length + ')</td><td colspan="8"></td><td class="r">' + F.big(tot) + '</td></tr></tbody></table></div>' + pager(fl2.length, o.pk, 'pk') : '<div class="empty">' + t.noClose + '</div>') + (anySin ? '<div class="pnote">* ' + t.noSign + '.</div>' : '') + '</div>';
      }
    }

    /* ---------- Negociación ---------- */
    if (o.sub === 'neg') {
      if (!deals) { h += '<div class="card"><div class="empty">' + t.noDeals + '</div></div>'; return h; }
      var isAct = o.est === 'act';
      var base = deals.filter(function (d) { return isAct ? d.estado === 'En negociación' : d.estado === 'Perdido'; });
      var uniq = function (f) { var s = {}; base.forEach(function (d) { if (d[f]) s[d[f]] = 1; }); return Object.keys(s).sort(); };
      var sel = function (k, lab, vals) { return '<label class="sl"><span>' + lab + '</span><select data-ig="' + k + '"><option value="all">' + t.allf + '</option>' + vals.map(function (v) { return '<option' + (o[k] === v ? ' selected' : '') + '>' + esc(v) + '</option>'; }).join('') + '</select></label>'; };
      var okF = function (d) { return (o.tipo === 'all' || d.tipo === o.tipo) && (o.reg === 'all' || d.region === o.reg) && (o.com === 'all' || d.comercial === o.com) && (o.pae === 'all' || (d.pae || '—') === o.pae); };
      var shown = base.filter(okF);
      h += '<div class="fl"><div class="seg"><button data-a="ig" data-k="est" data-v="act"' + (isAct ? ' class="on"' : '') + '>' + t.active + ' (' + deals.filter(function (d) { return d.estado === 'En negociación'; }).length + ')</button><button data-a="ig" data-k="est" data-v="per"' + (!isAct ? ' class="on"' : '') + '>' + t.lost + ' (' + deals.filter(function (d) { return d.estado === 'Perdido'; }).length + ')</button></div>' +
        sel('tipo', t.fType, ['Nuevo', 'Renovación']) + sel('reg', t.fRegion, uniq('region')) + sel('com', t.fSeller, uniq('comercial')) + sel('pae', t.fPae, ['Con PAE', 'Sin PAE', 'No aplica']) + '</div>';
      var cnt = function (f) { return shown.filter(f).length; };
      var sumV = shown.reduce(function (a, d) { return a + d.propuesto; }, 0) * TR;
      h += '<div class="kpis">' + kpi(isAct ? t.qA : t.qP, String(shown.length), (isAct ? t.nA : t.nP), t.tA, 'l') + kpi(t.qAl, String(cnt(function (d) { return d.region === 'LATAM'; })), t.nAl, t.tAl, 'l') +
        kpi(t.qAt, cnt(function (d) { return d.tipo === 'Nuevo'; }) + ' / ' + cnt(function (d) { return d.tipo === 'Renovación'; }), t.nAt, t.tAt, 'r') + kpi(t.qAv, money(sumV), t.nAv, t.tAv, 'r') + '</div>';
      var ed = D.canEdit, T2 = es;
      var tbar = '';
      if (D.editOn) tbar = '<div class="tbar">' + (o.flash ? '<span class="ok">' + esc(o.flash) + '</span>' : '') + (ed ? '<button class="btn pr" data-a="ig" data-k="modal" data-v="new">+ ' + (T2 ? 'Nueva cuenta' : 'New account') + '</button><button class="btn" data-a="editoff">' + (T2 ? 'Salir de edición' : 'Exit editing') + '</button>' : '<button class="btn" data-a="ig" data-k="modal" data-v="login">' + (T2 ? 'Editar' : 'Edit') + '</button>') + '</div>';
      h += tbar;
      if (o.pn * PS >= shown.length) o.pn = 0;
      var pgN = shown.slice(o.pn * PS, o.pn * PS + PS);
      var rowsN = pgN.map(function (d) {
        return '<tr><td>' + esc(d.cuenta) + '</td><td>' + badge(d.tipo || 'Nuevo') + '</td><td>' + esc(d.region) + '</td><td>' + esc(d.comercial) + '</td><td>' + esc(d.pae || '—') + '</td><td class="r">US$ ' + nf(d.propuesto, 0) + '</td><td class="r">' + (d.sinPae ? 'US$ ' + nf(d.sinPae, 0) : '—') + '</td><td class="r">' + (d.meses || '—') + '</td><td>' + fmtD(d.inicio) + '</td>' + (isAct ? '' : '<td>' + fmtD(d.cierre) + '</td><td>' + esc(d.comentarios || '') + '</td>') + (ed ? '<td class="act"><button class="mini" data-a="ig" data-k="modal" data-v="edit:' + d.row + '">' + (T2 ? 'Editar' : 'Edit') + '</button>' + (isAct ? '<button class="mini" data-a="ig" data-k="modal" data-v="lost:' + d.row + '">' + (T2 ? 'Perdido' : 'Lost') + '</button><button class="mini ok" data-a="ig" data-k="modal" data-v="close:' + d.row + '">' + (T2 ? 'Cerrado' : 'Closed') + '</button>' : '') + '</td>' : '') + '</tr>';
      }).join('');
      h += '<div class="card"><div class="tw">' + (shown.length ? '<table><thead><tr><th>' + t.account + '</th><th>' + t.type + '</th><th>' + t.region + '</th><th>' + t.seller + '</th><th>' + t.pae + '</th><th class="r">' + t.proposed + '</th><th class="r">' + t.altPae + '</th><th class="r">' + t.mths + '</th><th>' + t.startN + '</th>' + (isAct ? '' : '<th>' + t.endN + '</th><th>' + t.comments + '</th>') + (ed ? '<th></th>' : '') + '</tr></thead><tbody>' + rowsN + '<tr class="tot"><td>' + t.total + ' (' + shown.length + ')</td><td></td><td></td><td></td><td></td><td class="r">US$ ' + nf(sumV / TR, 0) + '</td><td colspan="' + ((isAct ? 3 : 5) + (ed ? 1 : 0)) + '"></td></tr></tbody></table>' : '<div class="empty">' + (isAct ? t.noneNeg : t.noneLost) + '</div>') + '</div>' + pager(shown.length, o.pn, 'pn') + '</div>';
      // Línea de tiempo del año (según los filtros de tipo, región, comercial y PAE)
      var nd = 0, openM = Array(12).fill(0), lostM = Array(12).fill(0), now0 = new Date(), tdy = iso(now0.getFullYear(), now0.getMonth() + 1, now0.getDate());
      deals.filter(okF).forEach(function (d) {
        if (!d.inicio) { nd++; return; }
        for (var m = 0; m < 12; m++) {
          if (iso(Y, m + 1, 1) > tdy) break; // meses futuros: sin datos
          var end = iso(Y, m + 1, dim(Y, m + 1));
          if (end > tdy) end = tdy; // mes en curso: se mide hasta hoy
          if (d.inicio <= end && (!d.cierre || d.cierre > end)) openM[m]++;
        }
        if (d.estado === 'Perdido' && d.cierre && +d.cierre.slice(0, 4) === Y) lostM[+d.cierre.slice(5, 7) - 1]++;
      });
      var mx2 = Math.max.apply(null, [1].concat(openM, lostM)), sv = '<svg viewBox="0 0 1000 260" class="bb" role="img" aria-label="' + esc(t.line) + '"><line x1="0" y1="200" x2="1000" y2="200" style="stroke:var(--ln)"></line>';
      MN.forEach(function (m, i4) {
        var x = 22 + i4 * 80, h1 = Math.round(openM[i4] / mx2 * 150), h2 = Math.round(lostM[i4] / mx2 * 150);
        if (openM[i4]) sv += '<rect x="' + x + '" y="' + (200 - h1) + '" width="26" height="' + h1 + '" rx="3" style="fill:var(--ac)"></rect><text x="' + (x + 13) + '" y="' + (192 - h1) + '" text-anchor="middle" font-size="12" style="fill:var(--tx)">' + openM[i4] + '</text>';
        if (lostM[i4]) sv += '<rect x="' + (x + 30) + '" y="' + (200 - h2) + '" width="26" height="' + h2 + '" rx="3" style="fill:var(--bad)"></rect><text x="' + (x + 43) + '" y="' + (192 - h2) + '" text-anchor="middle" font-size="12" style="fill:var(--tx)">' + lostM[i4] + '</text>';
        sv += '<text x="' + (x + 28) + '" y="224" text-anchor="middle" font-size="13" style="fill:var(--mu)">' + m + '</text>';
      });
      var anyV = openM.some(function (v) { return v; }) || lostM.some(function (v) { return v; });
      h += '<div class="card"><div class="lh"><div><h2>' + t.line + ' ' + Y + '</h2><div class="sub">' + t.lineSub + '</div></div>' + yc + '</div><div class="leg2"><span><i style="background:var(--ac)"></i>' + t.open + '</span><span><i style="background:var(--bad)"></i>' + t.lostM + '</span></div>' + (anyV ? sv + '</svg>' : '<div class="empty">' + t.noDates + '</div>') + (nd ? '<div class="pnote">' + t.noDate(nd) + '</div>' : '') + '</div>';
    }

    /* ---------- Facturación ---------- */
    if (o.sub === 'fac') {
      var tf = LF[S.lang], FA = D.FA, edF = D.canEdit;
      h += '<div class="sub" style="margin:-4px 0 14px">' + tf.sub + '</div>';
      if (!FA) { h += '<div class="card"><div class="empty">' + tf.noTab + '</div></div>'; return h; }
      if (o.fmn === null || o.fmn === undefined) o.fmn = asM - 1;
      var Mi = o.fmn, inM = function (x) { return x.fechaEst && x.fechaEst.slice(0, 4) === String(Y) && +x.fechaEst.slice(5, 7) - 1 === Mi; };
      var stOf = function (x) {
        if (x.estado === 'Pagada') return { k: 'paid', l: tf.sPaid };
        if (x.estado === 'Facturada') return x.fEspPago && x.fEspPago < D.asOf ? { k: 'late', l: tf.sLate, why: tf.latePay } : { k: 'inv', l: tf.sInv };
        return x.fechaEst && x.fechaEst < D.asOf ? { k: 'late', l: tf.sLate, why: tf.lateInv } : { k: 'pend', l: tf.sPend };
      };
      var withSt = FA.map(function (x) { return { x: x, st: stOf(x), cop: toCop(x.valor, x.moneda) }; });
      var mRows = withSt.filter(function (r) { return inM(r.x); });
      var sum = function (arr) { return arr.reduce(function (a, r) { return a + r.cop; }, 0); };
      var rFact = mRows.filter(function (r) { return r.x.estado !== 'Pendiente de factura'; }), rPag = mRows.filter(function (r) { return r.x.estado === 'Pagada'; });
      var rLate = withSt.filter(function (r) { return r.st.k === 'late'; });
      var mLbl = ML_[Mi] + ' ' + (es ? 'de ' : '') + Y;
      h += '<div class="kpis">' + kpi(tf.qEsp, money(sum(mRows)), tf.nEsp + ' · ' + mLbl + ' · ' + tf.nInv(mRows.length), tf.tEsp, 'l') +
        kpi(tf.qFact, money(sum(rFact)), tf.nFact + ' · ' + tf.nInv(rFact.length), tf.tFact, 'l') +
        kpi(tf.qPag, money(sum(rPag)), tf.nPag + ' · ' + tf.nInv(rPag.length), tf.tPag, 'r') +
        kpi(tf.qRet, money(sum(rLate)), tf.nRet + ' · ' + tf.nInv(rLate.length), tf.tRet, 'r', rLate.length ? 'rd' : false) + '</div>';
      // Filtros: año, mes, estado y búsqueda
      var yearsF = '<div class="chips">' + yl.map(function (y) { return chip(y, y === Y, 'year', y); }).join('') + '</div>';
      var monthsF = '<div class="chips">' + MN.map(function (m, i) { return chip(m, i === Mi, 'fmn', i); }).join('') + '</div>';
      h += '<div class="fgrp"><div class="per ip">' + yearsF + monthsF + '</div>';
      var stOpts = [['all', tf.fAll], ['Pendiente de factura', tf.sPend], ['Facturada', tf.sInv], ['Pagada', tf.sPaid], ['late', tf.fLateAll]];
      h += '<div class="fl"><label class="sl"><span>' + tf.fState + '</span><select data-ig="fs">' + stOpts.map(function (x) { return '<option value="' + x[0] + '"' + (o.fs === x[0] ? ' selected' : '') + '>' + esc(x[1]) + '</option>'; }).join('') + '</select></label>' +
        '<label class="sl"><span>' + tf.search + '</span><input type="search" data-ig="fq" value="' + esc(o.fq || '') + '" placeholder="' + esc(tf.search) + '"></label></div>';
      var tbarF = '';
      if (D.editOn) tbarF = '<div class="tbar">' + (o.flash ? '<span class="ok">' + esc(o.flash) + '</span>' : '') + (edF ? '<button class="btn pr" data-a="ig" data-k="modal" data-v="fnew">' + tf.newB + '</button><button class="btn" data-a="editoff">' + (es ? 'Salir de edición' : 'Exit editing') + '</button>' : '<button class="btn" data-a="ig" data-k="modal" data-v="login">' + (es ? 'Editar' : 'Edit') + '</button>') + '</div>';
      h += tbarF;
      var q = String(o.fq || '').trim().toLowerCase();
      var list = withSt.filter(function (r) {
        if (o.fs === 'late') { if (r.st.k !== 'late') return false; }
        else { if (!inM(r.x)) return false; if (o.fs !== 'all' && r.x.estado !== o.fs) return false; }
        return !q || r.x.cliente.toLowerCase().indexOf(q) >= 0;
      }).sort(function (a, b) { return (a.x.fechaEst || '').localeCompare(b.x.fechaEst || '') || a.x.cliente.localeCompare(b.x.cliente); });
      if (o.pf * PS >= list.length) o.pf = 0;
      var pgF = list.slice(o.pf * PS, o.pf * PS + PS);
      var rowsF = pgF.map(function (r) {
        var x = r.x;
        return '<tr><td>' + esc(x.cliente) + (x.prueba ? ' <span class="bd test">' + tf.test + '</span>' : '') + '</td><td>' + fmtD(x.fechaEst) + '</td><td class="r">' + exact(x.valor, x.moneda) + '</td><td><span class="bd ' + r.st.k + '">' + r.st.l + '</span>' + (r.st.why ? '<div class="mu sm">' + r.st.why + '</div>' : '') + '</td><td>' + fmtD(x.fFactura) + '</td><td>' + fmtD(x.fEspPago) + '</td><td>' + fmtD(x.fPago) + '</td><td>' + esc(x.comentario || '') + '</td>' +
          (edF ? '<td class="act"><button class="mini" data-a="ig" data-k="modal" data-v="fedit:' + x.row + '">' + tf.edit + '</button></td>' : '') + '</tr>';
      }).join('');
      if (list.some(function (r) { return r.x.prueba; })) h += '<div class="pnote">' + tf.testNote + '</div>';
      h += '</div>';
      h += '<div class="card">' + (list.length ? '<div class="tw"><table class="tfac"><thead><tr><th>' + tf.client + '</th><th>' + tf.est + '</th><th class="r">' + tf.val + '</th><th>' + tf.state + '</th><th>' + tf.fInv + '</th><th>' + tf.fDue + '</th><th>' + tf.fPaid + '</th><th>' + tf.comm + '</th>' + (edF ? '<th></th>' : '') + '</tr></thead><tbody>' + rowsF + '<tr class="tot"><td>' + tf.total + ' (' + list.length + ')</td><td></td><td class="r">' + F.big(sum(list)) + '</td><td colspan="' + (5 + (edF ? 1 : 0)) + '"></td></tr></tbody></table></div>' + pager(list.length, o.pf, 'pf') : '<div class="empty">' + tf.none + '</div>') + '</div>';
    }
    return h + modalHtml(c, o, deals, TR);
  };

  function modalHtml(c, o, deals, TR) {
    if (!o.modal) return '';
    var S = c.S, es = S.lang === 'es', esc = c.esc, m = o.modal, D = c.D;
    var deal = (deals || []).filter(function (d) { return d.row === m.row; })[0] || {};
    var f = function (lab, name, type, val, extra) { return '<label class="fd"><span>' + lab + '</span><input name="' + name + '" type="' + type + '" value="' + esc(val == null ? '' : val) + '" ' + (extra || '') + '></label>'; };
    var sl = function (lab, name, opts, val) { return '<label class="fd"><span>' + lab + '</span><select name="' + name + '">' + opts.map(function (x) { return '<option' + (x[0] === val ? ' selected' : '') + ' value="' + esc(x[0]) + '">' + esc(x[1] || x[0]) + '</option>'; }).join('') + '</select></label>'; };
    var regs = {}, coms = {}; ['LATAM', 'Colombia', 'México', 'Perú', 'Chile', 'Cono Sur'].forEach(function (r) { regs[r] = 1; });
    (deals || []).forEach(function (d) { if (d.region) regs[d.region] = 1; if (d.comercial) coms[d.comercial] = 1; });
    var dl = '<datalist id="dl-reg">' + Object.keys(regs).map(function (r) { return '<option value="' + esc(r) + '">'; }).join('') + '</datalist><datalist id="dl-com">' + Object.keys(coms).sort().map(function (r) { return '<option value="' + esc(r) + '">'; }).join('') + '</datalist>';
    var tipoO = [['Nuevo', es ? 'Nuevo' : 'New'], ['Renovación', es ? 'Renovación' : 'Renewal']];
    var paeO = [['', es ? 'Sin definir' : 'Not set'], ['Con PAE', es ? 'Con PAE' : 'With PAE'], ['Sin PAE', es ? 'Sin PAE' : 'Without PAE'], ['No aplica', es ? 'No aplica' : 'N/A']];
    var btns = '<div class="mb"><span class="err" role="alert"></span><button type="button" class="btn" data-a="ig" data-k="modal" data-v="">' + (es ? 'Cancelar' : 'Cancel') + '</button><button type="submit" class="btn pr">' + (es ? 'Guardar' : 'Save') + '</button></div>';
    var today = D.asOf, title, body, attrs = '';
    var dealForm = function () {
      return f(es ? 'Cuenta' : 'Account', 'cuenta', 'text', deal.cuenta, 'required maxlength="120"') + sl(es ? 'Tipo' : 'Type', 'tipo', tipoO, deal.tipo || 'Nuevo') +
        f(es ? 'Región o cobertura' : 'Region or coverage', 'region', 'text', deal.region, 'list="dl-reg" maxlength="60"') + f(es ? 'Comercial' : 'Salesperson', 'comercial', 'text', deal.comercial, 'list="dl-com" maxlength="80"') +
        f(es ? 'Valor propuesto (US$)' : 'Proposed value (US$)', 'propuesto', 'number', deal.propuesto || '', 'min="0" step="any" required') + f(es ? 'Meses' : 'Months', 'meses', 'number', deal.meses || 12, 'min="1" step="1"') +
        sl('PAE', 'pae', paeO, deal.pae || '') + f(es ? 'Valor sin PAE (US$, opcional)' : 'Value without PAE (US$, optional)', 'sinPae', 'number', deal.sinPae || '', 'min="0" step="any"') +
        f(es ? 'Inicio de la negociación' : 'Negotiation start', 'inicio', 'date', deal.inicio || '') + '<label class="fd wide"><span>' + (es ? 'Comentarios' : 'Comments') + '</span><textarea name="comentarios" rows="2" maxlength="500">' + esc(deal.comentarios || '') + '</textarea></label>';
    };

    if (m.t === 'fnew' || m.t === 'fedit') {
      var tf2 = LF[S.lang], fx = ((D.FA || []).filter(function (x) { return x.row === m.row; })[0]) || {};
      var Yy = o.year, Mm = o.fmn === null || o.fmn === undefined ? 0 : o.fmn, dflt = (Yy === +D.asOf.slice(0, 4) && Mm === +D.asOf.slice(5, 7) - 1) ? D.asOf : iso(Yy, Mm + 1, 1);
      var cl = {}; (D.C || []).forEach(function (x) { cl[x.cliente] = 1; }); (D.FA || []).forEach(function (x) { if (!x.prueba) cl[x.cliente] = 1; });
      var dlc = '<datalist id="dl-cli">' + Object.keys(cl).sort().map(function (r) { return '<option value="' + esc(r) + '">'; }).join('') + '</datalist>';
      var isN = m.t === 'fnew';
      title = isN ? tf2.newB.replace('+ ', '') : (es ? 'Editar factura: ' : 'Edit invoice: ') + esc(fx.cliente || '');
      body = '<p class="mu">' + (es ? 'Si eliges Facturada pon la fecha de factura; si eliges Pagada, también la fecha de pago.' : 'If you choose Invoiced add the invoice date; if you choose Paid, add the payment date too.') + '</p><div class="fg">' +
        f(tf2.client, 'cliente', 'text', fx.cliente, 'required maxlength="120" list="dl-cli"') + f(es ? 'Fecha estimada de factura' : 'Estimated invoice date', 'fechaEst', 'date', isN ? dflt : fx.fechaEst, 'required') +
        f(tf2.val, 'valor', 'number', fx.valor || '', 'min="0" step="any" required') + sl(es ? 'Moneda' : 'Currency', 'moneda', [['COP'], ['USD']], fx.moneda || 'COP') +
        sl(tf2.state, 'estado', [['Pendiente de factura', tf2.sPend], ['Facturada', tf2.sInv], ['Pagada', tf2.sPaid]], fx.estado || 'Pendiente de factura') +
        f(es ? 'Fecha de factura' : 'Invoice date', 'fFactura', 'date', fx.fFactura || '') + f(tf2.fDue, 'fEspPago', 'date', fx.fEspPago || '') + f(es ? 'Fecha de pago' : 'Payment date', 'fPago', 'date', fx.fPago || '') +
        '<label class="fd wide"><span>' + tf2.comm + '</span><textarea name="comentario" rows="2" maxlength="500">' + esc(fx.comentario || '') + '</textarea></label></div>' + dlc;
      attrs = isN ? 'data-form="fnew"' : 'data-form="fedit" data-row="' + m.row + '" data-exp="' + esc(fx.cliente || '') + '"';
    } else
    if (m.t === 'login') {
      title = es ? 'Clave de edición' : 'Editing password';
      body = '<p class="mu">' + (es ? 'Escribe la clave de edición para crear y cambiar cuentas.' : 'Enter the editing password to create and change accounts.') + '</p>' + f(es ? 'Clave' : 'Password', 'password', 'password', '', 'required autocomplete="off"');
      attrs = 'data-form="login"';
    } else if (m.t === 'new') { title = es ? 'Nueva cuenta en negociación' : 'New account in negotiation'; body = '<div class="fg">' + dealForm().replace('name="inicio" type="date" value=""', 'name="inicio" type="date" value="' + today + '"') + '</div>' + dl; attrs = 'data-form="new"'; }
    else if (m.t === 'edit') { title = (es ? 'Editar ' : 'Edit ') + esc(deal.cuenta || ''); body = '<div class="fg">' + dealForm() + '</div>' + dl; attrs = 'data-form="edit" data-row="' + m.row + '" data-exp="' + esc(deal.cuenta || '') + '"'; }
    else if (m.t === 'lost') {
      title = (es ? 'Pasar a perdido: ' : 'Mark as lost: ') + esc(deal.cuenta || '');
      body = '<div class="fg">' + f(es ? 'Fecha de cierre' : 'Close date', 'cierre', 'date', today, 'required') + '<label class="fd wide"><span>' + (es ? '¿Por qué dijeron que no?' : 'Why did they say no?') + '</span><textarea name="comentarios" rows="3" maxlength="500">' + esc(deal.comentarios || '') + '</textarea></label></div>';
      attrs = 'data-form="lost" data-row="' + m.row + '" data-exp="' + esc(deal.cuenta || '') + '"';
    } else if (m.t === 'close') {
      title = (es ? 'Pasar a cerrado: ' : 'Mark as closed: ') + esc(deal.cuenta || '');
      var mens = deal.propuesto && deal.meses ? Math.round(deal.propuesto / deal.meses) : '';
      body = '<p class="mu">' + (es ? 'Con estos datos se crea el contrato en la pestaña Contratos del Sheet.' : 'These details create the contract in the Contratos tab of the Sheet.') + '</p><div class="fg">' +
        f(es ? 'Cliente' : 'Client', 'cliente', 'text', deal.cuenta, 'required maxlength="120"') + sl(es ? 'Tipo' : 'Type', 'tipo', tipoO, deal.tipo || 'Nuevo') +
        f(es ? 'N° de renovación (solo renovaciones)' : 'Renewal no. (renewals only)', 'renovN', 'number', deal.tipo === 'Renovación' ? 1 : '', 'min="1" step="1"') + sl('PAE', 'pae', [['Sin PAE', es ? 'Sin PAE' : 'Without PAE'], ['Con PAE', es ? 'Con PAE' : 'With PAE']], deal.pae === 'Con PAE' ? 'Con PAE' : 'Sin PAE') +
        f(es ? 'Fecha de firma' : 'Signing date', 'firma', 'date', today, 'required') + f(es ? 'Inicio del servicio' : 'Service start', 'inicio', 'date', '', 'required') + f(es ? 'Fin del contrato' : 'Contract end', 'fin', 'date', '', 'required') +
        sl(es ? 'Moneda' : 'Currency', 'moneda', [['USD'], ['COP']], 'USD') + f(es ? 'Valor mensual (en esa moneda)' : 'Monthly value (in that currency)', 'mensual', 'number', mens, 'min="0" step="any" required') + '</div>';
      attrs = 'data-form="close" data-row="' + m.row + '" data-exp="' + esc(deal.cuenta || '') + '"';
    }
    return '<div class="ov" role="dialog" aria-modal="true"><form class="md" ' + attrs + '><h2>' + title + '</h2>' + body + btns + '</form></div>';
  }
})();
