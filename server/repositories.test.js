import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, unlink, rmdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { generateKeyPairSync } from 'node:crypto';
import { createLocalRepository } from './repositories/localRepository.js';
import { createSheetsRepository } from './repositories/sheetsRepository.js';
import { createRepository } from './store.js';
import { schemas } from './data.js';

test('local adapter serializes concurrent writes, persists updates and isolates returned data', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'hr-anti-resign-test-'));
  const file = pathToFileURL(join(directory, 'demo.json'));
  try {
    const repo = createLocalRepository({ file, seedData: () => ({ Employees: [] }) });
    await Promise.all([repo.add('Employees', { id: 'A', skills: 'React' }), repo.add('Employees', { id: 'B', skills: 'SQL' })]);
    const snapshot = await repo.read('Employees');
    assert.equal(snapshot.length, 2);
    snapshot[0].skills = 'modified outside adapter';
    assert.equal((await repo.read('Employees'))[0].skills, 'React');
    await repo.update('Employees', 'A', { skills: 'React, CSS' });
    assert.equal(await repo.update('Employees', 'missing', {}), null);
    const reloaded = createLocalRepository({ file });
    assert.equal((await reloaded.read('Employees'))[0].skills, 'React, CSS');
  } finally {
    await unlink(file).catch(() => {});
    await unlink(new URL(file.href + '.tmp')).catch(() => {});
    await rmdir(directory);
  }
});

test('storage selection rejects incomplete Google configuration', () => {
  assert.throws(() => createRepository({ GOOGLE_SHEET_ID:'test' }), /incomplete/);
  assert.equal(createRepository({}).sheetMode, false);
});

test('Sheets adapter initializes once and preserves the shared repository contract', async () => {
  const { privateKey } = generateKeyPairSync('rsa', { modulusLength: 2048 });
  const key = privateKey.export({ type: 'pkcs8', format: 'pem' });
  const tables = Object.fromEntries(Object.entries(schemas).map(([name, cols]) => [name,[cols]]));
  let authentication = 0, metadata = 0;
  const fetcher = async (url, options = {}) => {
    const response = value => ({ ok: true, json: async () => value });
    if (url.includes('oauth2.googleapis.com')) { authentication++; return response({ access_token:'fake', expires_in:3600 }); }
    if (url.includes('?fields=')) { metadata++; return response({ sheets: Object.keys(tables).map(title=>({properties:{title}})) }); }
    const match = decodeURIComponent(url).match(/\/values\/'([^']+)'!([^?]+?)(:append)?(?:\?|$)/);
    assert.ok(match, url);
    const [, table, cells, append] = match;
    if (options.method === 'POST' && append) {
      tables[table].push(...JSON.parse(options.body).values);
      return response({});
    }
    if (options.method === 'PUT') {
      const row = Number(cells.replace('A','')) - 1;
      tables[table][row] = JSON.parse(options.body).values[0];
      return response({});
    }
    return response({ values: cells === 'A1:Z1' ? tables[table].slice(0,1) : tables[table] });
  };
  const repo = createSheetsRepository({ sheetId:'test', email:'synthetic@example.test', privateKey:key, fetcher });
  await Promise.all([repo.read('Employees'), repo.read('Feedback')]);
  assert.equal(authentication, 1);
  assert.equal(metadata, 1);
  const record = { id:'F-1', team:'Engineering', satisfaction:3 };
  await repo.add('Feedback', record);
  assert.equal((await repo.read('Feedback'))[0].id, 'F-1');
  await repo.update('Feedback', 'F-1', { satisfaction:4 });
  assert.equal((await repo.read('Feedback'))[0].satisfaction, 4);
});

