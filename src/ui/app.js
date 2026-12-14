(function (global) {
  'use strict';

  const NS = (global.PowerScale = global.PowerScale || {});
  const RULES = NS.RULES;
  const ENGINE = NS.ENGINE;
  const STORAGE = NS.STORAGE;
  const VERSION_STORAGE_KEY = 'powerscale_app_version';
  const DEFAULT_VERSION = 'V1.7';

  const state = {
    cards: [],
    arena: {
      mode: 'auto',
      roomId: 'free',
      leftId: 'gojo_satoru',
      rightId: 'kamijou_touma',
      salt: 1,
      battleResult: null,
      currentFrameIdx: 0,
      manualSession: null
    },
    editorCard: null
  };

  function $(id) {
    return document.getElementById(id);
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getCardById(id) {
    return state.cards.find((c) => c.id === id) || state.cards[0];
  }

  function createBlankCard() {
    return {
      id: `custom_${Date.now().toString(36)}`,
      name: '新自制角色',
      work: '原创/DIY',
      tier: 'T3',
      isHuman: true,
      tierEvidence: '在此填写原作量级表现依据',
      dcNote: '在此填写 AP/DC 分离说明',
      setName: '',
      avatar: '',
      basicAttackTags: ['物理'],
      weaknessDiscount: 0,
      stats: { atk: 8.5, def: 8.5, hp: 110, spd: 3.0, sta: 80, tec: 75, hax: 60, res: 65 },
      traits: []
    };
  }

  // ==================== TAB SWITCHING ====================
  function switchTab(tabName) {
    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === tabName);
    });
    document.querySelectorAll('.tab-panel').forEach((panel) => {
      panel.classList.toggle('active', panel.id === `tab-${tabName}`);
    });
  }

  // ==================== ARENA ====================
  function renderArenaSelectors() {
    const room = RULES.COST_ROOMS.find((r) => r.id === state.arena.roomId) || RULES.COST_ROOMS[0];
    const eligible = state.cards.filter((c) => RULES.calculateCost(c).total <= room.limit);

    const buildOptions = (selectedId) =>
      eligible
        .map((c) => {
          const cost = RULES.calculateCost(c).total;
          const sel = c.id === selectedId ? 'selected' : '';
          return `<option value="${escapeHtml(c.id)}" ${sel}>[${c.tier}] ${escapeHtml(c.name)} (${cost} Cost)</option>`;
        })
        .join('');

    if (!eligible.some((c) => c.id === state.arena.leftId) && eligible[0]) {
      state.arena.leftId = eligible[0].id;
    }
    if (!eligible.some((c) => c.id === state.arena.rightId) && eligible[1]) {
      state.arena.rightId = eligible[1].id;
    } else if (!eligible.some((c) => c.id === state.arena.rightId) && eligible[0]) {
      state.arena.rightId = eligible[0].id;
    }

    $('arenaLeftSelect').innerHTML = buildOptions(state.arena.leftId);
    $('arenaRightSelect').innerHTML = buildOptions(state.arena.rightId);
    renderArenaFighters(null);
  }

  function renderFighterPanel(elId, card, snap) {
    if (!card) return;
    const tierInfo = RULES.getTierInfo(card.tier);
    const cost = RULES.calculateCost(card).total;
    const hp = snap ? snap.hp : card.stats.hp;
    const maxHp = snap ? snap.maxHp : card.stats.hp;
    const sta = snap ? snap.sta : card.stats.sta;
    const maxSta = snap ? snap.maxSta : card.stats.sta;
    const hpPct = Math.max(0, Math.min(100, Math.round((hp / maxHp) * 100)));
    const staPct = Math.max(0, Math.min(100, Math.round((sta / maxSta) * 100)));
    const statuses = snap ? snap.statuses : [];

    $(elId).innerHTML = `
      <div class="fighter-head">
        <div class="fighter-id-row">
          ${card.avatar ? `<img class="fighter-avatar" src="${escapeHtml(card.avatar)}" alt="${escapeHtml(card.name)}" onerror="this.style.display='none'" />` : ''}
          <div>
            <div class="fighter-name">${escapeHtml(card.name)}</div>
            <div class="fighter-work">${escapeHtml(card.work)}${card.setName ? ` · ${escapeHtml(card.setName)}` : ''}</div>
          </div>
        </div>
        <div style="display:flex;gap:6px;align-items:center;">
          <span class="tier-pill" style="background:${tierInfo.color}">${card.tier}</span>
          <span class="cost-pill">${cost} Cost</span>
        </div>
      </div>

      <div class="bar-wrap">
        <div class="bar-label"><span>HP 相对血量</span><span>${hp} / ${maxHp}</span></div>
        <div class="bar-track"><div class="bar-fill bar-hp" style="width:${hpPct}%"></div></div>
      </div>

      <div class="bar-wrap">
        <div class="bar-label"><span>STA 持久能量</span><span>${sta} / ${maxSta}</span></div>
        <div class="bar-track"><div class="bar-fill bar-sta" style="width:${staPct}%"></div></div>
      </div>

      <div class="status-tags">
        ${statuses.length ? statuses.map((s) => `<span class="status-tag">${escapeHtml(s)}</span>`).join('') : '<span class="muted">状态正常</span>'}
      </div>

      <div class="mini-stats">
        <div><span>ATK (L)</span><strong>${card.stats.atk}</strong></div>
        <div><span>DEF (L)</span><strong>${card.stats.def}</strong></div>
        <div><span>SPD (V)</span><strong>${card.stats.spd}</strong></div>
        <div><span>TEC</span><strong>${card.stats.tec}</strong></div>
        <div><span>HAX</span><strong>${card.stats.hax}</strong></div>
        <div><span>RES</span><strong>${card.stats.res}</strong></div>
        <div><span>词条数</span><strong>${card.traits.length}</strong></div>
        <div><span>速度档</span><strong>${RULES.getSpeedLabel(card.stats.spd).slice(0, 4)}</strong></div>
      </div>
    `;
  }

  function renderArenaFighters(frame) {
    const leftCard = getCardById(state.arena.leftId);
    const rightCard = getCardById(state.arena.rightId);
    renderFighterPanel('leftFighterPanel', leftCard, frame ? frame.left : null);
    renderFighterPanel('rightFighterPanel', rightCard, frame ? frame.right : null);
  }

  function renderBattleLogs(logs) {
    const container = $('battleLogList');
    container.innerHTML = logs
      .map(
        (item) => `
        <div class="log-item log-${escapeHtml(item.type)}">
          <span class="log-round">[R${item.round}]</span>${escapeHtml(item.text)}
        </div>`
      )
      .join('');
    container.scrollTop = container.scrollHeight;
  }

  function runBattle(stepMode) {
    const leftCard = getCardById(state.arena.leftId);
    const rightCard = getCardById(state.arena.rightId);
    if (!leftCard || !rightCard) return;

    const result = ENGINE.simulateBattle(leftCard, rightCard, { salt: state.arena.salt });
    state.arena.battleResult = result;

    if (stepMode) {
      state.arena.currentFrameIdx = 0;
      $('btnNextRound').disabled = result.frames.length <= 1;
      showFrame(0);
    } else {
      state.arena.currentFrameIdx = result.frames.length - 1;
      $('btnNextRound').disabled = true;
      showFrame(state.arena.currentFrameIdx);
    }
  }

  function showFrame(idx) {
    const res = state.arena.battleResult;
    if (!res) return;
    const clamped = Math.max(0, Math.min(res.frames.length - 1, idx));
    state.arena.currentFrameIdx = clamped;
    const frame = res.frames[clamped];

    renderArenaFighters(frame);
    $('arenaRoundBadge').textContent = frame.round === 0 ? '对决开幕' : `第 ${frame.round} / ${res.totalRounds} 回合`;

    // 汇总截至当前帧的所有日志
    const visibleLogs = [];
    for (let i = 0; i <= clamped; i++) {
      visibleLogs.push(...res.frames[i].logs);
    }
    renderBattleLogs(visibleLogs);
    $('logMeta').textContent = `种子 #${res.seed} | 已展示 ${visibleLogs.length} 条战报`;

    const isLast = clamped === res.frames.length - 1;
    $('btnNextRound').disabled = isLast;
    const banner = $('arenaResultBanner');
    if (isLast) {
      banner.classList.remove('hidden');
      banner.textContent = res.reason;
    } else {
      banner.classList.add('hidden');
    }
  }

  function resetArena() {
    state.arena.salt += 1;
    state.arena.battleResult = null;
    state.arena.currentFrameIdx = 0;
    $('btnNextRound').disabled = true;
    $('arenaRoundBadge').textContent = '准备就绪';
    $('arenaResultBanner').classList.add('hidden');
    $('arenaResultBanner').textContent = '';
    $('battleLogList').innerHTML = '';
    $('logMeta').textContent = '选择双方角色并开始对局';
    renderArenaFighters(null);
  }

  // ==================== MANUAL P1 MODE ====================
  function setArenaMode(mode) {
    state.arena.mode = mode;
    document.querySelectorAll('#arenaModeSwitch .seg-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.mode === mode);
    });

    const isManual = mode === 'manual';
    $('autoActionBtns').classList.toggle('hidden', isManual);
    $('manualActionBtns').classList.toggle('hidden', !isManual);
    $('manualSkillBar').classList.toggle('hidden', !isManual);
    $('modeHintText').textContent = isManual
      ? '由你亲自操控左方 P1 出招与「防御/蓄力」，右方由 AI 迎战'
      : '双方由 AI 自动决策出招，支持一键出结果或逐回合观战';

    if (isManual) {
      startManualSession();
    }
  }

  function startManualSession() {
    const leftCard = getCardById(state.arena.leftId);
    const rightCard = getCardById(state.arena.rightId);
    if (!leftCard || !rightCard) return;

    state.arena.salt += 1;
    const session = ENGINE.createBattleSession(leftCard, rightCard, { salt: state.arena.salt });
    state.arena.manualSession = session;
    renderManualState();
  }

  function renderManualState() {
    const session = state.arena.manualSession;
    if (!session) return;
    const st = session.getState();

    renderArenaFighters({ left: st.left, right: st.right });
    renderBattleLogs(st.logs);
    $('arenaRoundBadge').textContent = st.round === 0 ? '手动对局开幕' : `第 ${st.round} 回合`;
    $('logMeta').textContent = `手动操控 P1 | 种子 #${session.seed} | 共 ${st.logs.length} 条战报`;
    $('manualP1Name').textContent = `— ${st.left.name} (STA: ${st.left.sta}/${st.left.maxSta})`;

    const banner = $('arenaResultBanner');
    if (st.finished) {
      banner.classList.remove('hidden');
      banner.textContent = st.reason;
      $('manualTurnHint').textContent = '对局已结束，点击上方「开始/重置手动对局」再来一局';
    } else {
      banner.classList.add('hidden');
      $('manualTurnHint').textContent = '点击下方招式或「防御/蓄力」执行下一回合';
    }

    $('manualSkillGrid').innerHTML = st.p1Actions
      .map((act) => {
        const isDefend = act.id === 'defend';
        const badges = [];
        if (act.staCost > 0) badges.push(`STA ${act.staCost}`);
        if (act.cdLeft > 0) badges.push(`CD 剩 ${act.cdLeft}T`);
        if (act.sealedLeft > 0) badges.push(`封印 ${act.sealedLeft}T`);
        if (act.alreadyActive) badges.push('生效中');
        const metaText = [act.type, act.powerTier || '', ...badges].filter(Boolean).join(' · ');

        return `
        <button class="skill-btn ${isDefend ? 'skill-defend' : ''}" data-p1-choice="${escapeHtml(act.id)}" ${act.disabled ? 'disabled' : ''}>
          <div class="skill-btn-head">
            <span>${isDefend ? '🛡️ ' : ''}${escapeHtml(act.name)}</span>
          </div>
          <div class="skill-btn-meta">${escapeHtml(metaText)}</div>
          <div class="skill-btn-desc">${escapeHtml(act.desc)}</div>
        </button>`;
      })
      .join('');
  }

  // ==================== ROSTER ====================
  function renderRoster() {
    const tierFilter = $('rosterTierFilter').value;
    const costLimit = Number($('rosterCostFilter').value);
    const kw = $('rosterSearchInput').value.trim().toLowerCase();

    const filtered = state.cards.filter((c) => {
      if (tierFilter !== 'ALL' && c.tier !== tierFilter) return false;
      if (RULES.calculateCost(c).total > costLimit) return false;
      if (kw) {
        const hay = `${c.name} ${c.work} ${c.setName} ${c.traits.map((t) => t.name).join(' ')}`.toLowerCase();
        if (!hay.includes(kw)) return false;
      }
      return true;
    });

    $('rosterGrid').innerHTML = filtered
      .map((c) => {
        const tierInfo = RULES.getTierInfo(c.tier);
        const cost = RULES.calculateCost(c).total;
        return `
        <div class="roster-card">
          <div class="fighter-head">
            <div class="fighter-id-row">
              ${c.avatar ? `<img class="fighter-avatar" src="${escapeHtml(c.avatar)}" alt="${escapeHtml(c.name)}" onerror="this.style.display='none'" />` : ''}
              <div>
                <div class="fighter-name" style="font-size:16px">${escapeHtml(c.name)} ${c._isCustom ? '<span class="muted">(自制)</span>' : ''}</div>
                <div class="fighter-work">${escapeHtml(c.work)}</div>
              </div>
            </div>
            <div style="display:flex;gap:5px;align-items:center;">
              <span class="tier-pill" style="background:${tierInfo.color}">${c.tier}</span>
              <span class="cost-pill">${cost}</span>
            </div>
          </div>
          <div class="mini-stats">
            <div><span>ATK</span><strong>${c.stats.atk}</strong></div>
            <div><span>DEF</span><strong>${c.stats.def}</strong></div>
            <div><span>HP</span><strong>${c.stats.hp}</strong></div>
            <div><span>SPD</span><strong>${c.stats.spd}</strong></div>
          </div>
          <div class="muted">${escapeHtml(c.tierEvidence)}</div>
          ${c.traits
            .map(
              (t) => `
            <div class="trait-chip">
              <div class="trait-chip-title">${escapeHtml(t.name)} <span class="muted">[${t.type} · ${t.powerTier}]</span></div>
              <div class="trait-chip-meta">${t.tags.join(' / ')}${t.attackForm !== '无' ? ` · ${t.attackForm}` : ''}</div>
              <div class="trait-chip-desc">${escapeHtml(t.desc)}</div>
            </div>`
            )
            .join('')}
          <div class="btn-group" style="margin-top:auto;padding-top:6px;">
            <button class="btn btn-secondary" data-action="edit" data-id="${escapeHtml(c.id)}">✏️ 载入编辑器</button>
            <button class="btn btn-ghost" data-action="left" data-id="${escapeHtml(c.id)}">⬅️ 派往左方</button>
            <button class="btn btn-ghost" data-action="right" data-id="${escapeHtml(c.id)}">➡️ 派往右方</button>
          </div>
        </div>`;
      })
      .join('');
  }

  // ==================== EDITOR ====================
  function loadCardIntoEditor(card) {
    state.editorCard = JSON.parse(JSON.stringify(card));
    const c = state.editorCard;
    $('edId').value = c.id || '';
    $('edName').value = c.name || '';
    $('edWork').value = c.work || '';
    $('edTier').value = c.tier || 'T2';
    $('edSetName').value = c.setName || '';
    $('edAvatar').value = c.avatar || '';
    $('edIsHuman').value = c.isHuman === false ? 'false' : 'true';
    $('edTierEvidence').value = c.tierEvidence || '';
    $('edDcNote').value = c.dcNote || '';

    const activeTags = Array.isArray(c.basicAttackTags) && c.basicAttackTags.length > 0 ? c.basicAttackTags : ['物理'];
    document.querySelectorAll('#edBasicAttackTags input[type="checkbox"]').forEach((cb) => {
      cb.checked = activeTags.includes(cb.value);
    });

    $('edAtk').value = c.stats.atk;
    $('edDef').value = c.stats.def;
    $('edHp').value = c.stats.hp;
    $('edSpd').value = c.stats.spd;
    $('edSta').value = c.stats.sta;
    $('edTec').value = c.stats.tec;
    $('edHax').value = c.stats.hax;
    $('edRes').value = c.stats.res;

    renderEditorTraits();
    updateEditorCost();
  }

  function syncEditorFormToState() {
    const c = state.editorCard;
    c.id = $('edId').value.trim();
    c.name = $('edName').value.trim();
    c.work = $('edWork').value.trim();
    c.tier = $('edTier').value;
    c.setName = $('edSetName').value.trim();
    c.avatar = $('edAvatar').value.trim();
    c.isHuman = $('edIsHuman').value === 'true';
    c.tierEvidence = $('edTierEvidence').value.trim();
    c.dcNote = $('edDcNote').value.trim();

    const checkedTags = Array.from(
      document.querySelectorAll('#edBasicAttackTags input[type="checkbox"]:checked')
    ).map((cb) => cb.value);
    c.basicAttackTags = checkedTags.length > 0 ? checkedTags : ['物理'];

    c.stats = {
      atk: Number($('edAtk').value) || 1.8,
      def: Number($('edDef').value) || 1.8,
      hp: Math.round(Number($('edHp').value) || 100),
      spd: Number($('edSpd').value) || 0.8,
      sta: Math.round(Number($('edSta').value) || 60),
      tec: Math.round(Number($('edTec').value) || 50),
      hax: Math.round(Number($('edHax').value) || 30),
      res: Math.round(Number($('edRes').value) || 40)
    };
    updateEditorCost();
  }

  function updateEditorCost() {
    const res = RULES.calculateCost(state.editorCard);
    $('edCostTotal').textContent = res.total;
    const room = RULES.COST_ROOMS.find((r) => res.total <= r.limit) || RULES.COST_ROOMS[0];
    $('edCostRoomHint').textContent = `适配房间：${room.name}`;

    const b = res.breakdown;
    const rows = [
      ['本体量级基础分', b.baseCost],
      ['攻防区间偏移分', b.panelScore],
      ['相对血量分', b.hpScore],
      ['速度对数分', b.spdScore],
      ['四维综合分', b.subStatsScore],
      ['词条强度分', b.traitScore],
      ['高位格附加税', b.powerTierTax],
      ['弱点返点', -b.weaknessDiscount]
    ];
    $('edCostBreakdown').innerHTML = rows
      .map(([label, val]) => `<li><span>${label}</span><strong>${val >= 0 ? `+${val}` : val}</strong></li>`)
      .join('');
  }

  function renderEditorTraits() {
    const list = state.editorCard.traits || [];
    $('editorTraitsList').innerHTML = list.length
      ? list
          .map(
            (t, idx) => `
        <div class="trait-editor-item" data-tidx="${idx}">
          <div class="box-header" style="margin-bottom:8px;">
            <strong>词条 #${idx + 1}：${escapeHtml(t.name)}</strong>
            <button class="btn btn-danger" data-remove-trait="${idx}">删除</button>
          </div>
          <div class="form-grid">
            <label><span>词条名称</span><input type="text" data-field="name" value="${escapeHtml(t.name)}" /></label>
            <label><span>词条类型</span>
              <select data-field="type">
                ${RULES.TRAIT_TYPES.map((tp) => `<option value="${tp}" ${t.type === tp ? 'selected' : ''}>${tp}</option>`).join('')}
              </select>
            </label>
            <label><span>表现力位格</span>
              <select data-field="powerTier">
                ${RULES.ALL_POWER_TIER_IDS.map((pt) => `<option value="${pt}" ${t.powerTier === pt ? 'selected' : ''}>${pt}</option>`).join('')}
              </select>
            </label>
            <label><span>攻击形态</span>
              <select data-field="attackForm">
                ${RULES.ATTACK_FORMS.map((af) => `<option value="${af}" ${t.attackForm === af ? 'selected' : ''}>${af}</option>`).join('')}
              </select>
            </label>
            <label><span>持久消耗 (staCost)</span><input type="number" data-field="staCost" value="${t.staCost || 0}" min="0" max="100" /></label>
            <label><span>冷却回合 (cd)</span><input type="number" data-field="cd" value="${t.cd || 0}" min="0" max="10" /></label>
            <label class="span-2"><span>机制描述</span><input type="text" data-field="desc" value="${escapeHtml(t.desc || '')}" /></label>
            <label class="span-2"><span>Effect JSON（高级参数）</span><input type="text" data-field="effectJson" value="${escapeHtml(JSON.stringify(t.effect || {}))}" /></label>
          </div>
        </div>`
          )
          .join('')
      : '<div class="muted">当前无词条，请点击上方预设积木或「添加自定义词条」。</div>';
  }

  // ==================== VERSION BADGE ====================
  function updateVersionDisplay(ver, isCustom) {
    const clean = String(ver || '').trim() || DEFAULT_VERSION;
    $('appVersionBadge').textContent = clean;
    document.title = `量级论大乱斗 ${clean} — 1v1 斗蛐蛐与卡牌编辑器`;
    $('appVersionReset').classList.toggle('hidden', !isCustom);
  }

  function applyVersion(ver) {
    const trimmed = String(ver || '').trim();
    if (!trimmed) {
      resetVersion();
      return;
    }
    try {
      if (global.localStorage) {
        global.localStorage.setItem(VERSION_STORAGE_KEY, trimmed);
      }
    } catch (e) {
      // ignore storage errors
    }
    updateVersionDisplay(trimmed, true);
  }

  function resetVersion() {
    try {
      if (global.localStorage) {
        global.localStorage.removeItem(VERSION_STORAGE_KEY);
      }
    } catch (e) {
      // ignore storage errors
    }
    updateVersionDisplay(DEFAULT_VERSION, false);
  }

  function initVersionBadge() {
    let saved = null;
    try {
      if (global.localStorage) {
        saved = global.localStorage.getItem(VERSION_STORAGE_KEY);
      }
    } catch (e) {
      saved = null;
    }
    updateVersionDisplay(saved || DEFAULT_VERSION, Boolean(saved));

    const badge = $('appVersionBadge');
    const input = $('appVersionInput');
    const resetBtn = $('appVersionReset');
    resetBtn.title = `重置为默认版本号 (${DEFAULT_VERSION})`;

    function finishEdit(save) {
      if (save) applyVersion(input.value);
      input.classList.add('hidden');
      badge.classList.remove('hidden');
    }

    badge.addEventListener('click', () => {
      input.value = badge.textContent.trim();
      badge.classList.add('hidden');
      input.classList.remove('hidden');
      input.focus();
      input.select();
    });

    resetBtn.addEventListener('click', () => {
      resetVersion();
    });

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        finishEdit(true);
      } else if (e.key === 'Escape') {
        e.preventDefault();
        finishEdit(false);
      }
    });

    input.addEventListener('blur', () => finishEdit(true));
  }

  // ==================== INIT ====================
  async function init() {
    initVersionBadge();
    state.cards = await STORAGE.listCards();

    // 填充静态下拉选项
    $('arenaRoomSelect').innerHTML = RULES.COST_ROOMS.map(
      (r) => `<option value="${r.id}">${r.name}</option>`
    ).join('');

    $('rosterTierFilter').innerHTML += RULES.V1_TIER_IDS.map(
      (id) => `<option value="${id}">${RULES.getTierInfo(id).name}</option>`
    ).join('');

    $('edTier').innerHTML = RULES.V1_TIER_IDS.map(
      (id) => `<option value="${id}">${RULES.getTierInfo(id).name}</option>`
    ).join('');

    $('edBasicAttackTags').innerHTML = RULES.SOURCE_TAGS.map(
      (tag) => `
      <label class="tag-checkbox-pill">
        <input type="checkbox" value="${escapeHtml(tag)}" />
        <span>${escapeHtml(tag)}</span>
      </label>`
    ).join('');
    $('edBasicAttackTags').addEventListener('change', syncEditorFormToState);

    $('presetButtons').innerHTML = RULES.TRAIT_PRESETS.map(
      (p, i) => `<button class="chip-btn" data-preset="${i}">+ ${escapeHtml(p.name)}</button>`
    ).join('');

    // Tab 切换
    $('mainTabs').addEventListener('click', (e) => {
      const btn = e.target.closest('.tab-btn');
      if (btn) switchTab(btn.dataset.tab);
    });

    // Arena 事件
    $('arenaModeSwitch').addEventListener('click', (e) => {
      const btn = e.target.closest('.seg-btn');
      if (btn) setArenaMode(btn.dataset.mode);
    });
    $('btnStartManual').addEventListener('click', startManualSession);
    $('manualSkillGrid').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-p1-choice]');
      if (!btn || btn.disabled || !state.arena.manualSession) return;
      state.arena.manualSession.stepRound(btn.dataset.p1Choice);
      renderManualState();
    });

    $('arenaRoomSelect').addEventListener('change', (e) => {
      state.arena.roomId = e.target.value;
      renderArenaSelectors();
      if (state.arena.mode === 'manual') startManualSession();
    });
    $('arenaLeftSelect').addEventListener('change', (e) => {
      state.arena.leftId = e.target.value;
      renderArenaFighters(null);
      if (state.arena.mode === 'manual') startManualSession();
    });
    $('arenaRightSelect').addEventListener('change', (e) => {
      state.arena.rightId = e.target.value;
      renderArenaFighters(null);
      if (state.arena.mode === 'manual') startManualSession();
    });
    $('btnInstantBattle').addEventListener('click', () => runBattle(false));
    $('btnStepBattle').addEventListener('click', () => runBattle(true));
    $('btnNextRound').addEventListener('click', () => showFrame(state.arena.currentFrameIdx + 1));
    $('btnRandomSeed').addEventListener('click', () => {
      state.arena.salt += 1;
      runBattle(false);
    });
    $('btnResetArena').addEventListener('click', resetArena);

    // 快捷验收对局
    document.querySelectorAll('[data-quick]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const map = {
          gojo_vs_touma: ['gojo_satoru', 'kamijou_touma'],
          t0_vs_t4: ['normal_adult_male', 'gojo_satoru'],
          killua_vs_t800: ['killua_zoldyck', 't800_terminator'],
          sukuna_vs_gojo: ['ryomen_sukuna', 'gojo_satoru']
        };
        const pair = map[btn.dataset.quick];
        if (!pair) return;
        state.arena.roomId = 'free';
        $('arenaRoomSelect').value = 'free';
        state.arena.leftId = pair[0];
        state.arena.rightId = pair[1];
        renderArenaSelectors();
        if (state.arena.mode === 'manual') {
          startManualSession();
        } else {
          runBattle(false);
        }
      });
    });

    // Roster 筛选与操作
    $('rosterTierFilter').addEventListener('change', renderRoster);
    $('rosterCostFilter').addEventListener('change', renderRoster);
    $('rosterSearchInput').addEventListener('input', renderRoster);
    $('btnExportAllJson').addEventListener('click', async () => {
      const json = await STORAGE.exportAllJson();
      $('edJsonArea').value = json;
      switchTab('editor');
      $('edStatusMsg').textContent = '已将整库 30+ 角色导出至右侧 JSON 区。';
    });

    $('rosterGrid').addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-action]');
      if (!btn) return;
      const card = getCardById(btn.dataset.id);
      if (!card) return;
      if (btn.dataset.action === 'edit') {
        loadCardIntoEditor(card);
        switchTab('editor');
      } else if (btn.dataset.action === 'left') {
        state.arena.roomId = 'free';
        $('arenaRoomSelect').value = 'free';
        state.arena.leftId = card.id;
        renderArenaSelectors();
        switchTab('arena');
      } else if (btn.dataset.action === 'right') {
        state.arena.roomId = 'free';
        $('arenaRoomSelect').value = 'free';
        state.arena.rightId = card.id;
        renderArenaSelectors();
        switchTab('arena');
      }
    });

    // Editor 表单实时更新 Cost
    ['edId', 'edName', 'edWork', 'edTier', 'edSetName', 'edAvatar', 'edIsHuman', 'edTierEvidence', 'edDcNote', 'edAtk', 'edDef', 'edHp', 'edSpd', 'edSta', 'edTec', 'edHax', 'edRes'].forEach(
      (id) => {
        $(id).addEventListener('input', syncEditorFormToState);
        $(id).addEventListener('change', syncEditorFormToState);
      }
    );

    $('presetButtons').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-preset]');
      if (!btn) return;
      if (state.editorCard.traits.length >= RULES.LIMIT_RULES.maxTraits) {
        $('edStatusMsg').textContent = '已达单卡最多 5 个词条上限！';
        return;
      }
      const preset = JSON.parse(JSON.stringify(RULES.TRAIT_PRESETS[Number(btn.dataset.preset)]));
      state.editorCard.traits.push(preset);
      renderEditorTraits();
      updateEditorCost();
    });

    $('btnAddBlankTrait').addEventListener('click', () => {
      if (state.editorCard.traits.length >= RULES.LIMIT_RULES.maxTraits) {
        $('edStatusMsg').textContent = '已达单卡最多 5 个词条上限！';
        return;
      }
      state.editorCard.traits.push({
        name: '自定义招式',
        type: '主动招式',
        tags: ['物理'],
        attackForm: '无',
        powerTier: state.editorCard.tier,
        staCost: 15,
        cd: 2,
        desc: '造成 1.5 倍伤害',
        evidence: '自定义设定',
        effect: { kind: 'damage', mult: 1.5 }
      });
      renderEditorTraits();
      updateEditorCost();
    });

    $('editorTraitsList').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-remove-trait]');
      if (!btn) return;
      state.editorCard.traits.splice(Number(btn.dataset.removeTrait), 1);
      renderEditorTraits();
      updateEditorCost();
    });

    $('editorTraitsList').addEventListener('input', (e) => {
      const item = e.target.closest('.trait-editor-item');
      if (!item) return;
      const idx = Number(item.dataset.tidx);
      const field = e.target.dataset.field;
      const tr = state.editorCard.traits[idx];
      if (!tr || !field) return;

      if (field === 'staCost' || field === 'cd') {
        tr[field] = Math.max(0, Math.round(Number(e.target.value) || 0));
      } else if (field === 'effectJson') {
        try {
          tr.effect = JSON.parse(e.target.value);
          $('edStatusMsg').textContent = '';
        } catch (err) {
          $('edStatusMsg').textContent = 'Effect JSON 格式有误，请检查括号与引号。';
        }
      } else {
        tr[field] = e.target.value;
      }
      updateEditorCost();
    });

    $('btnNewCard').addEventListener('click', () => {
      loadCardIntoEditor(createBlankCard());
      $('edStatusMsg').textContent = '已创建空白卡牌模板。';
    });

    $('btnSaveCard').addEventListener('click', async () => {
      syncEditorFormToState();
      const saved = await STORAGE.saveCard(state.editorCard);
      state.cards = await STORAGE.listCards();
      renderArenaSelectors();
      renderRoster();
      $('edStatusMsg').textContent = `已保存「${saved.name}」到本地卡池！`;
    });

    $('btnExportCardJson').addEventListener('click', () => {
      syncEditorFormToState();
      $('edJsonArea').value = STORAGE.exportCardJson(state.editorCard);
      $('edStatusMsg').textContent = '已导出当前卡牌 JSON。';
    });

    $('btnImportJson').addEventListener('click', async () => {
      try {
        const text = $('edJsonArea').value.trim();
        if (!text) return;
        const imported = await STORAGE.importJson(text);
        state.cards = await STORAGE.listCards();
        renderArenaSelectors();
        renderRoster();
        if (imported[0]) loadCardIntoEditor(imported[0]);
        $('edStatusMsg').textContent = `成功导入 ${imported.length} 张卡牌至本地卡池！`;
      } catch (err) {
        $('edStatusMsg').textContent = `导入失败：${err.message}`;
      }
    });

    // 首次渲染
    renderArenaSelectors();
    renderRoster();
    loadCardIntoEditor(createBlankCard());
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(typeof window !== 'undefined' ? window : globalThis);
