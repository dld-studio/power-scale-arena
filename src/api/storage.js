(function (global) {
  'use strict';

  const NS = (global.PowerScale = global.PowerScale || {});
  const STORAGE_KEY = 'powerscale_v1_custom_cards';

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadCustomMap() {
    try {
      const raw = global.localStorage && global.localStorage.getItem(STORAGE_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch (e) {
      return {};
    }
  }

  function saveCustomMap(map) {
    if (global.localStorage) {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
    }
  }

  function normalizeCard(card) {
    const RULES = NS.RULES;
    const c = deepClone(card);
    c.id = (c.id || `custom_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`).trim();
    c.name = (c.name || '未命名角色').trim();
    c.work = (c.work || '原创/自制').trim();
    c.tier = RULES.V1_TIER_IDS.includes(c.tier) ? c.tier : 'T2';
    c.isHuman = c.isHuman !== false;
    c.tierEvidence = c.tierEvidence || '';
    c.dcNote = c.dcNote || '';
    c.setName = c.setName || '';
    c.avatar = typeof c.avatar === 'string' ? c.avatar.trim() : '';
    const validBasicTags = Array.isArray(c.basicAttackTags)
      ? c.basicAttackTags.filter((t) => RULES.SOURCE_TAGS.includes(t))
      : [];
    c.basicAttackTags = validBasicTags.length > 0 ? validBasicTags : ['物理'];
    c.weaknessDiscount = Math.max(0, Math.min(40, Number(c.weaknessDiscount) || 0));

    const st = c.stats || {};
    c.stats = {
      atk: Math.max(RULES.LIMIT_RULES.minV1L, Math.min(RULES.LIMIT_RULES.maxV1L, Number(st.atk) || 1.8)),
      def: Math.max(RULES.LIMIT_RULES.minV1L, Math.min(RULES.LIMIT_RULES.maxV1L, Number(st.def) || 1.8)),
      hp: Math.max(RULES.LIMIT_RULES.minHP, Math.min(RULES.LIMIT_RULES.maxHP, Math.round(Number(st.hp) || 100))),
      spd: Math.max(RULES.LIMIT_RULES.minV1Speed, Math.min(RULES.LIMIT_RULES.maxV1Speed, Number(st.spd) || 0.8)),
      sta: Math.max(1, Math.min(100, Math.round(Number(st.sta) || 60))),
      tec: Math.max(1, Math.min(100, Math.round(Number(st.tec) || 50))),
      hax: Math.max(1, Math.min(100, Math.round(Number(st.hax) || 30))),
      res: Math.max(1, Math.min(100, Math.round(Number(st.res) || 40)))
    };

    const traits = Array.isArray(c.traits) ? c.traits.slice(0, RULES.LIMIT_RULES.maxTraits) : [];
    c.traits = traits.map((tr) => ({
      name: (tr.name || '未命名词条').trim(),
      type: RULES.TRAIT_TYPES.includes(tr.type) ? tr.type : '主动招式',
      tags: Array.isArray(tr.tags) && tr.tags.length > 0 ? tr.tags : ['物理'],
      attackForm: RULES.ATTACK_FORMS.includes(tr.attackForm) ? tr.attackForm : '无',
      powerTier: RULES.ALL_POWER_TIER_IDS.includes(tr.powerTier) ? tr.powerTier : c.tier,
      staCost: Math.max(0, Math.round(Number(tr.staCost) || 0)),
      cd: Math.max(0, Math.round(Number(tr.cd) || 0)),
      desc: tr.desc || '',
      evidence: tr.evidence || '',
      effect: tr.effect && typeof tr.effect === 'object' ? tr.effect : { kind: 'damage', mult: 1.2 }
    }));

    return c;
  }

  /**
   * 获取完整卡池（内置角色 + 本地自制/覆盖卡牌）
   * 在 http(s) 环境下优先读取独立的 src/data/roster.json，file:// 双击打开时自动回退到 src/data/roster.js
   */
  async function loadBuiltInRoster() {
    if (
      typeof global.fetch === 'function' &&
      global.location &&
      global.location.protocol !== 'file:'
    ) {
      try {
        const res = await global.fetch('src/data/roster.json', { cache: 'no-store' });
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data)) return data;
        }
      } catch (e) {
        // 回退至内置 JS 镜像
      }
    }
    return Array.isArray(NS.ROSTER) ? NS.ROSTER : [];
  }

  async function listCards() {
    const builtIn = await loadBuiltInRoster();
    const customMap = loadCustomMap();
    const merged = [];
    const seen = new Set();

    for (const card of builtIn) {
      if (customMap[card.id]) {
        merged.push({ ...deepClone(customMap[card.id]), _isCustom: true, _overridesBuiltIn: true });
      } else {
        merged.push({ ...deepClone(card), _isCustom: false });
      }
      seen.add(card.id);
    }

    for (const id of Object.keys(customMap)) {
      if (!seen.has(id)) {
        merged.push({ ...deepClone(customMap[id]), _isCustom: true });
      }
    }

    return merged;
  }

  async function saveCard(card) {
    const normalized = normalizeCard(card);
    const customMap = loadCustomMap();
    customMap[normalized.id] = normalized;
    saveCustomMap(customMap);
    return normalized;
  }

  async function deleteCard(id) {
    const customMap = loadCustomMap();
    if (customMap[id]) {
      delete customMap[id];
      saveCustomMap(customMap);
      return true;
    }
    return false;
  }

  function exportCardJson(card) {
    const clean = deepClone(card);
    delete clean._isCustom;
    delete clean._overridesBuiltIn;
    return JSON.stringify(clean, null, 2);
  }

  async function exportAllJson() {
    const all = await listCards();
    const clean = all.map((c) => {
      const copy = deepClone(c);
      delete copy._isCustom;
      delete copy._overridesBuiltIn;
      return copy;
    });
    return JSON.stringify(clean, null, 2);
  }

  async function importJson(jsonText) {
    const parsed = JSON.parse(jsonText);
    const list = Array.isArray(parsed) ? parsed : [parsed];
    // 整库先校验，再一次写入，避免手机上反复序列化及半途失败留下部分覆盖。
    const customMap = loadCustomMap();
    const saved = [];
    for (const item of list) {
      if (!item || typeof item !== 'object' || !item.stats) {
        throw new Error('JSON 格式不符合《量级论大乱斗》标准卡牌 Schema');
      }
      const res = normalizeCard(item);
      customMap[res.id] = res;
      saved.push(res);
    }
    saveCustomMap(customMap);
    return saved;
  }

  // ==================== V2+ 远程扩展占位接口 ====================

  /**
   * 预留：向远程投稿审核服务器提交卡牌（V2 接入 REST API）
   */
  async function submitCardToServer(card, endpoint) {
    return {
      ok: false,
      mode: 'local_stub',
      message: `V1 本地原型模式：已预留远程投稿接口（目标端点：${endpoint || '/api/v1/cards/submit'}），当前请使用 JSON 导出分享。`,
      payload: normalizeCard(card)
    };
  }

  /**
   * 预留：调用 Gemini API + SKILL.md 将自然语言设定一键转为标准 JSON 卡牌
   */
  async function generateCardFromPrompt(promptText, apiKey) {
    return {
      ok: false,
      mode: 'local_stub',
      message: 'V1 本地原型模式：已预留 Gemini API 录卡接口，接入 API Key 后可自动按 SKILL.md 生成标准 JSON。',
      promptPreview: String(promptText || '').slice(0, 80),
      hasKey: Boolean(apiKey)
    };
  }

  NS.STORAGE = {
    listCards,
    saveCard,
    deleteCard,
    normalizeCard,
    exportCardJson,
    exportAllJson,
    importJson,
    submitCardToServer,
    generateCardFromPrompt
  };
})(typeof window !== 'undefined' ? window : globalThis);
