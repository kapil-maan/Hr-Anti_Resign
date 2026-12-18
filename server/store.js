import { readFile,writeFile,rename } from 'node:fs/promises';
import { createSign } from 'node:crypto';
import { schemas,seed } from './data.js';
const file=new URL('./demo-data.json',import.meta.url);
const env=process.env;
const required=['GOOGLE_SHEET_ID','GOOGLE_SERVICE_ACCOUNT_EMAIL','GOOGLE_PRIVATE_KEY'];
export const sheetMode=required.every(k=>env[k]);
if(required.some(k=>env[k])&&!sheetMode)throw Error('Google Sheets configuration is incomplete.');
let cacheToken,expiry=0;
const encode=x=>Buffer.from(JSON.stringify(x)).toString('base64url');
async function token(){
 if(cacheToken&&Date.now()<expiry)return cacheToken;
 const t=Math.floor(Date.now()/1000);const header=encode({alg:'RS256',typ:'JWT'}),payload=encode({iss:env.GOOGLE_SERVICE_ACCOUNT_EMAIL,scope:'https://www.googleapis.com/auth/spreadsheets',aud:'https://oauth2.googleapis.com/token',iat:t,exp:t+3600});
 const content=header+'.'+payload;const signature=createSign('RSA-SHA256').update(content).sign(env.GOOGLE_PRIVATE_KEY.replace(/\\n/g,'\n'),'base64url');
 const r=await fetch('https://oauth2.googleapis.com/token',{method:'POST',body:new URLSearchParams({grant_type:'urn:ietf:params:oauth:grant-type:jwt-bearer',assertion:content+'.'+signature})});
 if(!r.ok)throw Error('Google authentication failed. Verify the service account.');
 const result=await r.json();cacheToken=result.access_token;expiry=Date.now()+((result.expires_in||3600)-60)*1000;return cacheToken;
}
async function google(path='',method='GET',body){
 const r=await fetch('https://sheets.googleapis.com/v4/spreadsheets/'+encodeURIComponent(env.GOOGLE_SHEET_ID)+path,{method,headers:{Authorization:'Bearer '+await token(),'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined});
 if(!r.ok)throw Error('Google Sheets request failed ('+r.status+'). Check sheet access and configuration.');
 return r.json();
}
const range=(name,cell='A:Z')=>encodeURIComponent("'"+name+"'!"+cell);
let initialized=false, initialization;
async function initialize(){
 if(initialized)return;
 const meta=await google('?fields=sheets.properties.title');
 const titles=new Set(meta.sheets?.map(s=>s.properties.title));
 const missing=Object.keys(schemas).filter(n=>!titles.has(n));
 if(missing.length)await google(':batchUpdate','POST',{requests:missing.map(title=>({addSheet:{properties:{title}}}))});
 for(const [name,header] of Object.entries(schemas)){
  const existing=await google('/values/'+range(name,'A1:Z1'));
  if(!existing.values?.length)await google('/values/'+range(name,'A1')+'?valueInputOption=RAW','PUT',{values:[header]});
  else if(JSON.stringify(existing.values[0])!==JSON.stringify(header))throw Error('Unexpected header in '+name+'. Use a fresh demo spreadsheet.');
 }
 initialized=true;
}
function init(){if(initialized)return Promise.resolve();if(!initialization)initialization=initialize().catch(e=>{initialization=undefined;throw e;});return initialization;}
let data;
async function load(){
 if(data)return data;
 try{data=JSON.parse((await readFile(file,'utf8')).replace(/^\uFEFF/,''));}catch(e){if(e.code!=='ENOENT')throw e;data=seed();}
 return data;
}
async function persist(next){
 const temp=new URL('./demo-data.tmp',import.meta.url);
 await writeFile(temp,JSON.stringify(next,null,2));await rename(temp,file);data=next;
}
let queue=Promise.resolve();
const serial=fn=>{const next=queue.then(fn);queue=next.catch(()=>{});return next;};
export async function read(table){
 if(!sheetMode)return structuredClone((await load())[table]);
 await init();
 const values=await google('/values/'+range(table));
 return (values.values||[]).slice(1).filter(r=>r[0]).map(r=>Object.fromEntries(schemas[table].map((k,i)=>[k,r[i]??''])));
}
export async function add(table,obj){
 return serial(async()=>{
 if(!sheetMode){const d=structuredClone(await load());d[table].push(obj);await persist(d);return obj;}
 await init();await google('/values/'+range(table)+':append?valueInputOption=RAW&insertDataOption=INSERT_ROWS','POST',{values:[schemas[table].map(k=>obj[k]??'')]});return obj;
 });
}
export async function update(table,id,patch){
 return serial(async()=>{
 if(!sheetMode){const d=structuredClone(await load());const i=d[table].findIndex(x=>x.id===id);if(i<0)return null;d[table][i]={...d[table][i],...patch};await persist(d);return d[table][i];}
 await init();
 const result=await google('/values/'+range(table));const rows=result.values||[];const i=rows.findIndex((r,i)=>i>0&&r[0]===id);if(i<0)return null;
 const obj={...Object.fromEntries(schemas[table].map((k,j)=>[k,rows[i][j]??''])),...patch};
 await google('/values/'+range(table,'A'+(i+1))+'?valueInputOption=RAW','PUT',{values:[schemas[table].map(k=>obj[k]??'')]});return obj;
 });
}

