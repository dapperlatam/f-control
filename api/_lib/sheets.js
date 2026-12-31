const { GoogleAuth } = require('google-auth-library');

let auth;
async function token() {
  if (!auth) {
    auth = new GoogleAuth({
      credentials: {
        client_email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
        private_key: (process.env.GOOGLE_PRIVATE_KEY || '').replace(/\\n/g, '\n'),
      },
      scopes: ['https://www.googleapis.com/auth/spreadsheets.readonly'],
    });
  }
  const client = await auth.getClient();
  const t = await client.getAccessToken();
  return t.token || t;
}

// Devuelve { 'Hoja!A1:B2': [[...], ...] } con los valores tal como se ven en la hoja.
async function batchGet(spreadsheetId, ranges) {
  const url =
    `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values:batchGet?` +
    ranges.map((r) => 'ranges=' + encodeURIComponent(r)).join('&') +
    '&valueRenderOption=FORMATTED_VALUE';
  const r = await fetch(url, { headers: { Authorization: 'Bearer ' + (await token()) } });
  if (!r.ok) {
    const txt = await r.text();
    const e = new Error('Sheets API ' + r.status + ': ' + txt.slice(0, 300));
    e.status = r.status;
    throw e;
  }
  const j = await r.json();
  const out = {};
  (j.valueRanges || []).forEach((v, i) => { out[ranges[i]] = v.values || []; });
  return out;
}

// ---- Escritura (cuenta de servicio como Editor del archivo Ingresos_Dapper) ----
let wauth;
async function wtoken() {
  if (!wauth) {
    wauth = new GoogleAuth({
      credentials: {
        client_email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
        private_key: (process.env.GOOGLE_PRIVATE_KEY || '').replace(/\\n/g, '\n'),
      },
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    });
  }
  const client = await wauth.getClient();
  const t = await client.getAccessToken();
  return t.token || t;
}
async function call(url, opts) {
  const r = await fetch(url, Object.assign({ headers: { Authorization: 'Bearer ' + (await wtoken()), 'Content-Type': 'application/json' } }, opts));
  if (!r.ok) { const e = new Error('Sheets API ' + r.status + ': ' + (await r.text()).slice(0, 300)); e.status = r.status; throw e; }
  return r.json();
}
const base = (id) => `https://sheets.googleapis.com/v4/spreadsheets/${id}`;
async function valuesGet(id, range) {
  const j = await call(`${base(id)}/values/${encodeURIComponent(range)}?valueRenderOption=FORMATTED_VALUE`);
  return j.values || [];
}
async function valuesUpdate(id, range, values) {
  return call(`${base(id)}/values/${encodeURIComponent(range)}?valueInputOption=USER_ENTERED`, { method: 'PUT', body: JSON.stringify({ values }) });
}
async function batchUpdate(id, requests) {
  return call(`${base(id)}:batchUpdate`, { method: 'POST', body: JSON.stringify({ requests }) });
}
module.exports = { batchGet, valuesGet, valuesUpdate, batchUpdate };
