import 'dotenv/config';
import {seed} from './data.js';
import {read,add,sheetMode} from './store.js';
if(!sheetMode)throw Error('Configure Google Sheets first.');
const demo=seed();
for(const [table,rows] of Object.entries(demo)){
 if((await read(table)).length){console.log('Skipping nonempty '+table);continue;}
 for(const row of rows)await add(table,row);
 console.log('Seeded fictional '+table);
}
