(function (global) {
  'use strict';

  const NS = (global.PowerScale = global.PowerScale || {});

  const TIERS = {
    T0: { id: 'T0', num: 0, name: 'T0 普通人', vsbw: '10-B', lMin: 1.6, lMax: 2.0, baseCost: 20, color: '#94a3b8' },
    T1: { id: 'T1', num: 1, name: 'T1 强人类/街头', vsbw: '10-A ~ 9-C', lMin: 2.5, lMax: 4.2, baseCost: 60, color: '#38bdf8' },
    T2: { id: 'T2', num: 2, name: 'T2 爆墙级', vsbw: '9-B', lMin: 4.2, lMax: 7.3, baseCost: 130, color: '#34d399' },
    T3: { id: 'T3', num: 3, name: 'T3 爆楼级', vsbw: '9-A ~ 8-C', lMin: 7.3, lMax: 9.9, baseCost: 220, color: '#fbbf24' },
    T4: { id: 'T4', num: 4, name: 'T4 街区级', vsbw: '8-B', lMin: 10.7, lMax: 11.6, baseCost: 340, color: '#f43f5e' },
    // 以下是高位格技能标注用（V1 角色本体上限为 T4，全表硬顶为 T12）
    T5: { id: 'T5', num: 5, name: 'T5 高位格（未开放）', vsbw: '7-C ~ 7-B', lMin: 12.0, lMax: 15.0, baseCost: 170, color: '#c084fc' },
    T6: { id: 'T6', num: 6, name: 'T6 高位格（未开放）', vsbw: '7-A ~ 6-C', lMin: 15.0, lMax: 20.0, baseCost: 220, color: '#a855f7' },
    T7: { id: 'T7', num: 7, name: 'T7 高位格（未开放）', vsbw: '6-A ~ 5-B', lMin: 20.0, lMax: 32.0, baseCost: 260, color: '#8b5cf6' },
    T8: { id: 'T8', num: 8, name: 'T8 高位格（未开放）', vsbw: '4-C ~ 3-B', lMin: 41.0, lMax: 65.0, baseCost: 300, color: '#6366f1' },
    T9: { id: 'T9', num: 9, name: 'T9 高位格（未开放）', vsbw: '3-A ~ 2-B', lMin: 70.0, lMax: 95.0, baseCost: 330, color: '#ec4899' },
    T10: { id: 'T10', num: 10, name: 'T10 高位格（未开放）', vsbw: '2-A ~ High 1-B', lMin: 100.0, lMax: 150.0, baseCost: 360, color: '#f472b6' },
    T11: { id: 'T11', num: 11, name: 'T11 高位格（未开放）', vsbw: '1-C ~ High 1-B+', lMin: 150.0, lMax: 250.0, baseCost: 420, color: '#fb7185' },
    T12: { id: 'T12', num: 12, name: 'T12 终极位格（未开放）', vsbw: '1-A ~ 1-A+', lMin: 250.0, lMax: 999.0, baseCost: 500, color: '#f97316' },
    T15: { id: 'T15', num: 12, name: 'T12+ 兼容映射', vsbw: '1-A+', lMin: 250.0, lMax: 999.0, baseCost: 500, color: '#f97316' }
  };

  const V1_TIER_IDS = ['T0', 'T1', 'T2', 'T3', 'T4'];
  const ALL_POWER_TIER_IDS = ['T0', 'T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8', 'T9', 'T10', 'T11', 'T12'];

  const SOURCE_TAGS = ['物理', '能量/气', '异能/术式', '时空', '因果/概念', '精神/灵魂'];
  const ATTACK_FORMS = ['无', '聚能/穿透', '范围洗地'];
  const TRAIT_TYPES = ['常驻被动', '主动招式', '变身形态', '领域结界'];

  const SPEED_BANDS = [
    { min: 0.0, max: 1.2, label: '常人级' },
    { min: 1.2, max: 2.3, label: '超人/亚音速' },
    { min: 2.3, max: 3.3, label: '子弹/超音速' },
    { min: 3.3, max: 4.8, label: '高超音速' },
    { min: 4.8, max: 7.0, label: '闪电/极高超音速' },
    { min: 7.0, max: 99, label: '光速/超光速+' }
  ];

  const COST_ROOMS = [
    { id: 'free', name: '自由斗蛐蛐（不限 Cost）', limit: Infinity },
    { id: 'street', name: '街头限点房（≤ 160 Cost）', limit: 160 },
    { id: 'wall', name: '爆墙限点房（≤ 210 Cost）', limit: 210 },
    { id: 'building', name: '爆楼限点房（≤ 310 Cost）', limit: 310 },
    { id: 'block', name: '街区巅峰房（≤ 600 Cost）', limit: 600 }
  ];

  const LIMIT_RULES = {
    maxTraits: 5,
    maxV1L: 11.6,
    minV1L: 1.0,
    maxV1Speed: 6.5,
    minV1Speed: 0.5,
    minHP: 50,
    maxHP: 200,
    maxRounds: 30
  };

  function getTierInfo(tierId) {
    return TIERS[tierId] || TIERS.T0;
  }

  function getTierNum(tierId) {
    return getTierInfo(tierId).num;
  }

  function getSpeedLabel(v) {
    const val = Number(v) || 0.8;
    for (const band of SPEED_BANDS) {
      if (val >= band.min && val < band.max) return band.label;
    }
    return '极高超音速';
  }

  /**
   * 跨量级技能压制系数
   * Δ = 受方本体量级 - 技能位格
   * Δ <= 0 -> 1.0 | Δ == 1 -> 0.1 | Δ >= 2 -> 0.001
   */
  function getSuppressionFactor(defenderTierId, skillTierId) {
    const delta = getTierNum(defenderTierId) - getTierNum(skillTierId);
    if (delta <= 0) return 1.0;
    if (delta === 1) return 0.1;
    return 0.001;
  }

  /**
   * 速度差 ΔV = V_攻 - V_守
   * 返回：{ deltaV, dmgMult, actions, dodgeRate }
   */
  function getSpeedAdvantage(vAtk, vDef) {
    const deltaV = Number((vAtk - vDef).toFixed(3));
    if (deltaV <= 0) {
      return { deltaV, dmgMult: 1.0, actions: 1, dodgeRate: 0 };
    }
    if (deltaV < 1.0) {
      return {
        deltaV,
        dmgMult: Number((1.0 + 0.25 * deltaV).toFixed(3)),
        actions: 1,
        dodgeRate: Number((0.20 * deltaV).toFixed(3))
      };
    }
    if (deltaV < 2.0) {
      return {
        deltaV,
        dmgMult: Number((1.25 + 0.25 * (deltaV - 1.0)).toFixed(3)),
        actions: 2,
        dodgeRate: Number((0.25 + 0.25 * (deltaV - 1.0)).toFixed(3))
      };
    }
    if (deltaV < 4.0) {
      return {
        deltaV,
        dmgMult: 1.5,
        actions: 3,
        dodgeRate: Number((0.60 + 0.125 * (deltaV - 2.0)).toFixed(3))
      };
    }
    return {
      deltaV,
      dmgMult: 1.5,
      actions: 5,
      dodgeRate: 0.95
    };
  }

  /**
   * 技巧乘区（A+B 组合）：同级 0.75~1.35，跨 1 个大级以上衰减回 1.0
   * 暴击率：基础 5%，技巧压制最高 25%（跨大级同样衰减）
   */
  function getTechniqueMetrics(atkTec, defTec, atkTierId, defTierId) {
    const tierGap = Math.abs(getTierNum(atkTierId) - getTierNum(defTierId));
    if (tierGap >= 1) {
      return { tecMult: 1.0, critRate: 0.05, decayed: true };
    }
    const ratio = (atkTec + 20) / (defTec + 20);
    const tecMult = Math.max(0.75, Math.min(1.35, Number(ratio.toFixed(3))));
    const tecDiff = Math.max(0, atkTec - defTec);
    const critRate = Math.min(0.25, Number((0.05 + tecDiff * 0.004).toFixed(3)));
    return { tecMult, critRate, decayed: false };
  }

  /**
   * 自动计算卡牌 Cost（构建点数）
   */
  function calculateCost(card) {
    const tierInfo = getTierInfo(card.tier);
    const baseCost = tierInfo.baseCost;

    // 攻防在同档区间内的相对偏移分
    const lSpan = Math.max(0.4, tierInfo.lMax - tierInfo.lMin);
    const atkPos = (card.stats.atk - tierInfo.lMin) / lSpan;
    const defPos = (card.stats.def - tierInfo.lMin) / lSpan;
    const panelScore = Math.round(
      Math.max(-15, Math.min(35, (atkPos - 0.5) * 24)) +
      Math.max(-15, Math.min(35, (defPos - 0.5) * 20))
    );

    // 相对血量分（100为基准，每±10血约±5点）
    const hpScore = Math.round((card.stats.hp - 100) * 0.5);

    // 速度 V + 五维分
    const spdScore = Math.round(Math.max(0, (card.stats.spd - 0.8) * 9));
    const subStatsAvg = (card.stats.sta + card.stats.tec + card.stats.hax + card.stats.res) / 4;
    const subStatsScore = Math.round((subStatsAvg - 40) * 0.45);

    // 词条强度分 & 越级位格附加费
    let traitScore = 0;
    let powerTierTax = 0;
    const traits = Array.isArray(card.traits) ? card.traits : [];
    for (const tr of traits) {
      const kind = tr.effect && tr.effect.kind ? tr.effect.kind : 'damage';
      if (tr.type === '领域结界' || tr.type === '变身形态') {
        traitScore += 45;
      } else if (
        kind === 'invincible' ||
        kind === 'nullify' ||
        kind === 'revive' ||
        kind === 'instant_kill' ||
        kind === 'time_stop' ||
        kind === 'zero_return'
      ) {
        traitScore += 42;
      } else if (tr.type === '常驻被动') {
        traitScore += 22;
      } else {
        traitScore += 16;
      }

      const overTier = Math.max(0, getTierNum(tr.powerTier || card.tier) - tierInfo.num);
      if (overTier > 0) {
        powerTierTax += Math.min(60, overTier * 15);
      }
    }

    // 负面弱点返点（可选 weaknessBonus，负数表示返点）
    const weaknessDiscount = Number(card.weaknessDiscount) || 0;

    const total = Math.max(
      10,
      baseCost + panelScore + hpScore + spdScore + subStatsScore + traitScore + powerTierTax - weaknessDiscount
    );

    return {
      total,
      breakdown: {
        baseCost,
        panelScore,
        hpScore,
        spdScore,
        subStatsScore,
        traitScore,
        powerTierTax,
        weaknessDiscount
      }
    };
  }

  /**
   * 编辑器内置积木预设（含经典动漫原型：超赛、黄金体验镇魂曲等）
   */
  const TRAIT_PRESETS = [
    {
      name: '不可侵',
      type: '常驻被动',
      tags: ['异能/术式', '时空'],
      attackForm: '无',
      powerTier: 'T4',
      staCost: 0,
      cd: 0,
      desc: '无空间突破或能力抹消标签的攻击，若攻方 ATK < 自身 DEF，伤害强制归 0 且不触发命中特效',
      evidence: '无限收敛空间阻隔常规物理与能量接触',
      effect: { kind: 'invincible' }
    },
    {
      name: '幻想杀手（Imagine Breaker）',
      type: '常驻被动',
      tags: ['因果/概念'],
      attackForm: '无',
      powerTier: 'T15',
      staCost: 0,
      cd: 0,
      desc: '免疫并驱散敌方带有 [能量/气]、[异能/术式]、[时空] 标签的攻击、护盾与领域（对纯物理无效）',
      evidence: '寄宿于右手的异能抹消之力，触碰即可将超自然现象归零',
      effect: { kind: 'nullify', nullifyTags: ['能量/气', '异能/术式', '时空'] }
    },
    {
      name: '超级赛亚人（×50 变身）',
      type: '变身形态',
      tags: ['能量/气', '物理'],
      attackForm: '无',
      powerTier: 'T4',
      staCost: 22,
      cd: 5,
      desc: '第 2 回合或血量低于 80% 激活：攻防对数 +1.70（50倍能量）、速度 +1.0，持续 3 回合',
      evidence: '龙珠世界观标志性全方位 50 倍战力增幅变身',
      effect: { kind: 'transform', atkDeltaL: 1.7, defDeltaL: 1.7, spdDeltaV: 1.0, duration: 3, triggerHpBelow: 0.8 }
    },
    {
      name: '黄金体验镇魂曲·动作归零',
      type: '常驻被动',
      tags: ['因果/概念'],
      attackForm: '无',
      powerTier: 'T4',
      staCost: 12,
      cd: 2,
      desc: '街区及以下敌方发动进攻时，将其本次行动强制归零并反击（受跨量级压制）',
      evidence: '将对手的攻击意志与动作归于“零”的因果律反制',
      effect: { kind: 'zero_return', counterMult: 0.85 }
    },
    {
      name: '虚式·茈',
      type: '主动招式',
      tags: ['异能/术式', '能量/气'],
      attackForm: '聚能/穿透',
      powerTier: 'T5',
      staCost: 25,
      cd: 3,
      desc: '高倍率直线湮灭伤害（×2.1）并等效无视 0.6 对数防御',
      evidence: '苍与赫碰撞产生的假想质量直线抹除路径目标',
      effect: { kind: 'damage', mult: 2.1, ignoreDefL: 0.6 }
    },
    {
      name: '无量空处',
      type: '领域结界',
      tags: ['异能/术式', '精神/灵魂'],
      attackForm: '范围洗地',
      powerTier: 'T5',
      staCost: 30,
      cd: 5,
      desc: '必中展开领域 2 回合，检定 HAX vs RES 使敌方眩晕 2 回合',
      evidence: '向目标大脑强行灌输无限重复的感知信息',
      effect: { kind: 'domain', duration: 2, stunRounds: 2, atkBonusL: 0.2 }
    }
  ];

  NS.RULES = {
    TIERS,
    V1_TIER_IDS,
    ALL_POWER_TIER_IDS,
    SOURCE_TAGS,
    ATTACK_FORMS,
    TRAIT_TYPES,
    SPEED_BANDS,
    COST_ROOMS,
    LIMIT_RULES,
    TRAIT_PRESETS,
    getTierInfo,
    getTierNum,
    getSpeedLabel,
    getSuppressionFactor,
    getSpeedAdvantage,
    getTechniqueMetrics,
    calculateCost
  };
})(typeof window !== 'undefined' ? window : globalThis);
