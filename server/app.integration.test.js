import test from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from './app.js';
import { seed } from './data.js';

test('API routes work with injected repository and AI implementations', async () => {
  const data = seed();
  const repository = {
    sheetMode:false,
    read: async table => data[table],
    add: async (table, row) => { data[table].push(row); return row; },
    update: async (table, id, patch) => {
      const row = data[table].find(record => record.id === id);
      return row ? Object.assign(row, patch) : null;
    }
  };
  const aiClient = { aiConfigured:false, ai:async()=>null };
  const server = createApp({ repository, aiClient }).listen(0,'127.0.0.1');
  await new Promise(resolve => server.once('listening',resolve));
  const base = 'http://127.0.0.1:' + server.address().port + '/api';
  const post = (path, body, method='POST') => fetch(base+path,{method,headers:{'content-type':'application/json'},body:JSON.stringify(body)});
  try {
    const overview = await (await fetch(base+'/overview')).json();
    assert.ok(overview.insights.length);
    const feedback = await post('/feedback',{team:'Engineering',satisfaction:3,workload:4,growth:2,comment:'Synthetic example'});
    assert.equal(feedback.status,201);
    const grievance = await post('/grievances',{team:'Engineering',description:'Workload overlaps with deadlines.',anonymous:true});
    assert.equal(grievance.status,201);
    const { id } = await grievance.json();
    assert.equal(data.Grievances.at(-1).contact,'');
    const patched = await post('/grievances/'+id,{status:'Resolved',owner:'HR team'},'PATCH');
    assert.equal(patched.status,200);
    const tracked = await (await fetch(base+'/track/'+id)).json();
    assert.equal(tracked.status,'Resolved');
    const bad = await post('/feedback',{team:'Unknown',satisfaction:10});
    assert.equal(bad.status,400);
    const ask = await (await post('/ask',{question:'Annual leave?'})).json();
    assert.match(ask.answer,/18 paid annual leave/);
  } finally {
    await new Promise(resolve=>server.close(resolve));
  }
});
