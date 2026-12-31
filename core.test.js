import test from 'node:test';
import assert from 'node:assert/strict';
import {tracks,makePlan,summarize,reviewInterval,parseDemoState,defaultState,localDay} from './index.js';
test('plans never exceed time budget, unique task IDs, all minutes positive',()=>{
 for (const t of tracks) for (let i=0;i<=240;i++) {
  const p=makePlan(t.id,i);
  assert.equal(p.reduce((n,x)=>n+x.minutes,0),i);
  assert.equal(new Set(p.map(x=>x.id)).size,p.length);
  assert(p.every(x=>x.minutes>0));
 }
});
test('invalid input fails closed',()=>{for (const m of [-1,241,NaN,2.5,'60']) assert.throws(()=>makePlan('dsa',m));assert.throws(()=>makePlan('unknown',60));});
test('zero-day and short day are supported',()=>{assert.deepEqual(makePlan('dsa',0),[]);assert.equal(makePlan('dsa',10)[0].kind,'Review');});
test('summarize ignores unknown and duplicate task ids',()=>{const p=makePlan('dsa',60);assert.deepEqual(summarize(p,[p[0].id,p[0].id,'unknown']),{total:3,done:1,plannedMinutes:60,completedMinutes:15});});
test('review interval resets for forgotten and caps independent recalls',()=>{assert.equal(reviewInterval('forgot',60),1);assert.equal(reviewInterval('partial',1),2);assert.equal(reviewInterval('independent',30),60);assert.throws(()=>reviewInterval('unknown'));assert.throws(()=>reviewInterval('partial',-1));});
test('local demo corrupt and unknown data recovered',()=>{assert.deepEqual(parseDemoState('{bad','2026-12-30'),defaultState('2026-12-30'));assert.deepEqual(parseDemoState('null','2026-12-30'),defaultState('2026-12-30'));});
test('demo state drops impossible IDs, preserves legitimate daily progress, and clears previous day',()=>{const day='2026-12-30';const o={day,trackId:'cp',minutes:90,completed:['cp-learn','cp-learn','dsa-learn'],reflection:'note'};assert.deepEqual(parseDemoState(JSON.stringify(o),day),{...o,completed:['cp-learn']});assert.deepEqual(parseDemoState(JSON.stringify(o),'2026-12-31'),{...o,day:'2026-12-31',completed:[],reflection:''});});
test('local day format',()=>assert.equal(localDay(new Date(2026,11,30,12)), '2026-12-30'));
