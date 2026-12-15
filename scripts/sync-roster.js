#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const RULES_PATH = path.join(ROOT, 'src', 'config', 'rules.js');
const ROSTER_JSON_PATH = path.join(ROOT, 'src', 'data', 'roster.json');
const ROSTER_JS_PATH = path.join(ROOT, 'src', 'data', 'roster.js');

const SUPPORTED_EFFECT_KINDS = new Set([
  'damage',
  'invincible',
  'nullify',
  'transform',
  'domain',
  'time_stop',
  'revive',
  'instant_kill',
  'zero_return',
  'regen',
  'shield',
  'dodge',
  'seal',
  'ramp',
  'precognition'
]);

function loadRules() {
  const code = fs.readFileSync(RULES_PATH, 'utf8');
  const sandbox = { console };
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;
  vm.createContext(sandbox);
  vm.runInContext(code, sandbox, { filename: RULES_PATH });
  if (!sandbox.PowerScale || !sandbox.PowerScale.RULES) {
    throw new Error('无法从 src/config/rules.js 加载 PowerScale.RULES');
  }
  return sandbox.PowerScale.RULES;
}

function isFiniteNum(v) {
  return typeof v === 'number' && Number.isFinite(v);
}

function validateRoster(roster, RULES) {
  const errors = [];
  if (!Array.isArray(roster)) {
    return ['根节点必须是 JSON 数组'];
  }

  const seenIds = new Set();
  const v1Tiers = new Set(RULES.V1_TIER_IDS);
  const allPowerTiers = new Set(RULES.ALL_POWER_TIER_IDS);
  const traitTypes = new Set(RULES.TRAIT_TYPES);
  const sourceTags = new Set(RULES.SOURCE_TAGS);
  const attackForms = new Set(RULES.ATTACK_FORMS);

  roster.forEach((card, index) => {
    const label = card && card.id ? `[${card.id}]` : `[index=${index}]`;
    const pushErr = (field, msg) => errors.push(`${label} ${field}: ${msg}`);

    if (!card || typeof card !== 'object' || Array.isArray(card)) {
      pushErr('card', '必须为对象');
      return;
    }

    // 必填基础字段
    if (typeof card.id !== 'string' || !card.id.trim()) {
      pushErr('id', '必须为非空字符串');
    } else if (seenIds.has(card.id)) {
      pushErr('id', `存在重复 id "${card.id}"`);
    } else {
      seenIds.add(card.id);
    }

    if (typeof card.name !== 'string' || !card.name.trim()) {
      pushErr('name', '必须为非空字符串');
    }
    if (typeof card.work !== 'string' || !card.work.trim()) {
      pushErr('work', '必须为非空字符串');
    }
    if (!v1Tiers.has(card.tier)) {
      pushErr('tier', `非法值 "${card.tier}"，必须在 ${RULES.V1_TIER_IDS.join('/')} 内`);
    }
    if (typeof card.isHuman !== 'boolean') {
      pushErr('isHuman', '必须为布尔值 (true/false)');
    }

    // basicAttackTags 可选校验
    if (card.basicAttackTags !== undefined) {
      if (!Array.isArray(card.basicAttackTags) || card.basicAttackTags.length === 0) {
        pushErr('basicAttackTags', '若存在则必须为非空数组');
      } else {
        for (const tag of card.basicAttackTags) {
          if (!sourceTags.has(tag)) {
            pushErr('basicAttackTags', `包含非法标签 "${tag}"`);
          }
        }
      }
    }

    // stats 8 维校验
    const st = card.stats;
    if (!st || typeof st !== 'object' || Array.isArray(st)) {
      pushErr('stats', '必须为对象');
    } else {
      const checkRange = (key, min, max) => {
        if (!isFiniteNum(st[key])) {
          pushErr(`stats.${key}`, `必须为有限数值，当前为 ${st[key]}`);
        } else if (st[key] < min || st[key] > max) {
          pushErr(`stats.${key}`, `数值 ${st[key]} 超出允许范围 [${min}, ${max}]`);
        }
      };
      checkRange('atk', 0, RULES.LIMIT_RULES.maxV1L);
      checkRange('def', 0, RULES.LIMIT_RULES.maxV1L);
      checkRange('hp', RULES.LIMIT_RULES.minHP, RULES.LIMIT_RULES.maxHP);
      checkRange('spd', 0, RULES.LIMIT_RULES.maxV1Speed);
      checkRange('sta', 1, 100);
      checkRange('tec', 1, 100);
      checkRange('hax', 1, 100);
      checkRange('res', 1, 100);
    }

    // traits 校验
    if (!Array.isArray(card.traits)) {
      pushErr('traits', '必须为数组');
    } else {
      if (card.traits.length < 1 || card.traits.length > RULES.LIMIT_RULES.maxTraits) {
        pushErr('traits', `数量必须为 1~${RULES.LIMIT_RULES.maxTraits}，当前为 ${card.traits.length}`);
      }
      card.traits.forEach((tr, tIdx) => {
        const tPrefix = `traits[${tIdx}]`;
        if (!tr || typeof tr !== 'object') {
          pushErr(tPrefix, '必须为对象');
          return;
        }
        if (typeof tr.name !== 'string' || !tr.name.trim()) {
          pushErr(`${tPrefix}.name`, '必须为非空字符串');
        }
        if (!traitTypes.has(tr.type)) {
          pushErr(`${tPrefix}.type`, `非法值 "${tr.type}"`);
        }
        if (!Array.isArray(tr.tags) || tr.tags.length === 0) {
          pushErr(`${tPrefix}.tags`, '必须为非空数组');
        } else {
          for (const tag of tr.tags) {
            if (!sourceTags.has(tag)) {
              pushErr(`${tPrefix}.tags`, `包含非法标签 "${tag}"`);
            }
          }
        }
        if (!attackForms.has(tr.attackForm)) {
          pushErr(`${tPrefix}.attackForm`, `非法值 "${tr.attackForm}"`);
        }
        if (!allPowerTiers.has(tr.powerTier)) {
          pushErr(`${tPrefix}.powerTier`, `非法值 "${tr.powerTier}"`);
        }
        if (!tr.effect || typeof tr.effect !== 'object') {
          pushErr(`${tPrefix}.effect`, '必须为对象');
        } else if (!SUPPORTED_EFFECT_KINDS.has(tr.effect.kind)) {
          pushErr(`${tPrefix}.effect.kind`, `不支持的机制 "${tr.effect.kind}"`);
        }
      });
    }
  });

  return errors;
}

function main() {
  const args = process.argv.slice(2);
  const checkOnly = args.includes('--check-only');

  const RULES = loadRules();
  const raw = fs.readFileSync(ROSTER_JSON_PATH, 'utf8');
  const roster = JSON.parse(raw);

  const errors = validateRoster(roster, RULES);
  if (errors.length > 0) {
    console.error(`❌ 卡池校验失败，共发现 ${errors.length} 处错误：`);
    for (const err of errors) {
      console.error(`  - ${err}`);
    }
    process.exit(1);
  }

  if (!checkOnly) {
    const jsContent = `(function (global) {\n  'use strict';\n\n  const NS = (global.PowerScale = global.PowerScale || {});\n  NS.ROSTER = ${JSON.stringify(roster, null, 2)};\n})(typeof window !== 'undefined' ? window : globalThis);\n`;
    fs.writeFileSync(ROSTER_JS_PATH, jsContent, 'utf8');
  }

  // 统计各量级人数与 Cost 区间
  const summary = {};
  for (const tierId of RULES.V1_TIER_IDS) {
    summary[tierId] = { count: 0, minCost: Infinity, maxCost: -Infinity, sumCost: 0 };
  }

  for (const card of roster) {
    const cost = RULES.calculateCost(card).total;
    const s = summary[card.tier];
    s.count += 1;
    s.minCost = Math.min(s.minCost, cost);
    s.maxCost = Math.max(s.maxCost, cost);
    s.sumCost += cost;
  }

  console.log(
    `✅ 卡池校验通过（共 ${roster.length} 名角色）${checkOnly ? ' [--check-only 未写入文件]' : '，已同步生成 src/data/roster.js'}`
  );
  console.log('量级分布与 Cost 区间摘要：');
  for (const tierId of RULES.V1_TIER_IDS) {
    const s = summary[tierId];
    if (s.count === 0) {
      console.log(`  - ${tierId}: 0 名`);
    } else {
      const avg = Math.round(s.sumCost / s.count);
      console.log(`  - ${tierId}: ${s.count} 名 | Cost ${s.minCost} ~ ${s.maxCost} (均值 ${avg})`);
    }
  }
}

main();
