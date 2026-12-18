import { readFile, writeFile, rename, unlink } from 'node:fs/promises';
import { seed } from '../data.js';
import { createWriteQueue } from './writeQueue.js';

/** Persistent synthetic-data adapter implementing read, add and update. */
export function createLocalRepository({
  file = new URL('../demo-data.json', import.meta.url),
  seedData = seed
} = {}) {
  let data;
  let loading;
  const serial = createWriteQueue();
  const temp = new URL(file.href + '.tmp');

  function load() {
    if (data) return Promise.resolve(data);
    if (!loading) {
      loading = (async () => {
        try {
          data = JSON.parse((await readFile(file, 'utf8')).replace(/^\uFEFF/, ''));
        } catch (error) {
          if (error.code !== 'ENOENT') throw error;
          data = seedData();
        }
        return data;
      })().catch(error => { loading = undefined; throw error; });
    }
    return loading;
  }

  async function persist(next) {
    await writeFile(temp, JSON.stringify(next, null, 2));
    try {
      await rename(temp, file);
    } catch (error) {
      // Some restricted Windows environments disallow atomic replacement.
      // Writes remain serialized; direct replacement is a demo-only fallback.
      if (!['EPERM', 'EACCES'].includes(error.code)) throw error;
      await writeFile(file, JSON.stringify(next, null, 2));
      await unlink(temp).catch(() => {});
    }
    data = next;
  }

  return {
    sheetMode: false,
    async read(table) {
      return structuredClone((await load())[table]);
    },
    add(table, record) {
      return serial(async () => {
        const next = structuredClone(await load());
        next[table].push(record);
        await persist(next);
        return structuredClone(record);
      });
    },
    update(table, id, patch) {
      return serial(async () => {
        const next = structuredClone(await load());
        const index = next[table].findIndex(record => record.id === id);
        if (index < 0) return null;
        next[table][index] = { ...next[table][index], ...patch };
        await persist(next);
        return structuredClone(next[table][index]);
      });
    }
  };
}

