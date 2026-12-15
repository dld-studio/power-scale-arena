#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const RULES_PATH = path.join(ROOT, 'src', 'config', 'rules.js');
const QUOTES_PATH = path.join(ROOT, 'src', 'data', 'battleQuotes.js');
const ENGINE_PATH = path.join(ROOT, 'src', 'engine', 'battleEngine.js');
const ROSTER_JSON_PATH = path.join(ROOT, 'src', 'data', 'roster.json');

function parseArgs(argv) {
  const opts = { mode: 'quick', card: '', out: '' };
  for (const arg of argv) {
    if (arg.startsWith('--mode=')) opts.mode = arg.slice(7);
    else if (arg.startsWith('--card=')) opts.card = arg.slice(7);
    else if (arg.startsWith('--out=')) opts.out = arg.slice(6);
  }
  return opts;
}

function loadRuntime() {
  const sandbox = { console };
  sandbox.window = sandbox;
  sandbox.global = sandbox;
  sandbox.globalThis = sandbox;
  vm.createContext(sandbox);

  for (const file of [RULES_PATH, QUOTES_PATH, ENGINE_PATH]) {
    const code = fs.readFileSync(file, 'utf8');
    vm.runInContext(code, sandbox, { filename: file });
  }

  const roster = JSON.parse(fs.readFileSync(ROSTER_JSON_PATH, 'utf8'));
  return {
    RULES: sandbox.PowerScale.RULES,
    ENGINE: sandbox.PowerScale.ENGINE,
    roster
  };
}

function fmtPct(ratio) {
  return `${(ratio * 100).toFixed(1)}%`;
}

function pad(val, len) {
  return String(val);
}

function makeTable(headers, rows) {
  const lines = [];
  lines.push(`| ${headers.join(' | ')} |`);
  lines.push(`| ${headers.map(() => '---').join(' | ')} |`);
  for (const row of rows) {
    lines.push(`| ${row.map((c) => pad(c)).join(' | ')} |`);
  }
  return lines.join('\n');
}

function createPairRunner(ENGINE) {
  const cache = new Map();

  function runPair(cardA, cardB, seeds) {
    const key = `${cardA.id}__VS__${cardB.id}__${seeds}`;
    if (cache.has(key)) return cache.get(key);

    const revKey = `${cardB.id}__VS__${cardA.id}__${seeds}`;
    if (cache.has(revKey)) {
      const r = cache.get(revKey);
      const flipped = {
        seeds: r.seeds,
        winsA: r.winsB,
        winsB: r.winsA,
        draws: r.draws,
        winRateA: r.winRateB,
        winRateB: r.winRateA,
        avgRounds: r.avgRounds,
        oneShotRate: r.oneShotRate
      };
      cache.set(key, flipped);
      return flipped;
    }

    let winsA = 0;
    let winsB = 0;
    let draws = 0;
    let totalRounds = 0;
    let oneShots = 0;

    const half = Math.floor(seeds / 2);
    for (let i = 0; i < seeds; i++) {
      const aIsLeft = i < half;
      const res = aIsLeft
        ? ENGINE.simulateBattle(cardA, cardB, { seed: i + 1 })
        : ENGINE.simulateBattle(cardB, cardA, { seed: i + 1 });

      totalRounds += res.totalRounds;
      if (res.logs.some((l) => l.type === 'oneshot')) {
        oneShots += 1;
      }
      if (res.winner === 'draw') {
        draws += 1;
      } else if ((aIsLeft && res.winner === 'left') || (!aIsLeft && res.winner === 'right')) {
        winsA += 1;
      } else {
        winsB += 1;
      }
    }

    const result = {
      seeds,
      winsA,
      winsB,
      draws,
      winRateA: (winsA + draws * 0.5) / seeds,
      winRateB: (winsB + draws * 0.5) / seeds,
      avgRounds: totalRounds / seeds,
      oneShotRate: oneShots / seeds
    };
    cache.set(key, result);
    return result;
  }

  return runPair;
}

function computeGroupRankings(cards, runPair, seeds) {
  const stats = new Map();
  for (const c of cards) {
    stats.set(c.id, { card: c, winRates: [], rounds: [], oneShots: 0, totalPairs: 0, extremePairs: 0 });
  }

  for (let i = 0; i < cards.length; i++) {
    for (let j = i + 1; j < cards.length; j++) {
      const a = cards[i];
      const b = cards[j];
      const r = runPair(a, b, seeds);
      const sa = stats.get(a.id);
      const sb = stats.get(b.id);
      sa.winRates.push(r.winRateA);
      sb.winRates.push(r.winRateB);
      sa.rounds.push(r.avgRounds);
      sb.rounds.push(r.avgRounds);
      sa.oneShots += r.oneShotRate;
      sb.oneShots += r.oneShotRate;
      sa.totalPairs += 1;
      sb.totalPairs += 1;
      if (Math.max(r.winRateA, r.winRateB) >= 0.95) {
        sa.extremePairs += 1;
        sb.extremePairs += 1;
      }
    }
  }

  const list = Array.from(stats.values()).map((s) => {
    const n = Math.max(1, s.winRates.length);
    return {
      card: s.card,
      avgWinRate: s.winRates.reduce((a, b) => a + b, 0) / n,
      avgRounds: s.rounds.reduce((a, b) => a + b, 0) / n,
      oneShotRate: s.oneShots / n
    };
  });
  list.sort((x, y) => y.avgWinRate - x.avgWinRate);
  return list;
}

function sampleRepresentativeCards(cards, maxCount, costMap) {
  if (cards.length <= maxCount) return cards.slice();
  const sorted = cards.slice().sort((a, b) => {
    const diff = (costMap.get(a.id) || 0) - (costMap.get(b.id) || 0);
    return diff !== 0 ? diff : a.id.localeCompare(b.id);
  });
  const picked = [];
  const step = (sorted.length - 1) / (maxCount - 1);
  for (let i = 0; i < maxCount; i++) {
    picked.push(sorted[Math.round(i * step)]);
  }
  return picked;
}

function runFullOrQuick(mode, roster, RULES, ENGINE) {
  const isQuick = mode === 'quick';
  const seeds = mode === 'full' ? 1000 : 100;
  const runPair = createPairRunner(ENGINE);
  const byId = (id) => roster.find((c) => c.id === id);
  const costMap = new Map(roster.map((c) => [c.id, RULES.calculateCost(c).total]));
  const out = [];

  out.push(
    `# 《量级论大乱斗》平衡跑分报告（${isQuick ? 'Quick 抽样' : 'Full 全量'}模式，每组 ${seeds} 种子，卡池 ${roster.length} 人）`
  );
  out.push('');

  // ==================== 模块 A：同级内战 ====================
  out.push(
    `## 模块 A：各量级（T0~T4）同级内战汇总${isQuick ? '（每级按 Cost 区间抽取最多 10 名代表）' : ''}`
  );
  const rowsA = [];
  for (const tierId of RULES.V1_TIER_IDS) {
    const fullGroup = roster.filter((c) => c.tier === tierId);
    const group = isQuick ? sampleRepresentativeCards(fullGroup, 10, costMap) : fullGroup;
    if (group.length < 2) {
      rowsA.push([tierId, fullGroup.length, '-', '-', '-', '-', '-']);
      continue;
    }
    let pairCount = 0;
    let sumRounds = 0;
    let sumOneShot = 0;
    let extremeCount = 0;
    for (let i = 0; i < group.length; i++) {
      for (let j = i + 1; j < group.length; j++) {
        const r = runPair(group[i], group[j], seeds);
        pairCount += 1;
        sumRounds += r.avgRounds;
        sumOneShot += r.oneShotRate;
        if (Math.max(r.winRateA, r.winRateB) >= 0.95) extremeCount += 1;
      }
    }
    const ranked = computeGroupRankings(group, runPair, seeds);
    const top = ranked[0];
    const bot = ranked[ranked.length - 1];
    rowsA.push([
      tierId,
      isQuick ? `${group.length}/${fullGroup.length}` : fullGroup.length,
      (sumRounds / pairCount).toFixed(2),
      fmtPct(sumOneShot / pairCount),
      `${extremeCount}/${pairCount} (${fmtPct(extremeCount / pairCount)})`,
      `${top.card.name} (${fmtPct(top.avgWinRate)})`,
      `${bot.card.name} (${fmtPct(bot.avgWinRate)})`
    ]);
  }
  out.push(makeTable(['量级', '抽样/总人数', '平均回合', '秒杀率', '极端死局(≥95%)', '领跑者', '垫底者'], rowsA));
  out.push('');

  // ==================== 模块 B：跨大级压制 ====================
  out.push('## 模块 B：跨大级压制验收');
  const crossPairs = [
    ['T4', 'T2'],
    ['T3', 'T1'],
    ['T2', 'T0']
  ];
  const rowsB = [];
  for (const [hiTier, loTier] of crossPairs) {
    const hiAll = roster.filter((c) => c.tier === hiTier);
    const loAll = roster.filter((c) => c.tier === loTier);
    const hiGroup = isQuick ? sampleRepresentativeCards(hiAll, 4, costMap) : hiAll;
    const loGroup = isQuick ? sampleRepresentativeCards(loAll, 4, costMap) : loAll;
    let pairs = 0;
    let sumWin = 0;
    let sumOneShot = 0;
    let sumRounds = 0;
    for (const hi of hiGroup) {
      for (const lo of loGroup) {
        const r = runPair(hi, lo, seeds);
        pairs += 1;
        sumWin += r.winRateA;
        sumOneShot += r.oneShotRate;
        sumRounds += r.avgRounds;
      }
    }
    rowsB.push([
      `${hiTier} vs ${loTier}`,
      pairs,
      fmtPct(sumWin / pairs),
      fmtPct(sumOneShot / pairs),
      (sumRounds / pairs).toFixed(2)
    ]);
  }
  out.push(makeTable(['跨级组别', '对阵组合数', '高阶胜率', '秒杀率', '平均回合'], rowsB));
  out.push('');

  // ==================== 模块 C：重点焦点对局 ====================
  out.push('## 模块 C：重点焦点对局表');
  const rowsC = [];
  const focusPairs = [
    ['gojo_satoru', 'ryomen_sukuna'],
    ['kamijou_touma', 'misaka_mikoto'],
    ['kamijou_touma', 'gojo_satoru'],
    ['killua_zoldyck', 'hanma_yujiro']
  ];
  for (const [idA, idB] of focusPairs) {
    const a = byId(idA);
    const b = byId(idB);
    if (!a || !b) continue;
    const r = runPair(a, b, seeds);
    rowsC.push([
      `${a.name} (${a.tier}) vs ${b.name} (${b.tier})`,
      `${fmtPct(r.winRateA)} / ${fmtPct(r.winRateB)}`,
      r.avgRounds.toFixed(2),
      fmtPct(r.oneShotRate)
    ]);
  }
  const ger = byId('giorno_giovanna_ger');
  const t4All = roster.filter((c) => c.tier === 'T4');
  const t4List = isQuick ? sampleRepresentativeCards(t4All, 10, costMap) : t4All;
  if (ger && t4List.length > 0) {
    let sumWin = 0;
    let sumRounds = 0;
    let sumOneShot = 0;
    for (const t4 of t4List) {
      const r = runPair(ger, t4, seeds);
      sumWin += r.winRateA;
      sumRounds += r.avgRounds;
      sumOneShot += r.oneShotRate;
    }
    rowsC.push([
      `${ger.name} (${ger.tier}) vs T4 代表 (${t4List.length}/${t4All.length}名)`,
      `${fmtPct(sumWin / t4List.length)} / ${fmtPct(1 - sumWin / t4List.length)}`,
      (sumRounds / t4List.length).toFixed(2),
      fmtPct(sumOneShot / t4List.length)
    ]);
  }
  out.push(makeTable(['焦点对局', '左胜率 / 右胜率', '平均回合', '秒杀率'], rowsC));
  out.push('');

  // ==================== 模块 D：限点房榜单 ====================
  out.push(`## 模块 D：各限点房超模与垫底榜${isQuick ? '（按 Cost 区间抽取最多 8 名代表）' : ''}`);
  const rowsD = [];
  for (const room of RULES.COST_ROOMS) {
    const eligibleAll = roster.filter((c) => costMap.get(c.id) <= room.limit);
    const eligible = isQuick ? sampleRepresentativeCards(eligibleAll, 8, costMap) : eligibleAll;
    if (eligible.length < 2) {
      rowsD.push([room.name, eligibleAll.length, '-', '-']);
      continue;
    }
    const ranked = computeGroupRankings(eligible, runPair, seeds);
    const top3 = ranked
      .slice(0, 3)
      .map((x) => `${x.card.name}(${fmtPct(x.avgWinRate)})`)
      .join(', ');
    const bot3 = ranked
      .slice(-3)
      .reverse()
      .map((x) => `${x.card.name}(${fmtPct(x.avgWinRate)})`)
      .join(', ');
    rowsD.push([
      room.name,
      isQuick ? `${eligible.length}/${eligibleAll.length}` : eligibleAll.length,
      top3,
      bot3
    ]);
  }
  out.push(makeTable(['限点房', '抽样/入场人数', 'Top 3 超模', 'Bottom 3 垫底'], rowsD));

  return out.join('\n');
}

function runGate(cardId, roster, RULES, ENGINE) {
  if (!cardId) {
    throw new Error('--mode=gate 必须指定 --card=<角色id>');
  }
  const target = roster.find((c) => c.id === cardId);
  if (!target) {
    throw new Error(`未在 src/data/roster.json 中找到角色 id="${cardId}"`);
  }

  const seeds = 500;
  const runPair = createPairRunner(ENGINE);
  const targetCost = RULES.calculateCost(target).total;
  const targetTierNum = RULES.getTierNum(target.tier);

  const opponents = roster.filter(
    (c) => c.id !== target.id && Math.abs(RULES.getTierNum(c.tier) - targetTierNum) <= 1
  );

  const out = [];
  out.push(`# 新卡标杆过堂质检：${target.name}（${target.id} | ${target.tier} | ${targetCost} Cost | 每组 ${seeds} 种子）`);
  out.push('');

  const rows = [];
  const sameTierWinRates = [];

  for (const opp of opponents) {
    const r = runPair(target, opp, seeds);
    const oppCost = RULES.calculateCost(opp).total;
    if (opp.tier === target.tier) {
      sameTierWinRates.push(r.winRateA);
    }
    rows.push([
      `${opp.name} (${opp.id})`,
      opp.tier,
      oppCost,
      fmtPct(r.winRateA),
      r.avgRounds.toFixed(2),
      fmtPct(r.oneShotRate)
    ]);
  }

  out.push(makeTable(['对手', '量级', 'Cost', '我方胜率', '平均回合', '秒杀率'], rows));
  out.push('');

  const sameAvg =
    sameTierWinRates.length > 0
      ? sameTierWinRates.reduce((a, b) => a + b, 0) / sameTierWinRates.length
      : 0.5;

  let verdict = '🟢 健康（30% ~ 70%）';
  if (sameAvg > 0.85) verdict = '🔴 超模警告（> 85%）';
  else if (sameAvg < 0.15) verdict = '🔴 下水道警告（< 15%）';
  else if (sameAvg > 0.7) verdict = '🟡 偏强（70% ~ 85%）';
  else if (sameAvg < 0.3) verdict = '🟡 偏弱（15% ~ 30%）';

  out.push(`- **同级（${target.tier}）平均胜率**：**${fmtPct(sameAvg)}** → **${verdict}**`);

  // 所属最低限点房排名预警
  const limitedRooms = RULES.COST_ROOMS.filter((r) => Number.isFinite(r.limit) && targetCost <= r.limit).sort(
    (a, b) => a.limit - b.limit
  );
  const lowestRoom = limitedRooms[0] || RULES.COST_ROOMS[0];
  const roomCards = roster.filter((c) => RULES.calculateCost(c).total <= lowestRoom.limit);
  const roomRanked = computeGroupRankings(roomCards, runPair, seeds);
  const rankIdx = roomRanked.findIndex((x) => x.card.id === target.id);
  const rankEntry = roomRanked[rankIdx];

  let roomWarning = '正常';
  if (rankEntry) {
    if (rankEntry.avgWinRate > 0.75) roomWarning = '⚠️ 房内超模预警（胜率 > 75%）';
    else if (rankEntry.avgWinRate < 0.25) roomWarning = '⚠️ 房内垫底预警（胜率 < 25%）';
  }
  out.push(
    `- **所属最低限点房**：${lowestRoom.name} | 房内胜率排名：**第 ${rankIdx + 1} / ${roomCards.length} 名**（均胜率 ${rankEntry ? fmtPct(rankEntry.avgWinRate) : '-'}）→ ${roomWarning}`
  );

  return out.join('\n');
}

function main() {
  const t0 = Date.now();
  const opts = parseArgs(process.argv.slice(2));
  const { RULES, ENGINE, roster } = loadRuntime();

  let report = '';
  if (opts.mode === 'gate') {
    report = runGate(opts.card, roster, RULES, ENGINE);
  } else if (opts.mode === 'quick' || opts.mode === 'full') {
    report = runFullOrQuick(opts.mode, roster, RULES, ENGINE);
  } else {
    console.error(`不支持的 --mode=${opts.mode}，请使用 quick / full / gate`);
    process.exit(1);
  }

  const elapsed = ((Date.now() - t0) / 1000).toFixed(2);
  const finalOutput = `${report}\n\n> 耗时：${elapsed}s\n`;

  if (opts.out) {
    const outPath = path.resolve(ROOT, opts.out);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, finalOutput, 'utf8');
    console.log(`已写入报告至：${opts.out}`);
  }
  console.log(finalOutput);
}

main();
