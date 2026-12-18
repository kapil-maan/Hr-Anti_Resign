import 'dotenv/config';
import { createApp } from './app.js';
import { sheetMode } from './store.js';
const port = Number(process.env.PORT) || 3001;
createApp().listen(port, '127.0.0.1', () => console.log('HR Anti-Resign API http://127.0.0.1:' + port + ' | ' + (sheetMode ? 'Google Sheets' : 'Synthetic local demo')));
