'use strict';

const assert = require('node:assert/strict');
require('../src/config/rules');
require('../src/data/battleQuotes');
require('../src/engine/battleEngine');
const cards = require('../src/data/roster.json');
const { createBattleSession, simulateBattle } = globalThis.PowerScale.ENGINE;
const get = id => {
  const card = cards.find(c => c.id === id);
  assert(card, id);
  return card;
};

// 与 benchmark.js 同口径，种子 1~200 正向，201~400 交换左右。
for (const [a,b] of [
  ['lelouch_vi_britannia','yagami_light'],
  ['nobita_nobi_wangba_t0','haruhi_suzumiya_wangba_t0']
]) {
  const first = get(a), second = get(b);
  let wins = 0, kills = 0, draws = 0;
  for (let seed=1; seed<=400; seed++) {
    const left = seed <= 200;
    const result = simulateBattle(left ? first : second, left ? second : first, {seed});
    if (result.winner === (left ? 'left' : 'right')) wins++;
    if (result.winner === 'draw') draws++;
    if (result.logs.some(l => l.text.startsWith('【规则即死】'+first.name))) kills++;
    assert(result.totalRounds <= 30 && result.winner);
  }
  console.log(first.name, 'vs', second.name, {wins, draws, kills, games:400});
  assert(wins > 0 && wins < 400 && kills > 0);
}

const note = get('yagami_light');
const dummy = {...note, name:'靶', traits:[], stats:{...note.stats,hp:200,spd:0.8,res:95}};
const s = createBattleSession(note,dummy,{seed:1});
assert(s.stepRound('trait_0').frame.logs.some(l => l.text.includes('进度 1/2')));
assert.equal(s.getP1ActionOptions()[2].disabled,false);
assert.equal(s.getP1ActionOptions()[2].staCost,0);
s.stepRound('trait_0');
assert.equal(s.getState().left.sta,note.stats.sta-20+8);
assert.equal(s.getP1ActionOptions()[2].cdLeft,4);

function trials(tier, scale, chargeRounds, extra={}) {
  const skill = {...note.traits[0], powerTier:'T0', effect:{kind:'instant_kill', chargeRounds, haxScale:scale,requireHuman:true}};
  const attacker = {...note,traits:[skill]};
  let count = 0;
  for (let seed=1; seed<=400; seed++) {
    const session = createBattleSession(attacker,{...dummy,tier,...extra},{seed});
    if (session.stepRound('trait_0').winner === 'left') count++;
  }
  return count;
}
const counts = ['T0','T1','T2'].map(t => trials(t,1.35,0));
console.log('即发规则杀 Δ=0/1/2',counts);
assert(counts[0] > trials('T0',1,0));
assert.equal(counts[0],trials('T0',1.35,undefined));
assert(counts[1] > 0 && counts[1] < counts[0] / 5);
assert.equal(counts[2],0);
assert.equal(trials('T0',1,0,{isHuman:false}),0);
const counter = {...get('haruhi_suzumiya_wangba_t0').traits[0],powerTier:'T0'};
assert.equal(trials('T2',2,0,{traits:[counter]}),0);
assert.equal(trials('T0',2,0,{traits:[{...counter,powerTier:'T1'}]}),0);
