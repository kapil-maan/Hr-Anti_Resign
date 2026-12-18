import test from 'node:test';
import assert from 'node:assert/strict';
import {seed} from './data.js';
import {insights,id} from './domain.js';
test('comment themes are aggregated without raw comment text',()=>{const f=seed().Feedback;const team=insights(f)[0];assert.ok(team.themes.some(t=>t.theme==='Workload'));assert.ok(!JSON.stringify(team).includes(f[0].comment));});
test('reference IDs provide 80 bits of random suffix',()=>assert.match(id('GR'),/^GR-[0-9A-F]{20}$/));
