import { createLocalRepository } from './repositories/localRepository.js';
import { createSheetsRepository } from './repositories/sheetsRepository.js';

/** Choose a storage adapter without coupling routes to its implementation. */
export function createRepository(env = process.env) {
  const required = ['GOOGLE_SHEET_ID', 'GOOGLE_SERVICE_ACCOUNT_EMAIL', 'GOOGLE_PRIVATE_KEY'];
  const configured = required.every(key => env[key]);
  if (required.some(key => env[key]) && !configured) {
    throw Error('Google Sheets configuration is incomplete.');
  }
  return configured
    ? createSheetsRepository({
      sheetId: env.GOOGLE_SHEET_ID, email: env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
      privateKey: env.GOOGLE_PRIVATE_KEY
    })
    : createLocalRepository();
}
const repository = createRepository();
export const { read, add, update, sheetMode } = repository;
