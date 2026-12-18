import { createSign } from 'node:crypto';
import { schemas } from '../data.js';
import { createWriteQueue } from './writeQueue.js';

const encode = value => Buffer.from(JSON.stringify(value)).toString('base64url');
const range = (name, cell = 'A:Z') => encodeURIComponent("'" + name + "'!" + cell);

/** Google Sheets adapter; credentials and transport stay behind this interface. */
export function createSheetsRepository({ sheetId, email, privateKey, fetcher = fetch }) {
  let cacheToken, expiry = 0, tokenRequest, initialization;
  const serial = createWriteQueue();

  async function requestToken() {
    const t = Math.floor(Date.now() / 1000);
    const content = encode({ alg: 'RS256', typ: 'JWT' }) + '.' + encode({
      iss: email, scope: 'https://www.googleapis.com/auth/spreadsheets',
      aud: 'https://oauth2.googleapis.com/token', iat: t, exp: t + 3600
    });
    const signature = createSign('RSA-SHA256').update(content)
      .sign(privateKey.replace(/\\n/g, '\n'), 'base64url');
    const response = await fetcher('https://oauth2.googleapis.com/token', {
      method: 'POST',
      body: new URLSearchParams({
        grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
        assertion: content + '.' + signature
      })
    });
    if (!response.ok) throw Error('Google authentication failed. Verify the service account.');
    const result = await response.json();
    cacheToken = result.access_token;
    expiry = Date.now() + ((result.expires_in || 3600) - 60) * 1000;
    return cacheToken;
  }

  function token() {
    if (cacheToken && Date.now() < expiry) return Promise.resolve(cacheToken);
    if (!tokenRequest) tokenRequest = requestToken().finally(() => { tokenRequest = undefined; });
    return tokenRequest;
  }

  async function google(path = '', method = 'GET', body) {
    const response = await fetcher('https://sheets.googleapis.com/v4/spreadsheets/' + encodeURIComponent(sheetId) + path, {
      method, headers: { Authorization: 'Bearer ' + await token(), 'Content-Type': 'application/json' },
      body: body ? JSON.stringify(body) : undefined
    });
    if (!response.ok) throw Error('Google Sheets request failed (' + response.status + '). Check sheet access and configuration.');
    return response.json();
  }

  async function initialize() {
    const meta = await google('?fields=sheets.properties.title');
    const titles = new Set(meta.sheets?.map(sheet => sheet.properties.title));
    const missing = Object.keys(schemas).filter(name => !titles.has(name));
    if (missing.length) await google(':batchUpdate', 'POST', {
      requests: missing.map(title => ({ addSheet: { properties: { title } } }))
    });
    for (const [name, header] of Object.entries(schemas)) {
      const existing = await google('/values/' + range(name, 'A1:Z1'));
      if (!existing.values?.length) {
        await google('/values/' + range(name, 'A1') + '?valueInputOption=RAW', 'PUT', { values: [header] });
      } else if (JSON.stringify(existing.values[0]) !== JSON.stringify(header)) {
        throw Error('Unexpected header in ' + name + '. Use a fresh demo spreadsheet.');
      }
    }
  }

  function init() {
    if (!initialization) initialization = initialize().catch(error => { initialization = undefined; throw error; });
    return initialization;
  }
  const fromRow = (table, row) => Object.fromEntries(schemas[table].map((key, index) => [key, row[index] ?? '']));
  const toRow = (table, record) => schemas[table].map(key => record[key] ?? '');

  return {
    sheetMode: true,
    async read(table) {
      await init();
      const result = await google('/values/' + range(table));
      return (result.values || []).slice(1).filter(row => row[0]).map(row => fromRow(table, row));
    },
    add(table, record) {
      return serial(async () => {
        await init();
        await google('/values/' + range(table) + ':append?valueInputOption=RAW&insertDataOption=INSERT_ROWS', 'POST', { values: [toRow(table, record)] });
        return record;
      });
    },
    update(table, id, patch) {
      return serial(async () => {
        await init();
        const result = await google('/values/' + range(table));
        const rows = result.values || [];
        const index = rows.findIndex((row, i) => i > 0 && row[0] === id);
        if (index < 0) return null;
        const record = { ...fromRow(table, rows[index]), ...patch };
        await google('/values/' + range(table, 'A' + (index + 1)) + '?valueInputOption=RAW', 'PUT', { values: [toRow(table, record)] });
        return record;
      });
    }
  };
}
