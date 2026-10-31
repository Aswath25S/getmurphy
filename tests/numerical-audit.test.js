import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {BASE, C, GM, FIT, DIM, ORDER, SCREEN_DETAIL} from '../js/data.js';
import {computeAll, computeCountry} from '../js/model.js';
import {runStage1, priceIndex, runScreen} from '../js/screen.js';
import {financialLedger, displayedWeights} from '../js/ledger.js';
import {MARKET, TRIGGERS} from '../js/content.js';
const AUDIT = JSON.parse(readFileSync(new URL('../audit/recalculated.json', import.meta.url), 'utf8'));
const near = (a,b) => assert.ok(Math.abs(a - Number(b)) < 1e-9, `${a} != ${b}`);

test('all stage-1 calculations agree with the independent Decimal implementation', () => {
  const actual = runStage1().ranked;
  assert.deepEqual(actual.map(r => r.code), AUDIT.screen.stage1.map(r => r.code));
  actual.forEach((r,i) => {for (const key of ['debt','price','ability','attractiveness','score']) near(r[key], AUDIT.screen.stage1[i][key]);});
});
test('all stage-2 price indices use the exact same unrounded GDP rule', () => {
  SCREEN_DETAIL.filter(r => r.stage2).forEach(r => {
    assert.equal(r.stage2.price, priceIndex(r));
    if (C[r.code]) assert.equal(C[r.code].price, priceIndex(r));
  });
});
test('year-3 and cumulative break-even each produce zero at their own horizon', () => {
  const m = computeAll(BASE);
  ORDER.forEach(code => {
    near(computeCountry(C[code], {...BASE,share:m[code].be}).con[2], 0);
    near(computeCountry(C[code], {...BASE,share:m[code].be3}).cum, 0);
  });
});
test('displayed P&L reconciles in integer $000 units across every financial slider combination', () => {
  for (let fee=1;fee<=6;fee+=0.5) for(let K=1;K<=3;K+=0.25) for(let share=1;share<=10;share+=0.5) {
    const m=computeAll({fee,K,share});
    ORDER.forEach(code => {
      const ledger=financialLedger(m[code],C[code].cost);
      for (let y=0;y<3;y++) {
        assert.equal(ledger.gross[y], Math.floor((ledger.revenue[y]*Math.round(GM*10000)+5000)/10000));
        assert.equal(ledger.contribution[y], ledger.gross[y]-ledger.cost[y]);
      }
      for (const key of ['revenue','gross','cost','contribution']) assert.equal(ledger.totals[key],ledger[key].reduce((a,b)=>a+b,0));
      assert.equal(ledger.totals.contribution,ledger.totals.gross-ledger.totals.cost);
      assert.ok(Math.abs(ledger.totals.contribution/1000-m[code].cum)<0.003);
    });
  }
});
test('display weights sum to exactly 100.0% in percentage tenths', () => {
  for(const weights of [[50,50,15,10,5],[5,10,15,20,25],[5,5,5,5,5],[0,0,50,0,0]]) {
    const result=displayedWeights(weights);
    assert.equal(result.reduce((sum,v)=>sum+Math.round(v*10),0),1000);
    result.forEach((v,i)=>assert.ok(Math.abs(v-weights[i]/weights.reduce((a,b)=>a+b,0)*100)<0.1));
  }
  assert.deepEqual(displayedWeights([0,0,0,0,0]),[0,0,0,0,0]);
});
test('fit rescaling agrees with the scorecard fit row', () => {
  assert.deepEqual(ORDER.map((_,j)=>Math.max(1,Math.round(FIT.reduce((a,r)=>a+r[1][j],0)/FIT.length*5/4))),DIM.find(r=>r[0]==='fit')[3]);
});
test('matched source periods and key input corrections remain visible', () => {
  const r=Object.fromEntries(SCREEN_DETAIL.map(r=>[r.code,r]));
  assert.equal(r.IE.hhDebtPctGDP,27.43); assert.equal(r.IE.hhDebtDate,'2023');
  assert.equal(r.CZ.hhDebtDate,'2022'); assert.equal(r.EG.hhDebtDate,'Q3 2019 (IIF)');
  assert.equal(r.CO.stage2.signal,0.05); assert.match(r.CO.stage2.signalLabel,/Mar 2026/);
  assert.equal(r.AT.stage2.bookLocalBn,18.824); assert.match(r.AT.stage2.bookLabel,/Sep 2026/);
  assert.equal(MARKET.CO.signal[0],'5.0%'); assert.match(MARKET.CO.growth[1],/Mar 2026/);
  assert.equal(MARKET.AT.growth[0],'+5.63%');
  for (const code of ['SA','GR','IN','IE']) assert.ok(r[code].stage2.proxy,code);
});
test('Austria loss and Ireland standalone entry are separate counterfactuals', () => {
  assert.ok(runScreen({signalOverrides:{AT:0.01}}).shortlist.includes('IE'));
  assert.ok(TRIGGERS.find(([codes])=>codes.includes('AT'))[1].includes('Separately'));
});
test('all 161,051 scorecard slider combinations reconcile normalized display weights', () => {
  for(let a=0;a<=50;a+=5) for(let b=0;b<=50;b+=5) for(let c=0;c<=50;c+=5) for(let d=0;d<=50;d+=5) for(let e=0;e<=50;e+=5) {
    const weights=[a,b,c,d,e], sum=weights.reduce((x,y)=>x+y,0);
    const display=displayedWeights(weights);
    assert.equal(display.reduce((total,v)=>total+Math.round(v*10),0),sum ? 1000 : 0);
  }
});
test('country inputs match the captured source-review table for all 24 records', () => {
  const checked=JSON.parse(readFileSync(new URL('../audit/country-source-inputs.json',import.meta.url),'utf8'));
  assert.equal(checked.records.length,24);
  SCREEN_DETAIL.forEach(r=>{
    const snapshot=checked.records.find(s=>s.code===r.code);
    for(const key of ['hhDebtPctGDP','hhDebtDate','gdpUSDm','gdpPerCapitaUSD']) assert.equal(r[key],snapshot[key],r.code+'.'+key);
  });
});
