(function (global) {
  'use strict';

  const NS = (global.PowerScale = global.PowerScale || {});

  /**
   * 确定性伪随机数生成器（Mulberry32），确保同种子战报完全可复现
   */
  function createRng(seed) {
    let a = (seed >>> 0) || 1337;
    return function next() {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function hashSeed(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function hasTagOverlap(tagsA, tagsB) {
    if (!Array.isArray(tagsA) || !Array.isArray(tagsB)) return false;
    return tagsA.some((t) => tagsB.includes(t));
  }

  function formatQuote(category, vars, fallbackText, rng) {
    const quotes = NS.QUOTES && NS.QUOTES[category];
    if (!Array.isArray(quotes) || quotes.length === 0) return fallbackText;
    const tpl = quotes[Math.floor(rng() * quotes.length)];
    return tpl.replace(/\{(\w+)\}/g, (m, key) =>
      vars[key] !== undefined && vars[key] !== null ? String(vars[key]) : m
    );
  }

  const STA_PER_ROUND = 8;
  const MAX_TIME_STOP_ACTIONS = 5;

  function bounded(value, fallback, min = -Number.MAX_SAFE_INTEGER, max = Number.MAX_SAFE_INTEGER) {
    const n = typeof value === 'string' && value.trim() ? Number(value) : value;
    return Number.isFinite(n) ? Math.max(min, Math.min(max, n)) : fallback;
  }

  // 在会话边界复制并校验输入，不改写原卡。缺省字段仍使用各机制自己的默认值。
  function normalizeTrait(trait, idx, tier) {
    if (!trait || typeof trait !== 'object') trait = {};
    const effect = { ...trait.effect };
    for (const key of [
      'atkDeltaL', 'defDeltaL', 'spdDeltaV', 'defBonusL', 'atkBonusL', 'ignoreDefL',
      'critBonus', 'dodgeBonus', 'tecPerRound', 'dmgReducePct', 'healPct', 'healRatio',
      'mult', 'endBurstMult', 'counterMult', 'dotDamage', 'spdDebuff', 'stunChance', 'triggerHpBelow', 'reflectRatio'
    ]) {
      if (key in effect) effect[key] = bounded(effect[key], undefined);
    }
    for (const key of ['duration', 'stunRounds', 'sealRounds', 'antiHealRounds', 'chargeRounds', 'hits', 'uses']) {
      if (!(key in effect)) continue;
      const n = bounded(effect[key], undefined, 0);
      effect[key] = n === undefined ? undefined : Math.floor(n);
    }
    return {
      ...trait, _idx: idx, effect, powerTier: trait.powerTier || tier,
      staCost: bounded(trait.staCost, 0, 0),
      cd: Math.floor(bounded(trait.cd, 0, 0))
    };
  }

  function createFighterState(card, side) {
    const limits = NS.RULES.LIMIT_RULES;
    const stats = card.stats || {};
    const traits = Array.isArray(card.traits)
      ? card.traits.map((t, idx) => normalizeTrait(t, idx, card.tier)) : [];
    const maxHp = Math.round(bounded(stats.hp, 100, limits.minHP, limits.maxHP));
    const maxSta = Math.round(bounded(stats.sta, 60, 1, 100));

    const reviveTrait = traits.find((t) => t.effect.kind === 'revive');
    const reviveUses = reviveTrait ? (reviveTrait.effect.uses ?? 1) : 0;

    return {
      side,
      card,
      id: card.id,
      name: card.name,
      tier: card.tier,
      isHuman: card.isHuman !== false,
      maxHp,
      hp: maxHp,
      maxSta,
      sta: maxSta,
      baseAtk: bounded(stats.atk, limits.minV1L, limits.minV1L, limits.maxV1L),
      baseDef: bounded(stats.def, limits.minV1L, limits.minV1L, limits.maxV1L),
      baseSpd: bounded(stats.spd, limits.minV1Speed, limits.minV1Speed, limits.maxV1Speed),
      baseTec: Math.round(bounded(stats.tec, 1, 1, 100)),
      hax: Math.round(bounded(stats.hax, 1, 1, 100)),
      res: Math.round(bounded(stats.res, 1, 1, 100)),
      tecBonus: 0,
      spdDebuff: 0,
      traits,
      cooldowns: {},
      sealedTraits: {},
      stunRounds: 0,
      antiHealRounds: 0,
      dotEffects: [],
      transform: null,
      domain: null,
      reviveLeft: reviveUses,
      reviveEvadeBonus: 0,
      instantKillCharge: {},
      lastChargeRound: {},
      defending: false
    };
  }

  function getPassiveTraits(fighter, kind) {
    return fighter.traits.filter((t) => t.effect && t.effect.kind === kind);
  }

  function getEffectiveStats(fighter, opponent, incomingTags) {
    let atk = fighter.baseAtk;
    let def = fighter.baseDef;
    let spd = fighter.baseSpd - fighter.spdDebuff;
    const tec = Math.min(100, fighter.baseTec + fighter.tecBonus);

    if (fighter.transform) {
      atk += Number(fighter.transform.atkDeltaL || 0);
      def += Number(fighter.transform.defDeltaL || 0);
      spd += Number(fighter.transform.spdDeltaV || 0);
    }

    if (fighter.domain) {
      atk += Number(fighter.domain.atkBonusL || 0);
    }

    // 检查护盾被动（如果敌方持有可抹消该护盾标签的 nullify，则护盾失效）
    let shieldDmgReduce = 0;
    const shields = getPassiveTraits(fighter, 'shield');
    for (const sh of shields) {
      if (opponent && canNullifyTrait(opponent, sh)) continue;
      const eff = sh.effect || {};
      const resistTags = Array.isArray(eff.resistTags) ? eff.resistTags : [];
      const applies =
        !incomingTags || resistTags.length === 0 || hasTagOverlap(incomingTags, resistTags);
      if (applies) {
        def += Number(eff.defBonusL || 0);
        shieldDmgReduce = Math.max(shieldDmgReduce, Number(eff.dmgReducePct || 0));
      }
    }

    // 再生自带减伤
    let regenDmgReduce = 0;
    for (const rg of getPassiveTraits(fighter, 'regen')) {
      if (opponent && canNullifyTrait(opponent, rg)) continue;
      regenDmgReduce = Math.max(regenDmgReduce, Number((rg.effect && rg.effect.dmgReducePct) || 0));
    }

    const totalDmgReduce = Math.min(0.65, shieldDmgReduce + regenDmgReduce);
    spd = Math.max(0.5, Number(spd.toFixed(3)));

    return {
      atk: Number(atk.toFixed(3)),
      def: Number(def.toFixed(3)),
      spd,
      tec,
      dmgReducePct: totalDmgReduce
    };
  }

  function canNullifyTrait(holder, targetTrait) {
    const RULES = NS.RULES;
    const nullifiers = getPassiveTraits(holder, 'nullify');
    if (nullifiers.length === 0 || !targetTrait) return null;
    const targetTags = Array.isArray(targetTrait.tags) ? targetTrait.tags : [];
    const targetTierNum = RULES.getTierNum(targetTrait.powerTier);

    for (const nf of nullifiers) {
      const nullifyTags = (nf.effect && nf.effect.nullifyTags) || [];
      // 含「物理」标签的攻击/护盾，不能被非物理抹消完全归零（只看物理部分）
      if (targetTags.includes('物理') && !nullifyTags.includes('物理')) continue;
      if (!hasTagOverlap(targetTags, nullifyTags)) continue;
      const nfTierNum = RULES.getTierNum(nf.powerTier || holder.tier);
      if (nfTierNum >= targetTierNum) {
        return nf;
      }
    }
    return null;
  }

  function hasMentalImmunity(fighter) {
    return getPassiveTraits(fighter, 'ramp').some((t) => t.effect && t.effect.immuneMental);
  }

  function getDodgeBonus(fighter) {
    let bonus = fighter.reviveEvadeBonus || 0;
    for (const dg of getPassiveTraits(fighter, 'dodge')) {
      bonus += Number((dg.effect && dg.effect.dodgeBonus) || 0);
    }
    return Math.min(0.6, bonus);
  }

  // 原有概率判定仍抽一次；确定性事件只有跨一级才需要抽取随机数。
  function passesSuppression(supp, rng, chance) {
    if (supp <= 0.001) return false;
    if (chance === undefined) return supp === 1 || rng() < supp;
    return rng() < bounded(chance, 0, 0, 1) * supp;
  }

  function checkHaxVsRes(attacker, defender, skillTierId, rng, haxScale = 1) {
    const RULES = NS.RULES;
    const supp = RULES.getSuppressionFactor(defender.tier, skillTierId || attacker.tier);
    if (supp <= 0.001) {
      return { success: false, suppressed: true, supp, chance: 0 };
    }
    // 只缩放线性 HAX，不放大保底概率，也不抵消位格压制。
    const effectiveHax = Math.min(100, attacker.hax * bounded(haxScale, 1, 0, 2));
    const rawChance = Math.max(0.15, Math.min(0.92, 0.55 + (effectiveHax - defender.res) * 0.006));
    const finalChance = rawChance * supp;
    return {
      success: rng() < finalChance,
      suppressed: supp < 1.0,
      supp,
      chance: Number(finalChance.toFixed(3))
    };
  }

  function snapshotFighter(f) {
    const statuses = [];
    if (f.transform) statuses.push(`变身:${f.transform.name}(${f.transform.remaining}T)`);
    if (f.domain) statuses.push(`领域:${f.domain.name}(${f.domain.remaining}T)`);
    if (f.stunRounds > 0) statuses.push(`眩晕(${f.stunRounds}T)`);
    if (f.antiHealRounds > 0) statuses.push(`禁疗(${f.antiHealRounds}T)`);
    if (f.dotEffects.length > 0) statuses.push(`持续掉血`);
    if (f.spdDebuff > 0) statuses.push(`减速-${f.spdDebuff.toFixed(1)}`);
    if (Object.keys(f.sealedTraits).length > 0) statuses.push(`技能封印`);
    if (f.reviveLeft > 0) statuses.push(`免死×${f.reviveLeft}`);
    if (f.defending) statuses.push(`防御/蓄力(-50%伤)`);
    return {
      id: f.id,
      name: f.name,
      tier: f.tier,
      hp: Math.max(0, Math.round(f.hp)),
      maxHp: f.maxHp,
      sta: Math.max(0, Math.round(f.sta)),
      maxSta: f.maxSta,
      statuses
    };
  }

  /**
   * 创建可单步推进的 1v1 对战会话（支持自动斗蛐蛐 & 手动操控 P1）
   */
  function createBattleSession(cardA, cardB, options) {
    const RULES = NS.RULES;
    const opts = options || {};
    const seed =
      opts.seed !== undefined
        ? opts.seed
        : hashSeed(`${cardA.id}_vs_${cardB.id}_${opts.salt || 'v1'}`);
    const rng = createRng(seed);
    const maxRounds = RULES.LIMIT_RULES.maxRounds || 30;

    const A = createFighterState(cardA, 'left');
    const B = createFighterState(cardB, 'right');

    const logs = [];
    const frames = [];

    function pushLog(round, type, text) {
      logs.push({ round, type, text });
    }

    function pushFrame(round, roundLogsStart) {
      frames.push({
        round,
        left: snapshotFighter(A),
        right: snapshotFighter(B),
        logs: logs.slice(roundLogsStart)
      });
    }

    pushLog(
      0,
      'system',
      `【对决开幕】${A.name}（${A.tier} | ATK ${A.baseAtk} / DEF ${A.baseDef} / V ${A.baseSpd}） VS ${B.name}（${B.tier} | ATK ${B.baseAtk} / DEF ${B.baseDef} / V ${B.baseSpd}）`
    );
    pushFrame(0, 0);

    let winner = null;
    let reason = '';

    // 同一阶段的持续伤害或领域引爆先各自处理复活，再统一裁定胜负。
    function settleDefeats(defeats, round) {
      if (!defeats.length) return false;
      const { victim, killer, causeText } = defeats[0];
      if (defeats.some((d) => d.victim !== victim)) {
        winner = 'draw';
        reason = '双方同时倒下，平局';
        pushLog(round, 'ko', `【胜负已分】${reason}！`);
      } else {
        winner = killer.side;
        reason = causeText || `${killer.name} 击败了 ${victim.name}`;
        pushLog(round, 'ko', `【胜负已分】${victim.name} 倒下！${reason}！`);
      }
      return true;
    }

    function checkLethalAndRevive(victim, killer, round, causeText, defeats) {
      if (victim.hp > 0) return false;
      victim.hp = 0;

      if (victim.reviveLeft > 0) {
        const revTrait = getPassiveTraits(victim, 'revive')[0];
        const supp = RULES.getSuppressionFactor(killer.tier, (revTrait && revTrait.powerTier) || victim.tier);
        if (passesSuppression(supp, rng)) {
          victim.reviveLeft -= 1;
          const ratio = bounded(revTrait.effect.healRatio, 1, 0, 1);
          victim.hp = Math.max(1, Math.round(victim.maxHp * ratio));
          if (revTrait.effect && revTrait.effect.grantEvade) {
            victim.reviveEvadeBonus = 0.25;
          }
          pushLog(
            round,
            'hax',
            `【${revTrait.name}】触发！${victim.name} 免疫致死伤害，回复至 ${victim.hp}/${victim.maxHp} HP${revTrait.effect.grantEvade ? '（获得预知闪避+25%）' : ''}！`
          );
          return false;
        } else {
          const text = formatQuote(
            'tier_suppress',
            { attacker: victim.name, defender: killer.name, skill: revTrait.name, dmg: 0, hits: 1 },
            `【跨量级压制】${victim.name} 的「${revTrait.name}」位格不足，无法抵御 ${killer.name} 的致命打击！`,
            rng
          );
          pushLog(round, 'suppress', `${text} [位格压制失效]`);
        }
      }

      const defeat = { victim, killer, causeText };
      if (!defeats) return settleDefeats([defeat], round);
      defeats.push(defeat);
      return true;
    }

    const actionPriority = ['transform', 'domain', 'time_stop', 'instant_kill', 'seal', 'damage'];

    function actionCost(actor, trait) {
      return actor.instantKillCharge[trait._idx] ? 0 : trait.staCost;
    }

    // 选项预览与实际行动共享条件。预览只投影下一回合的回气和计时，不改变战斗状态。
    function actionStatus(actor, tr, round, preview = false) {
      const { effect, _idx: idx } = tr;
      const tick = preview ? 1 : 0;
      const cdLeft = Math.max(0, (actor.cooldowns[idx] || 0) - tick);
      const sealedLeft = Math.max(0, (actor.sealedTraits[idx] || 0) - tick);
      const sta = Math.min(actor.maxSta, actor.sta + tick * STA_PER_ROUND);
      const transforming = effect.kind === 'transform';
      const alreadyActive = (transforming && Boolean(actor.transform)) ||
        (effect.kind === 'domain' && Boolean(actor.domain));
      let blocked = '';
      if (tr.type === '常驻被动' || !actionPriority.includes(effect.kind) ||
          transforming !== (tr.type === '变身形态')) blocked = '非可用主动技能';
      else if (actor.stunRounds > 0) blocked = '眩晕中';
      else if (sealedLeft) blocked = '技能被封印';
      else if (cdLeft) blocked = '冷却中';
      else if (sta < actionCost(actor, tr)) blocked = '持久不足';
      else if (alreadyActive) blocked = '效果已激活';
      else if (transforming && round < 2 && actor.hp / actor.maxHp >= bounded(effect.triggerHpBelow, 0.8, 0, 1)) {
        blocked = '未达到变身条件';
      } else if (effect.kind === 'instant_kill' && actor.lastChargeRound[idx] === round) {
        blocked = '本回合已蓄力';
      }
      return { cdLeft, sealedLeft, alreadyActive, blocked };
    }

    function selectActionTrait(actor, round) {
      for (const kind of actionPriority) {
        const tr = actor.traits.find((t) => t.effect.kind === kind && !actionStatus(actor, t, round).blocked);
        if (tr) return tr;
      }
      return getBasicAttackTrait(actor);
    }

    function executeSingleAttack(attacker, defender, trait, round, extraOpts) {
      const eOpts = extraOpts || {};
      const eff = trait.effect || { kind: 'damage', mult: 1.0 };
      const skillTags = Array.isArray(trait.tags) ? trait.tags : ['物理'];
      const skillTier = trait.powerTier || attacker.tier;

      // 规则杀默认即发。显式多回合蓄力只在起手付费，完成或被拦截时进入冷却。
      const instant = eff.kind === 'instant_kill';
      const needed = instant ? Math.max(1, eff.chargeRounds ?? 1) : 1;
      const progress = attacker.instantKillCharge[trait._idx] || 0;
      let killCheck;
      if (!eOpts.freeCast) {
        attacker.sta = Math.max(0, attacker.sta - actionCost(attacker, trait));
        if (instant) {
          attacker.lastChargeRound[trait._idx] = round;
          attacker.instantKillCharge[trait._idx] = 0;
        }
        if (trait.cd > 0 && trait._idx >= 0) {
          attacker.cooldowns[trait._idx] = trait.cd;
        }
      }

      // 1. 变身形态
      if (eff.kind === 'transform') {
        attacker.transform = {
          name: trait.name,
          atkDeltaL: Number(eff.atkDeltaL || 0),
          defDeltaL: Number(eff.defDeltaL || 0),
          spdDeltaV: Number(eff.spdDeltaV || 0),
          remaining: Number(eff.duration || 3)
        };
        pushLog(
          round,
          'buff',
          `【变身爆发】${attacker.name} 开启「${trait.name}」！ATK +${attacker.transform.atkDeltaL}L / DEF +${attacker.transform.defDeltaL}L / SPD +${attacker.transform.spdDeltaV}V（持续 ${attacker.transform.remaining} 回合）！`
        );
        return false;
      }

      // 2. 防守方【幻想杀手 / 能力抹消】判定（对纯物理无效）
      const nullifier = canNullifyTrait(defender, trait);
      if (nullifier) {
        const text = formatQuote(
          'nullify_break',
          { attacker: defender.name, defender: attacker.name, skill: nullifier.name, dmg: 0, hits: 1 },
          `【机制抹消】${attacker.name} 发动「${trait.name}」，被 ${defender.name} 的「${nullifier.name}」归零无效化！`,
          rng
        );
        pushLog(round, 'hax', `${text} [${trait.name}(${skillTags.join('/')}) 被 ${nullifier.name}(${nullifier.powerTier}) 抹消]`);
        return false;
      }

      // 3. 防守方【动作归零】判定
      if (!eOpts.isCounter) {
        const zeroTrait = getPassiveTraits(defender, 'zero_return')[0];
        if (
          zeroTrait &&
          (defender.cooldowns[zeroTrait._idx] || 0) <= 0 &&
          defender.sta >= (zeroTrait.staCost || 0) &&
          !canNullifyTrait(attacker, zeroTrait)
        ) {
          const supp = RULES.getSuppressionFactor(attacker.tier, zeroTrait.powerTier || defender.tier);
          const canReturn = passesSuppression(supp, rng);
          // 同位格或更高的即发规则杀与归零对抗，共用一次检定。蓄力技仍先受归零。
          if (canReturn && instant && needed === 1 && (!eff.requireHuman || defender.isHuman) &&
              RULES.getTierNum(skillTier) >= RULES.getTierNum(zeroTrait.powerTier)) {
            killCheck = checkHaxVsRes(attacker, defender, skillTier, rng, eff.haxScale);
          }
          if (canReturn && !killCheck?.success) {
            defender.sta = Math.max(0, defender.sta - (zeroTrait.staCost || 0));
            defender.cooldowns[zeroTrait._idx] = zeroTrait.cd || 2;
            pushLog(
              round,
              'hax',
              `【因果归零】${defender.name} 触发「${zeroTrait.name}」，将 ${attacker.name} 的「${trait.name}」强制归零并发动反击！`
            );
            const counterTrait = {
              _idx: -1,
              name: `${zeroTrait.name}·反击`,
              tags: ['物理'],
              attackForm: '无',
              powerTier: defender.tier,
              effect: { kind: 'damage', mult: Number(zeroTrait.effect.counterMult || 0.85) }
            };
            return executeSingleAttack(defender, attacker, counterTrait, round, {
              freeCast: true,
              isCounter: true,
              guaranteedHit: true,
              defeats: eOpts.defeats
            });
          } else if (!canReturn) {
            const text = formatQuote(
              'tier_suppress',
              { attacker: defender.name, defender: attacker.name, skill: zeroTrait.name, dmg: 0, hits: 1 },
              `【跨量级压制】${defender.name} 的「${zeroTrait.name}」被 ${attacker.name}（${attacker.tier}）高位格彻底压制失效！`,
              rng
            );
            pushLog(round, 'suppress', `${text} [位格压制 ${supp}×]`);
          }
        }
      }

      // 4. 领域结界
      if (eff.kind === 'domain') {
        attacker.domain = {
          name: trait.name,
          remaining: Number(eff.duration || 2),
          atkBonusL: Number(eff.atkBonusL || 0),
          guaranteedHit: eff.guaranteedHit !== false,
          dotMult: Number(eff.dotMult || 0),
          endBurstMult: Number(eff.endBurstMult || 0),
          tags: skillTags,
          powerTier: skillTier
        };
        pushLog(
          round,
          'domain',
          `【领域展开】${attacker.name} 展开「${trait.name}」（持续 ${attacker.domain.remaining} 回合，必中${attacker.domain.atkBonusL ? `，ATK +${attacker.domain.atkBonusL}L` : ''}）！`
        );
        if (eff.stunRounds > 0) {
          if (skillTags.includes('精神/灵魂') && hasMentalImmunity(defender)) {
            pushLog(round, 'hax', `【精神免疫】${defender.name} 免疫了「${trait.name}」的精神控制效果！`);
          } else {
            const check = checkHaxVsRes(attacker, defender, skillTier, rng);
            if (check.success) {
              defender.stunRounds = Math.max(defender.stunRounds, Number(eff.stunRounds));
              pushLog(
                round,
                'hax',
                `【领域压制】HAX(${attacker.hax}) vs RES(${defender.res}) 检定通过！${defender.name} 陷入眩晕 ${eff.stunRounds} 回合！`
              );
            } else if (check.suppressed) {
              const text = formatQuote(
                'tier_suppress',
                { attacker: attacker.name, defender: defender.name, skill: trait.name, dmg: 0, hits: 1 },
                `【抵抗成功】${defender.name} 顶住了「${trait.name}」的控制检定（跨量级衰减）！`,
                rng
              );
              pushLog(round, 'suppress', `${text} [位格压制 ${check.supp}×]`);
            } else {
              pushLog(
                round,
                'info',
                `【抵抗成功】${defender.name} 顶住了「${trait.name}」的控制检定！`
              );
            }
          }
        }
        return false;
      }

      // 5. 时停
      if (eff.kind === 'time_stop') {
        const supp = RULES.getSuppressionFactor(defender.tier, skillTier);
        if (!passesSuppression(supp, rng)) {
          const text = formatQuote(
            'tier_suppress',
            { attacker: attacker.name, defender: defender.name, skill: trait.name, dmg: 0, hits: 1 },
            `【跨量级压制】${attacker.name} 的「${trait.name}」无法冻结高位格的 ${defender.name}！`,
            rng
          );
          pushLog(round, 'suppress', `${text} [位格压制 ${supp}×]`);
          return false;
        }
        const extra = Math.floor(bounded(eff.extraActions, 2, 1, MAX_TIME_STOP_ACTIONS));
        pushLog(
          round,
          'hax',
          `【时间停止】${attacker.name} 发动「${trait.name}」！时间冻结，无视闪避连续出手 ${extra} 次！`
        );
        for (let i = 0; i < extra; i++) {
          const followTrait = {
            _idx: -1,
            name: '时停连击',
            tags: ['物理'],
            attackForm: '无',
            powerTier: attacker.tier,
            effect: { kind: 'damage', mult: 1.05 }
          };
          const ended = executeSingleAttack(attacker, defender, followTrait, round, {
            freeCast: true,
            guaranteedHit: true
          });
          if (ended) return true;
        }
        return false;
      }

      // 6. 规则即死（如死亡笔记）
      if (instant) {
        const cur = progress + 1;
        if (cur < needed) {
          delete attacker.cooldowns[trait._idx];
          attacker.instantKillCharge[trait._idx] = cur;
          pushLog(
            round,
            'hax',
            `【规则蓄力】${attacker.name} 正在书写「${trait.name}」（进度 ${cur}/${needed}）...`
          );
          return false;
        }
        if (eff.requireHuman && !defender.isHuman) {
          pushLog(
            round,
            'info',
            `【规则无效】「${trait.name}」仅对人类生效，对非人类 ${defender.name} 完全无效！`
          );
          return false;
        }
        const check = killCheck || checkHaxVsRes(attacker, defender, skillTier, rng, eff.haxScale);
        if (check.success) {
          pushLog(
            round,
            'ko',
            `【规则即死】${attacker.name} 完成「${trait.name}」，${defender.name} 触发规则即死！${killCheck ? ' [对抗归零成功]' : ''}`
          );
          defender.hp = 0;
          return checkLethalAndRevive(defender, attacker, round, `${attacker.name} 以「${trait.name}」规则即死 ${defender.name}`);
        } else if (check.suppressed) {
          const text = formatQuote(
            'tier_suppress',
            { attacker: attacker.name, defender: defender.name, skill: trait.name, dmg: 0, hits: 1 },
            `【即死失效】${defender.name} 抵抗了「${trait.name}」的规则即死（位格压制）！`,
            rng
          );
          pushLog(round, 'suppress', `${text} [位格压制 ${check.supp}×]`);
          return false;
        } else {
          pushLog(
            round,
            'suppress',
            `【即死失效】${defender.name} 抵抗了「${trait.name}」的规则即死！`
          );
          return false;
        }
      }

      // 7. 封印（如 DISC 抽取）
      if (eff.kind === 'seal') {
        const check = checkHaxVsRes(attacker, defender, skillTier, rng);
        const sealable = defender.traits.filter((t) => t.type !== '常驻被动');
        if (check.success && sealable.length > 0) {
          const picked = sealable[Math.floor(rng() * sealable.length)];
          defender.sealedTraits[picked._idx] = Number(eff.sealRounds || 3);
          pushLog(
            round,
            'hax',
            `【能力封印】${attacker.name} 发动「${trait.name}」，将 ${defender.name} 的「${picked.name}」封印 ${eff.sealRounds || 3} 回合！`
          );
        } else {
          pushLog(round, 'info', `【封印落空】${attacker.name} 的「${trait.name}」未能封印 ${defender.name} 的招式！`);
        }
        return false;
      }

      // 8. 常规/穿透/多段伤害结算
      const atkStats = getEffectiveStats(attacker, defender, null);
      const defStats = getEffectiveStats(defender, attacker, skillTags);

      // 闪避判定（范围洗地 / 领域必中 / 时停 绕过闪避）
      const isAoe = trait.attackForm === '范围洗地';
      const isGuaranteed = Boolean(
        eOpts.guaranteedHit || eff.guaranteedHit || (attacker.domain && attacker.domain.guaranteedHit)
      );

      // 预知机制（precognition）：无视速度差 ΔV 强制预判闪避，并可打断多动连击
      if (!isAoe && !isGuaranteed) {
        const precTraits = getPassiveTraits(defender, 'precognition');
        for (const prec of precTraits) {
          const pe = prec.effect || {};
          const rawRate = bounded(pe.preDodgeRate, 0.5, 0, 0.95);
          const supp = RULES.getSuppressionFactor(attacker.tier, prec.powerTier || defender.tier);
          const effectiveRate = rawRate * supp;
          if (effectiveRate > 0 && rng() < effectiveRate) {
            const interrupt = Boolean(pe.interruptBlitz);
            if (interrupt) eOpts.interrupted = true;
            pushLog(
              round,
              'dodge',
              `【${prec.name}】提前看穿弹道，侧身躲过 ${attacker.name} 的「${trait.name}」${interrupt ? '并强行打断连击' : ''}！[预判闪避 ${Math.round(effectiveRate * 100)}%${supp < 1 ? `, 位格压制 ${supp}×` : ''}]`
            );
            return false;
          }
        }
      }

      const spdAdvDef = RULES.getSpeedAdvantage(defStats.spd, atkStats.spd);
      const totalDodge = Math.min(0.95, spdAdvDef.dodgeRate + getDodgeBonus(defender));

      if (!isAoe && !isGuaranteed && totalDodge > 0 && rng() < totalDodge) {
        const text = formatQuote(
          'dodge_miss',
          { attacker: attacker.name, defender: defender.name, skill: trait.name, dmg: 0, hits: 1 },
          `【极速闪避】${defender.name} 完美躲开了 ${attacker.name} 的「${trait.name}」！`,
          rng
        );
        pushLog(round, 'dodge', `${text} [闪避率 ${Math.round(totalDodge * 100)}%]`);
        return false;
      }

      // 不可侵判定（无突破标签、非领域必中、无能力抹消，且 ATK <= DEF + 宽限 -> 强制 0 伤害；若为反射上位则反弹伤害）
      const invincibleTrait = getPassiveTraits(defender, 'invincible')[0];
      if (invincibleTrait) {
        const attackerNullifiesInv = canNullifyTrait(attacker, invincibleTrait);
        const bypassTags = (invincibleTrait.effect && invincibleTrait.effect.bypassTags) || ['时空', '因果/概念'];
        const hasBypass = hasTagOverlap(skillTags, bypassTags);
        const reflectRatio = Number((invincibleTrait.effect && invincibleTrait.effect.reflectRatio) || 0);
        const invGrace = reflectRatio > 0 ? 0.35 : 0.16;
        const rawDeltaL = Number((atkStats.atk - defStats.def).toFixed(3));
        if (!attackerNullifiesInv && !hasBypass && !isGuaranteed && atkStats.atk <= defStats.def + invGrace) {
          const preZeroDmg = Math.max(
            1,
            Math.round(
              24 *
                Math.pow(2.2, Math.max(-10, Math.min(10, rawDeltaL))) *
                Number(eff.mult || 1.0) *
                Math.max(1, Number(eff.hits || 1))
            )
          );
          if (reflectRatio > 0) {
            const reflectDmg = Math.max(1, Math.round(preZeroDmg * reflectRatio));
            attacker.hp = Math.max(0, attacker.hp - reflectDmg);
            pushLog(
              round,
              'invincible',
              `【矢量反射·反伤】${defender.name} 的「${invincibleTrait.name}」逆转来袭矢量，伤害归0并将 ${reflectDmg} 点伤害反弹给 ${attacker.name}！ [ATK ${atkStats.atk} <= DEF ${defStats.def}+${invGrace}, 剩余HP: ${attacker.hp}/${attacker.maxHp}]`
            );
            if (attacker.hp <= 0) {
              checkLethalAndRevive(
                attacker,
                defender,
                round,
                `${defender.name} 以「${invincibleTrait.name}」反弹击败 ${attacker.name}`,
                eOpts.defeats
              );
            }
          } else {
            const text = formatQuote(
              'invincible_zero',
              { attacker: attacker.name, defender: defender.name, skill: trait.name, dmg: preZeroDmg, hits: 1 },
              `【不可侵·0伤害】${attacker.name} 的「${trait.name}」被 ${defender.name} 的「${invincibleTrait.name}」完全隔绝！`,
              rng
            );
            pushLog(
              round,
              'invincible',
              `${text} [ATK ${atkStats.atk} <= DEF ${defStats.def}+${invGrace}, 非必中无穿透, 伤害归0]`
            );
          }
          return false;
        }
        if (attackerNullifiesInv) {
          const text = formatQuote(
            'nullify_break',
            { attacker: attacker.name, defender: defender.name, skill: attackerNullifiesInv.name, dmg: 0, hits: 1 },
            `【破除不可侵】${attacker.name} 的「${attackerNullifiesInv.name}」强行击穿了 ${defender.name} 的「${invincibleTrait.name}」！`,
            rng
          );
          pushLog(round, 'hax', `${text} [破除 ${invincibleTrait.name}]`);
        }
      }

      // 计算有效攻防对数差 ΔL
      const ignoreDefL = Number(eff.ignoreDefL || 0);
      const effectiveDefL = defStats.def - ignoreDefL;
      const deltaL = Number((atkStats.atk - effectiveDefL).toFixed(3));

      // 基础线性伤害 = 24 * 2.2^ΔL
      const baseDmg = 24 * Math.pow(2.2, Math.max(-10, Math.min(10, deltaL)));

      // 技巧乘区 & 暴击
      const tecMetrics = RULES.getTechniqueMetrics(atkStats.tec, defStats.tec, attacker.tier, defender.tier);
      const critChance = Math.min(0.75, tecMetrics.critRate + Number(eff.critBonus || 0));
      const isCrit = rng() < critChance;
      const critMult = isCrit ? 1.5 : 1.0;

      // 速度伤害乘区
      const spdAdvAtk = RULES.getSpeedAdvantage(atkStats.spd, defStats.spd);
      const spdMult = spdAdvAtk.dmgMult;

      // 多段与倍率
      const hits = Math.max(1, Number(eff.hits || 1));
      const skillMult = Number(eff.mult || 1.0);
      const defendMult = defender.defending ? 0.5 : 1.0;
      const reduceMult = (1 - defStats.dmgReducePct) * defendMult;

      const rawTotal = baseDmg * tecMetrics.tecMult * spdMult * critMult * skillMult * hits * reduceMult;
      let finalDmg = Math.max(1, Math.round(rawTotal));

      // 秒杀线判定：最终伤害 >= 守方当前HP × 1.8 或 ΔL >= 1.8
      const isOneShot = finalDmg >= defender.hp * 1.8 || deltaL >= 1.8;
      if (isOneShot) {
        finalDmg = Math.max(finalDmg, defender.hp);
      }

      defender.hp = Math.max(0, defender.hp - finalDmg);

      const anchorNotes = [
        `ΔL=${deltaL >= 0 ? '+' : ''}${deltaL}`,
        isAoe ? '范围洗地' : '',
        isGuaranteed ? '必中' : '',
        isCrit ? '暴击×1.5' : '',
        hits > 1 ? `${hits}段` : '',
        defender.defending ? '防御减伤50%' : '',
        `技巧×${tecMetrics.tecMult}`,
        spdMult > 1 ? `速攻×${spdMult}` : '',
        `伤害 ${finalDmg}`,
        `剩余HP: ${defender.hp}/${defender.maxHp}`
      ]
        .filter(Boolean)
        .join(', ');

      const quoteVars = {
        attacker: attacker.name,
        defender: defender.name,
        skill: trait.name,
        dmg: finalDmg,
        hits
      };

      if (isOneShot) {
        const text = formatQuote(
          'overkill',
          quoteVars,
          `【量级碾压·秒杀】${attacker.name} 施展「${trait.name}」，造成毁灭性伤害 ${finalDmg} 点！`,
          rng
        );
        pushLog(round, 'oneshot', `${text} [${anchorNotes}]`);
      } else if (isCrit) {
        const text = formatQuote(
          'crit_hit',
          quoteVars,
          `${attacker.name} 施展「${trait.name}」暴击，对 ${defender.name} 造成 ${finalDmg} 点伤害！`,
          rng
        );
        pushLog(round, 'attack', `${text} [${anchorNotes}]`);
      } else if (finalDmg === 1) {
        const text = formatQuote(
          'scratch_1',
          quoteVars,
          `${attacker.name} 施展「${trait.name}」，对 ${defender.name} 仅造成保底 1 点刮痧伤害！`,
          rng
        );
        pushLog(round, 'attack', `${text} [${anchorNotes}]`);
      } else {
        const text = formatQuote(
          'normal_hit',
          quoteVars,
          `${attacker.name} 施展「${trait.name}」，对 ${defender.name} 造成 ${finalDmg} 点伤害！`,
          rng
        );
        pushLog(round, 'attack', `${text} [${anchorNotes}]`);
      }

      if (defender.hp <= 0) {
        return checkLethalAndRevive(
          defender,
          attacker,
          round,
          isOneShot
            ? `${attacker.name} 以「${trait.name}」触发【量级碾压·秒杀】击败 ${defender.name}`
            : `${attacker.name} 以「${trait.name}」击败 ${defender.name}`,
          eOpts.defeats
        );
      }

      // 命中附加特效（眩晕、禁疗、减速、持续毒伤）
      const controlSupp = RULES.getSuppressionFactor(defender.tier, skillTier);
      if (eff.stunChance && passesSuppression(controlSupp, rng, eff.stunChance)) {
        defender.stunRounds = Math.max(defender.stunRounds, 1);
        pushLog(round, 'hax', `【命中控制】${defender.name} 被「${trait.name}」震慑眩晕 1 回合！`);
      }
      if (eff.antiHealRounds > 0 && passesSuppression(controlSupp, rng)) {
        defender.antiHealRounds = Math.max(defender.antiHealRounds, Number(eff.antiHealRounds));
        pushLog(round, 'hax', `【禁疗效果】${defender.name} 陷入禁疗 ${eff.antiHealRounds} 回合！`);
      }
      if (eff.spdDebuff > 0 && passesSuppression(controlSupp, rng)) {
        defender.spdDebuff = Math.min(2.0, Number((defender.spdDebuff + Number(eff.spdDebuff)).toFixed(2)));
        pushLog(round, 'hax', `【速度压制】${defender.name} 速度对数降低 ${eff.spdDebuff}！`);
      }
      if (eff.dotDamage > 0) {
        defender.dotEffects.push({ name: trait.name, dmg: Number(eff.dotDamage), remaining: 3 });
        pushLog(round, 'hax', `【持续伤害】${defender.name} 附加「${trait.name}」持续掉血（${eff.dotDamage}/回合）！`);
      }

      return false;
    }

    let currentRound = 0;

    function getBasicAttackTrait(actor) {
      const rawTags =
        actor.card && Array.isArray(actor.card.basicAttackTags) && actor.card.basicAttackTags.length > 0
          ? actor.card.basicAttackTags
          : ['物理'];
      const isMagicOrEnergy = rawTags.includes('异能/术式') || rawTags.includes('能量/气');
      return {
        _idx: -1,
        name: isMagicOrEnergy ? '常规异能攻击/魔法射击' : '常规体术普攻',
        type: '主动招式',
        tags: rawTags.slice(),
        attackForm: '无',
        powerTier: actor.tier,
        staCost: 0,
        cd: 0,
        effect: { kind: 'damage', mult: 1.0 }
      };
    }

    function getP1ActionOptions() {
      const stunned = A.stunRounds > 0;
      const basicTrait = getBasicAttackTrait(A);
      const optionsList = [
        {
          id: 'basic',
          name: basicTrait.name,
          type: '普攻',
          staCost: 0,
          cdLeft: 0,
          sealedLeft: 0,
          disabled: Boolean(winner),
          desc: stunned
            ? '当前处于眩晕状态，点击将跳过本回合'
            : `常规打击 [${basicTrait.tags.join('/')}]（不消耗持久，无冷却）`
        },
        {
          id: 'defend',
          name: '防御 / 蓄力',
          type: '战术',
          staCost: 0,
          cdLeft: 0,
          sealedLeft: 0,
          disabled: Boolean(winner) || stunned,
          desc: '本回合减伤 50% 并额外回复 20 持久（STA），适合硬扛爆发或蓄力反杀'
        }
      ];

      for (const tr of A.traits) {
        if (tr.type === '常驻被动') continue;
        const { cdLeft, sealedLeft, alreadyActive, blocked } = actionStatus(A, tr, currentRound + 1, true);
        const staCost = actionCost(A, tr);
        const disabled = Boolean(winner || blocked);

        optionsList.push({
          id: `trait_${tr._idx}`,
          name: tr.name,
          type: tr.type,
          powerTier: tr.powerTier,
          staCost,
          cdLeft,
          sealedLeft,
          alreadyActive,
          disabled,
          desc: tr.desc || ''
        });
      }
      return optionsList;
    }

    function resolveManualP1Trait(choiceId, round) {
      if (choiceId === 'basic') return getBasicAttackTrait(A);
      const tr = A.traits.find((t) => choiceId === `trait_${t._idx}`);
      const blocked = tr ? actionStatus(A, tr, round).blocked : '无效指令';
      if (!blocked) return tr;
      pushLog(round, 'info', `【行动调整】${A.name} 因${blocked}，改用常规体术普攻。`);
      return getBasicAttackTrait(A);
    }

    /**
     * 推进 1 个回合；p1ChoiceId 为 null/undefined 时由 AI 自动托管 P1
     */
    function stepRound(p1ChoiceId) {
      if (winner || currentRound >= maxRounds) {
        return {
          frame: frames[frames.length - 1],
          finished: true,
          winner,
          reason
        };
      }

      const manual = p1ChoiceId != null;
      if (manual && (typeof p1ChoiceId !== 'string' ||
          !/^(basic|defend|trait_(0|[1-9]\d*))$/.test(p1ChoiceId))) {
        p1ChoiceId = 'invalid';
      }
      currentRound += 1;
      const round = currentRound;
      const roundLogsStart = logs.length;

      // 重置本回合防御姿态
      A.defending = false;
      B.defending = false;

      // 回合开始：冷却递减、自然回气、成长被动(ramp)、再生(regen)
      for (const f of [A, B]) {
        f.sta = Math.min(f.maxSta, f.sta + STA_PER_ROUND);
        for (const k of Object.keys(f.cooldowns)) {
          if (f.cooldowns[k] > 0) f.cooldowns[k] -= 1;
        }
        for (const k of Object.keys(f.sealedTraits)) {
          if (f.sealedTraits[k] > 0) f.sealedTraits[k] -= 1;
          if (f.sealedTraits[k] <= 0) delete f.sealedTraits[k];
        }
        for (const rp of getPassiveTraits(f, 'ramp')) {
          const add = Number((rp.effect && rp.effect.tecPerRound) || 0);
          if (add > 0) f.tecBonus += add;
        }
        for (const rg of getPassiveTraits(f, 'regen')) {
          const pct = Number((rg.effect && rg.effect.healPct) || 0);
          if (pct > 0 && f.hp < f.maxHp) {
            if (f.antiHealRounds > 0) {
              pushLog(round, 'info', `【禁疗生效】${f.name} 处于禁疗状态，「${rg.name}」无法回血！`);
            } else {
              const heal = Math.max(1, Math.round(f.maxHp * pct));
              f.hp = Math.min(f.maxHp, f.hp + heal);
              pushLog(round, 'buff', `【再生恢复】${f.name} 触发「${rg.name}」，回复 ${heal} HP（当前 ${f.hp}/${f.maxHp}）`);
            }
          }
        }
        // 禁疗以实际经过的回合开始恢复阶段计时。
        if (f.antiHealRounds > 0) f.antiHealRounds -= 1;
      }

      // 若 P1 手动选择【防御/蓄力】且未眩晕，立即生效（确保即便后手也能享受到本回合 50% 减伤）
      if (p1ChoiceId === 'defend' && A.stunRounds <= 0) {
        A.defending = true;
        const staGain = Math.min(20, A.maxSta - A.sta);
        A.sta = Math.min(A.maxSta, A.sta + 20);
        pushLog(
          round,
          'buff',
          `【防御/蓄力】${A.name} 稳住阵脚进入防御蓄力姿态，本回合受到伤害减半，额外回复 ${staGain} 持久（当前 STA: ${A.sta}/${A.maxSta}）！`
        );
      }

      // 持续伤害结算
      const dotDefeats = [];
      for (const [victim, killer] of [
        [A, B],
        [B, A]
      ]) {
        if (victim.dotEffects.length > 0) {
          let totalDot = 0;
          victim.dotEffects = victim.dotEffects.filter((d) => {
            totalDot += d.dmg;
            d.remaining -= 1;
            return d.remaining > 0;
          });
          if (totalDot > 0) {
            victim.hp = Math.max(0, victim.hp - totalDot);
            pushLog(
              round,
              'attack',
              `【持续掉血】${victim.name} 受到持续灼烧/毒伤 ${totalDot} 点（剩余 HP: ${victim.hp}/${victim.maxHp}）`
            );
            checkLethalAndRevive(victim, killer, round, `${victim.name} 死于持续伤害`, dotDefeats);
          }
        }
      }
      if (settleDefeats(dotDefeats, round)) {
        pushFrame(round, roundLogsStart);
        return { frame: frames[frames.length - 1], finished: true, winner, reason };
      }

      // 判定先手与多动次数
      const statA = getEffectiveStats(A, B, null);
      const statB = getEffectiveStats(B, A, null);
      const order = statA.spd >= statB.spd ? [A, B] : [B, A];

      for (const actor of order) {
        const target = actor === A ? B : A;
        if (actor.hp <= 0 || target.hp <= 0) break;

        if (actor.stunRounds > 0) {
          actor.stunRounds -= 1;
          pushLog(round, 'info', `【无法行动】${actor.name} 处于眩晕状态，跳过本回合行动！`);
          continue;
        }

        // 若 P1 本回合选择了防御/蓄力，跳过进攻动作
        if (actor === A && p1ChoiceId === 'defend') {
          continue;
        }

        const actorStat = getEffectiveStats(actor, target, null);
        const targetStat = getEffectiveStats(target, actor, null);
        const spdAdv = RULES.getSpeedAdvantage(actorStat.spd, targetStat.spd);
        const actions = spdAdv.actions;

        // 后手行动前重新检查封印、被动反击消耗等本回合变化。
        const manualP1 = actor === A && manual;
        const firstTrait = manualP1 ? resolveManualP1Trait(p1ChoiceId, round) : selectActionTrait(actor, round);
        if (actions > 1) {
          const openSkill = firstTrait.name;
          const text = formatQuote(
            'speed_blitz',
            { attacker: actor.name, defender: target.name, skill: openSkill, dmg: 0, hits: actions },
            `【速度多动】${actor.name}（V=${actorStat.spd}）压制 ${target.name}（V=${targetStat.spd}），本回合获得 ${actions} 次行动！`,
            rng
          );
          pushLog(round, 'speed', `${text} [ΔV=+${spdAdv.deltaV}, ${actions}动]`);
        }

        for (let act = 0; act < actions; act++) {
          if (actor.hp <= 0 || target.hp <= 0) break;
          const chosenTrait = act === 0 ? firstTrait :
            (manualP1 ? getBasicAttackTrait(actor) : selectActionTrait(actor, round));
          const atkOpts = { interrupted: false };
          const ended = executeSingleAttack(actor, target, chosenTrait, round, atkOpts);
          if (ended || atkOpts.interrupted) break;
        }
        if (winner) break;
      }

      if (winner) {
        pushFrame(round, roundLogsStart);
        return { frame: frames[frames.length - 1], finished: true, winner, reason };
      }

      // 先同步到期状态，再处理同一阶段的领域持续斩击与引爆。
      const domainTicks = [];
      const bursts = [];
      for (const [f, opp] of [
        [A, B],
        [B, A]
      ]) {
        if (f.transform) {
          f.transform.remaining -= 1;
          if (f.transform.remaining <= 0) {
            pushLog(round, 'info', `【变身结束】${f.name} 的「${f.transform.name}」持续时间结束。`);
            f.transform = null;
          }
        }
        if (f.domain) {
          const dom = f.domain;
          if (dom.dotMult > 0 && opp.hp > 0) {
            domainTicks.push({ f, opp, dom });
          }
          f.domain.remaining -= 1;
          if (f.domain.remaining <= 0) {
            f.domain = null;
            if (dom.endBurstMult > 0 && opp.hp > 0) {
              bursts.push({ f, opp, dom });
            } else {
              pushLog(round, 'info', `【领域消散】${f.name} 的「${dom.name}」消散。`);
            }
          }
        }
      }
      const burstDefeats = [];
      for (const { f, opp, dom } of domainTicks) {
        if (opp.hp <= 0) continue;
        const tickTrait = {
          _idx: -1,
          name: `${dom.name}·领域追击`,
          tags: dom.tags,
          attackForm: '范围洗地',
          powerTier: dom.powerTier,
          effect: { kind: 'damage', mult: dom.dotMult }
        };
        executeSingleAttack(f, opp, tickTrait, round, {
          freeCast: true, guaranteedHit: true, defeats: burstDefeats
        });
      }
      if (!settleDefeats(burstDefeats, round)) {
        for (const { f, opp, dom } of bursts) {
          if (opp.hp <= 0) continue;
          pushLog(round, 'domain', `【领域终结引爆】${f.name} 的「${dom.name}」迎来终结一击！`);
          const burstTrait = {
            _idx: -1,
            name: `${dom.name}·终结引爆`,
            tags: dom.tags,
            attackForm: '范围洗地',
            powerTier: dom.powerTier,
            effect: { kind: 'damage', mult: dom.endBurstMult }
          };
          executeSingleAttack(f, opp, burstTrait, round, {
            freeCast: true, guaranteedHit: true, defeats: burstDefeats
          });
        }
        settleDefeats(burstDefeats, round);
      }

      // 30 回合上限判定
      if (!winner && round >= maxRounds) {
        const ratioA = A.hp / A.maxHp;
        const ratioB = B.hp / B.maxHp;
        if (ratioA > ratioB) {
          winner = 'left';
          reason = `达到 ${maxRounds} 回合上限，${A.name} 剩余血量比例更高判胜`;
        } else if (ratioB > ratioA) {
          winner = 'right';
          reason = `达到 ${maxRounds} 回合上限，${B.name} 剩余血量比例更高判胜`;
        } else {
          winner = 'draw';
          reason = `达到 ${maxRounds} 回合上限，双方平局`;
        }
        pushLog(maxRounds, 'ko', `【时间到】${reason}！`);
      }

      pushFrame(round, roundLogsStart);
      return {
        frame: frames[frames.length - 1],
        finished: Boolean(winner),
        winner,
        reason
      };
    }

    function getResult() {
      return {
        seed,
        winner,
        reason,
        totalRounds: frames[frames.length - 1].round,
        logs,
        frames,
        summary: {
          left: snapshotFighter(A),
          right: snapshotFighter(B)
        }
      };
    }

    return {
      seed,
      stepRound,
      getP1ActionOptions,
      getResult,
      getState: () => ({
        round: currentRound,
        finished: Boolean(winner),
        winner,
        reason,
        left: snapshotFighter(A),
        right: snapshotFighter(B),
        p1Actions: getP1ActionOptions(),
        logs
      })
    };
  }

  /**
   * 确定性 1v1 自动斗蛐蛐主函数（兼容直接一次性跑完）
   */
  function simulateBattle(cardA, cardB, options) {
    const session = createBattleSession(cardA, cardB, options);
    const maxRounds = NS.RULES.LIMIT_RULES.maxRounds || 30;
    for (let i = 0; i < maxRounds; i++) {
      const res = session.stepRound(null);
      if (res.finished) break;
    }
    return session.getResult();
  }

  NS.ENGINE = {
    createBattleSession,
    simulateBattle
  };
})(typeof window !== 'undefined' ? window : globalThis);
