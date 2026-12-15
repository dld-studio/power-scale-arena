(function (global) {
  'use strict';

  const NS = (global.PowerScale = global.PowerScale || {});
  const RULES = NS.RULES;
  const ENGINE = NS.ENGINE;
  const STORAGE = NS.STORAGE;
  const VERSION_STORAGE_KEY = 'powerscale_app_version';
  const DEFAULT_VERSION = 'V1.0.0';

  const state = {
    cards: [],
    picker: {
      side: 'left',
      tier: 'ALL',
      query: '',
      hideOverCost: false
    },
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
    return String(str ?? '')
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
  // 纯本地矢量纹章。卡牌 ID 决定切面、星芒与网点的位置，等级决定外圈刻度。
  const icon = key => `<svg class="ico" aria-hidden="true"><use href="#i-${key}"/></svg>`;
  const badge = tier => `<span class="tier-pill" data-tier="${escapeHtml(tier)}">${escapeHtml(tier)}</span>`;
  const sides = ['left', 'right'];
  const panel = side => $(side + 'FighterPanel');
  let crestId = 0;
  function crest(card, compact = false) {
    let seed = 31;
    for (const ch of card.id + card.name) seed = Math.imul(seed ^ ch.codePointAt(0), 16777619);
    const rand = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
    const id = 'mark' + ++crestId;
    const n = 5 + RULES.getTierNum(card.tier) % 5;
    const points = (r, offset) => Array.from({length:n}, (_,i) => {
      const a = offset + i * 2 * Math.PI / n;
      return [Math.round(r * Math.cos(a)), Math.round(r * Math.sin(a))].join(',');
    }).join(' ');
    const angle = rand() * 2;
    const rays = Array.from({length:compact ? 10 : 48}, (_,i) => {
      const length = 106 + Math.floor(rand()*170);
      const w = 1 + Math.round(rand() * (i%4 ? 4 : 18));
      return `<path transform="rotate(${Math.round(rand()*360)})" opacity=".${2+i%7}" d="M74 -2 ${length} ${-w} 99 ${w/2}Z"/>`;
    }).join('');
    const glyph = escapeHtml(Array.from(card.name.trim())[0] || '?');
    return `<svg class="crest" viewBox="-110 -110 220 220" aria-hidden="true">
      <defs>
        <radialGradient id="${id}g"><stop stop-color="currentColor" stop-opacity=".8"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></radialGradient>
        <pattern id="${id}d" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(22)"><circle cx="2" cy="2" r="1.1" fill="currentColor"/></pattern>
      </defs>
      <circle r="148" fill="url(#${id}g)"/>
      <g fill="currentColor">${rays}</g>
      <g transform="rotate(-22)" fill="currentColor">
        <path d="M-196 -33h180l-78 14h-129zM-154 31H63l-24 5h-220zM-121 58h215L26 79h-202zM24 -63h172l-38 6H-75z"/>
        <path fill="#08111d" d="M-146 -26H52l-98 8h-135zM-134 50h292l-80 10h-231zM87 2h154l-97 13H25z"/>
        <path fill="url(#${id}d)" d="M-210 -110H90v46h-300zM-100 64H190v48h-290z"/>
      </g>
      <g stroke="currentColor" fill="none">
        <circle r="96" stroke-dasharray="48 8 2 7" opacity=".7"/>
        <circle r="88" stroke-width="5" stroke-dasharray="2 7"/>
        <polygon points="${points(104,angle)}" fill="#09121d" fill-opacity=".65" stroke-width="2"/>
        <polygon points="${points(96,angle+.42)}" stroke="#fff" opacity=".55"/>
        <circle r="76" fill="#0a1320" fill-opacity=".66" stroke-width="3" stroke-dasharray="187 8 22 22"/>
        <circle r="70" stroke-dasharray="2 3"/>
        <path d="M-96 0h192M0-96V96" opacity=".35"/>
      </g>
      <g transform="skewX(-10) rotate(-7)" font-size="108" font-weight="1000" font-family="KaiTi,STKaiti,Microsoft YaHei,sans-serif" text-anchor="middle" stroke-linejoin="bevel">
        <text x="-5" y="42" fill="currentColor" stroke="currentColor" stroke-width="6">${glyph}</text>
        <text y="36" fill="#fff" stroke="#fff" stroke-width="2">${glyph}</text>
      </g>
      <path d="M-118 70l91-31-51 23 47-13-67 29zM114-74 47-43 90-60 62-43z" fill="#fff"/>
    </svg>`;
  }

  function renderArenaSelectors() {
    const room = RULES.COST_ROOMS.find(r => r.id === state.arena.roomId);
    const eligible = state.cards.filter(c => RULES.calculateCost(c).total <= room.limit);
    $('poolCount').textContent = state.cards.length;
    for (const [i, side] of sides.entries()) {
      const key = side + 'Id';
      if (!eligible.some(c => c.id === state.arena[key])) state.arena[key] = (eligible[i] || eligible[0])?.id;
      const el = panel(side);
      if (!eligible.length) {
        el.innerHTML = '<p>本房间暂无可用角色</p>';
        continue;
      }
      const card = getCardById(state.arena[key]);
      el.innerHTML = `
        <div class="hero">
          <div class="art">${crest(card)}</div>
          <div class="identity">
            <div class="player-tag">${i ? 'P2' : 'P1'} <span>${i ? 'CPU' : 'PLAYER'}</span></div>
            <button type="button" class="fighter-select" id="arena${i?'Right':'Left'}Select" aria-haspopup="dialog" aria-controls="fighterPickerModal" aria-label="选择${i?'右方 AI':'左方 P1'}角色，目前为${escapeHtml(card.name)}">
              <strong title="${escapeHtml(card.name)}">${escapeHtml(card.name)}</strong>${icon('down')}
            </button>
            <div class="fighter-work">${escapeHtml(card.work)}${card.setName ? ' · '+escapeHtml(card.setName) : ''}</div>
            <div class="fighter-tags">${badge(card.tier)} <span class="cost-pill">COST <b>${RULES.calculateCost(card).total}</b></span></div>
          </div>
        </div>
        <div class="fighter-data">
          ${['hp','sta'].map(key=>`<div class="meter ${key}">
            <b>${key.toUpperCase()}</b>
            <div class="track">${key==='hp'?'<i class="trail"></i>':''}<i class="fill"></i></div>
            <span></span>
          </div>`).join('')}
          <div class="mini-stats">${['atk','def','spd','tec','hax','res'].map((key,k)=>`
            <div><span>${key.toUpperCase()}${k<2?' · L':k===2?' · V':''}</span><strong>${escapeHtml(card.stats[key])}</strong></div>`).join('')}
          </div>
          <div class="condition"><div class="status-tags"></div><button class="inspect" aria-expanded="false">${card.traits.length} 个词条 ${icon('down')}</button></div>
          <div class="traits hidden"><div class="muted">速度档 · ${RULES.getSpeedLabel(card.stats.spd)}</div>${card.traits.map(t=>`<p>${badge(t.powerTier||card.tier)} <b>${escapeHtml(t.name)}</b> ${escapeHtml(t.desc)}</p>`).join('')}</div>
        </div>
        <div class="effects" aria-hidden="true"></div>`;
      el.querySelector('.inspect').onclick = e => {
        const hidden = el.querySelector('.traits').classList.toggle('hidden');
        e.currentTarget.setAttribute('aria-expanded', String(!hidden));
      };
    }
    for (const id of ['btnInstantBattle','btnStepBattle','btnRandomSeed','btnStartManual']) $(id).disabled = !eligible.length;
    resetArena(false);
  }

  function setMeter(side, key, value, max, snap = false) {
    const el = panel(side).querySelector('.' + key);
    const pct = Math.max(0, Math.min(100, value / max * 100)) + '%';
    el.classList.toggle('snap', snap);
    el.querySelectorAll('i').forEach(i=>i.style.width=pct);
    el.querySelector('span').innerHTML = `<b>${Number(value)}</b> / ${Number(max)}`;
  }

  function paintFighters(frame, instant = false) {
    for (const side of sides) {
      const c = getCardById(state.arena[side+'Id']);
      const f = frame ? frame[side] : c.stats;
      setMeter(side,'hp',f.hp,f.maxHp || c.stats.hp,instant);
      setMeter(side,'sta',f.sta,f.maxSta || c.stats.sta,instant);
      const tags = f.statuses || [];
      panel(side).querySelector('.status-tags').innerHTML = tags.length
        ? tags.map(s=>`<span class="status-tag">${escapeHtml(s)}</span>`).join('')
        : f.hp ? '<span class="normal">状态正常</span>' : '<span>已倒下</span>';
      const domain = tags.find(s=>s.startsWith('领域:'));
      aura(side, domain);
    }
  }

  const logLabels = {system:'开幕',attack:'命中',crit:'暴击',oneshot:'秒杀',invincible:'不可侵',hax:'异能',domain:'领域',
    speed:'多动',dodge:'闪避',buff:'增益',suppress:'压制',ko:'终结',info:'状态',heal:'恢复',break:'抹消'};
  function logKind(item) {
    if (item.type === 'attack' && item.text.includes('暴击×')) return 'crit';
    if (/破除 |抹消\]$/.test(item.text)) return 'break';
    if (/回复至 |【再生恢复】/.test(item.text)) return 'heal';
    return item.type;
  }
  function appendLogs(items, animate = false) {
    const list = $('battleLogList');
    list.insertAdjacentHTML('beforeend',items.map(item=>{
      const kind = logKind(item);
      return `<div class="log-item log-${kind}${animate?' new':''}"><time>R${String(item.round).padStart(2,'0')}</time><b>${logLabels[kind] || '信息'}</b><div>${escapeHtml(item.text)}</div></div>`;
    }).join(''));
    list.scrollTop = list.scrollHeight;
  }

  // 演出只消费引擎返回的快照与日志，绝不重跑对局或抽取战斗随机数。
  const reduced = global.matchMedia('(prefers-reduced-motion: reduce)');
  let timer = null;
  function aura(side, name) {
    const el = $(side+'Aura');
    if (name) el.dataset.tone = /伏魔|御厨|血|炎/.test(name) ? 'scarlet' : /无量|星|冰/.test(name) ? 'ice' : side;
    el.classList.toggle('active', Boolean(name));
  }

  function clearShow() {
    clearTimeout(timer);
    timer = null;
    $('arenaStage').classList.remove('recoil');
    $('logMeta').textContent = '';
    $('impactLayer').replaceChildren();
    $('arenaResultBanner').classList.add('hidden');
    for (const s of sides) {
      aura(s, null);
      panel(s).classList.remove('won','lost','strike','shake','crush');
      panel(s).querySelector('.effects')?.replaceChildren();
    }
  }

  // 战报模板有攻守倒装和省略主语，按模板中的角色占位符匹配，不能依赖姓名出现顺序。
  function quoteTarget(text, keys, frame) {
    const literal = str => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    for (const key of keys) {
      for (const tpl of NS.QUOTES?.[key] || []) {
        for (const side of sides) {
          const opp = side === 'left' ? 'right' : 'left';
          const re = tpl.split(/(\{\w+\})/).map(part => {
            if (part === '{defender}') return literal(frame[side].name);
            if (part === '{attacker}') return literal(frame[opp].name);
            return part.startsWith('{') ? '.*?' : literal(part);
          }).join('');
          if (new RegExp('^' + re + '$').test(text)) return side;
        }
      }
    }
  }

  function cuesForRound(frame, previous) {
    const hp = {left:previous.left.hp, right:previous.right.hp};
    const cues = [];
    const other = s => s==='left'?'right':'left';
    const owner = kind => sides.find(s=>getCardById(state.arena[s+'Id']).traits.some(t=>t.effect?.kind===kind));
    for (const item of frame.logs) {
      const {text,type} = item;
      const kind = logKind(item);
      const named = sides.find(s=>text.includes('】'+frame[s].name+' ') || text.includes('！'+frame[s].name+' '));
      const quote = text.slice(0,text.lastIndexOf(' ['));
      const damage = text.match(/伤害 ([\d.e+]+), 剩余HP: ([\d.]+)\/([\d.]+)/);
      const dot = text.match(/持续灼烧\/毒伤 ([\d.]+) 点（剩余 HP: ([\d.]+)\/([\d.]+)/);
      const heal = text.match(/(?:回复至 |（当前 )([\d.]+)\/([\d.]+)/);
      const domain = text.match(/^【领域展开】.*? 展开「(.+)」/);
      const cue = {item};
      if (damage || dot) {
        const [,raw,remaining,max] = damage || dot;
        const possible = sides.filter(s=>frame[s].maxHp===+max && Math.abs(Math.max(0,hp[s]-raw)-remaining)<1);
        const keys = type==='oneshot'?['overkill']:kind==='crit'?['crit_hit']:+raw===1?['scratch_1']:['normal_hit'];
        // 同名镜像战无法靠文案区分，优先使用血量轨迹匹配。
        const mirror = frame.left.name===frame.right.name;
        const side = (possible.length===1 && possible[0]) ||
          (!mirror && (dot ? named : quoteTarget(quote,keys,frame))) ||
          possible.find(s=>frame[s].hp===+remaining) || possible[0] || named;
        if (side) {
          const crit = text.includes('暴击×');
          Object.assign(cue,{side, hp:+remaining, hit:!dot, finish:type==='oneshot',
            style:crit?'crit':+raw===1?'scratch':'damage', label:(crit?'CRIT! ':'')+'−'+raw});
        }
      } else if (heal && named) {
        const gain = +heal[1]-hp[named];
        Object.assign(cue,{side:named,hp:+heal[1],style:'heal',label:'+'+Math.max(0,gain)});
      } else if (type==='invincible') {
        Object.assign(cue,{side:quoteTarget(quote,['invincible_zero'],frame)||owner('invincible'),style:'guard',label:'0 · 不可侵'});
      } else if (kind==='break') {
        Object.assign(cue,{side:quoteTarget(quote,['nullify_break'],frame)||other(owner('nullify')),style:'shatter',label:text.includes('[破除')?'破盾':'抹消'});
      } else if (domain && named) {
        Object.assign(cue,{side:named,domain:domain[1],style:'expand',label:'领域展开'});
      } else if (type==='dodge') {
        Object.assign(cue,{side:quoteTarget(quote,['dodge_miss'],frame),style:'evade',label:'闪避'});
      } else if (text.startsWith('【规则即死】')) {
        const side = sides.find(s=>text.includes('，'+frame[s].name+' 触发'));
        if (side) Object.assign(cue,{side,hp:0,style:'damage',label:'即死'});
      }
      if (cue.hp != null) hp[cue.side]=cue.hp;
      cues.push(cue);
    }
    // 新增或自定义文案没有可解析的数值时，仍以最终快照补齐净变化。
    for (const s of sides) {
      const delta = frame[s].hp-hp[s];
      if (delta) cues.push({side:s,hp:frame[s].hp,style:delta>0?'heal':'damage',label:delta>0?'+'+delta:String(delta)});
    }
    return cues;
  }

  function pulse(el, cls) {
    el.classList.remove('shake','crush','strike');
    void el.offsetWidth;
    el.classList.add(cls);
  }

  function impact(cue, frame, i) {
    const {side,style,label} = cue;
    const el = panel(side);
    if (cue.domain) aura(side,cue.domain);
    if (cue.hp != null) setMeter(side,'hp',cue.hp,frame[side].maxHp);
    if (style==='crit' || cue.finish) {
      const stage = $('arenaStage');
      stage.classList.remove('recoil');
      void stage.offsetWidth;
      stage.classList.add('recoil');
    }
    if (cue.hit || style==='guard') pulse(panel(side==='left'?'right':'left'),'strike');
    if (style==='damage'||style==='crit'||style==='scratch') pulse(el,style==='crit'||cue.finish?'crush':'shake');
    const fx = document.createElement('div');
    fx.className = 'effect '+style;
    fx.style.setProperty('--lane', i%3-1);
    const number = document.createElement('b');
    number.textContent = label;
    fx.append(number);
    if (style==='shatter' || style==='crit' || style==='damage') {
      for (let j=0;j<12;j++) {
        const shard = document.createElement('i');
        shard.style.setProperty('--angle', j*30+'deg');
        shard.style.setProperty('--length',(j%3*18+52)+'px');
        fx.append(shard);
      }
    }
    el.querySelector('.effects').append(fx);
    fx.onanimationend = e => { if(e.target===fx) fx.remove(); };
    if (cue.finish) {
      $('impactLayer').innerHTML='<div class="finisher"><strong>OVERKILL <span>· 量级碾压</span></strong></div>';
      $('impactLayer').firstChild.onanimationend = e => { if(e.target===e.currentTarget) e.currentTarget.remove(); };
    }
  }

  function present(frame, previous, result, instant, done) {
    const finish = () => {
      timer = null;
      paintFighters(frame,instant || reduced.matches || !previous);
      $('arenaRoundBadge').textContent = frame.round ? '第 '+frame.round+' 回合' : '准备就绪';
      $('logMeta').textContent = '种子 #'+result.seed+' · '+$('battleLogList').childElementCount+' 条战报';
      if (result.winner) {
        const banner = $('arenaResultBanner');
        banner.classList.remove('hidden');
        const draw = result.winner==='draw';
        if (!draw) {
          panel(result.winner).classList.add('won');
          panel(result.winner==='left'?'right':'left').classList.add('lost');
        }
        banner.innerHTML = `<strong>${draw?'DRAW · 平局':(result.winner==='left'?'P1':'P2')+' VICTORY · '+escapeHtml(frame[result.winner].name)+' 胜利'}</strong><span>${escapeHtml(result.reason)}</span>`;
      }
      done();
    };
    if (instant || !previous || reduced.matches) {
      appendLogs(instant ? result.logs : frame.logs);
      finish();
      return;
    }
    $('arenaRoundBadge').textContent = '第 '+frame.round+' 回合';
    const cues = cuesForRound(frame,previous);
    let pos=0, sequence=0;
    const advance = () => {
      while (pos<cues.length) {
        const cue = cues[pos++];
        if (cue.item) appendLogs([cue.item],true);
        if (!cue.side) continue;
        impact(cue,frame,sequence++);
        timer = setTimeout(advance, cue.finish ? 850 : cue.domain ? 440 : 215);
        return;
      }
      finish();
    };
    advance();
  }

  function runBattle(stepMode) {
    const a = state.arena;
    if (!a.leftId || !a.rightId) return;
    clearShow();
    $('battleLogList').replaceChildren();
    const res = ENGINE.simulateBattle(getCardById(a.leftId),getCardById(a.rightId),{salt:a.salt});
    a.battleResult = res;
    a.currentFrameIdx = 0;
    $('btnNextRound').disabled = true;
    if (stepMode) {
      paintFighters(res.frames[0],true);
      appendLogs(res.frames[0].logs);
      void $('arenaStage').offsetWidth;
      nextRound();
    } else {
      a.currentFrameIdx = res.frames.length-1;
      present(res.frames[a.currentFrameIdx],null,res,true,()=>{});
    }
  }

  function nextRound() {
    const a = state.arena;
    const res = a.battleResult;
    if (timer || !res || a.currentFrameIdx >= res.frames.length-1) return;
    $('btnNextRound').disabled = true;
    const i = ++a.currentFrameIdx;
    const last = i===res.frames.length-1;
    present(res.frames[i],res.frames[i-1],last ? res : {seed:res.seed},false,()=>{
      $('btnNextRound').disabled = last;
    });
  }

  function resetArena(newSeed = true) {
    clearShow();
    const a = state.arena;
    if (newSeed) a.salt++;
    a.battleResult = a.manualSession = null;
    a.currentFrameIdx = 0;
    $('btnNextRound').disabled = true;
    $('arenaRoundBadge').textContent = '准备就绪';
    $('battleLogList').replaceChildren();
    $('manualSkillGrid').replaceChildren();
    $('logMeta').textContent = '';
    if (!a.leftId || !a.rightId) return;
    if (a.mode==='manual') {
      a.manualSession = ENGINE.createBattleSession(getCardById(a.leftId),getCardById(a.rightId),{salt:a.salt});
      renderManualState();
    } else paintFighters(null,true);
  }

  function setArenaMode(mode) {
    if (mode===state.arena.mode) return;
    state.arena.mode = mode;
    document.querySelectorAll('#arenaModeSwitch .seg-btn').forEach(btn=>{
      const active = btn.dataset.mode===mode;
      btn.classList.toggle('active',active);
      btn.setAttribute('aria-pressed',String(active));
    });
    $('autoActionBtns').classList.toggle('hidden',mode==='manual');
    $('manualSkillBar').classList.toggle('hidden',mode!=='manual');
    resetArena();
  }

  function renderManualState() {
    const session = state.arena.manualSession;
    const st = session.getState();
    const frames = session.getResult().frames;
    $('manualSkillGrid').querySelectorAll('button').forEach(btn=>btn.disabled=true);
    $('manualTurnHint').textContent = '回合结算中…';
    present(frames[frames.length-1],frames[frames.length-2],{...st,seed:session.seed},false,()=>{
      $('manualP1Name').textContent = st.left.name+' · STA '+st.left.sta+'/'+st.left.maxSta;
      $('manualTurnHint').textContent = st.finished ? '对局结束，重置后可再战' :
        st.left.statuses.some(s=>s.startsWith('眩晕')) ? '眩晕中，点击普攻跳过本回合' : '首动由你选择，多动时自动追加普攻';
      $('manualSkillGrid').innerHTML = st.p1Actions.map(act=>{
        const [kind,symbol] = act.id==='defend'?['defend','shield']:act.id==='basic'?['basic','arena']:
          act.type==='领域结界'?['domain','domain']:act.type==='变身形态'?['transform','spark']:['active','bolt'];
        const lock = act.sealedLeft ? '封印 '+act.sealedLeft+'T' : act.cdLeft ? 'CD '+act.cdLeft+'T' :
          act.alreadyActive ? '生效中' : '';
        return `<button class="skill-btn skill-${kind}" data-p1-choice="${escapeHtml(act.id)}" ${act.disabled?'disabled':''} title="${escapeHtml(act.desc)}">
          <span class="skill-caption">${icon(symbol)}${escapeHtml(act.type)} ${act.powerTier ? badge(act.powerTier):''}</span>
          <strong>${escapeHtml(act.name)}</strong>
          <span class="skill-cost">${kind==='defend'?'+20 STA':'STA '+act.staCost}</span>
          <span class="skill-desc">${escapeHtml(act.desc)}</span>
          ${lock?`<span class="lock">${escapeHtml(lock)}</span>`:''}</button>`;
      }).join('');
    });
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
        const cost = RULES.calculateCost(c).total;
        return `
        <article class="roster-card card-box" data-tier="${escapeHtml(c.tier)}">
          <div class="fighter-head">
            <div class="emblem">${crest(c,true)}</div>
            <div><strong>${escapeHtml(c.name)}${c._isCustom?' · 自制':''}</strong><div class="fighter-work">${escapeHtml(c.work)}</div></div>
            <div class="rank">${badge(c.tier)} <span class="cost-pill">COST ${cost}</span></div>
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
              <div class="trait-chip-title">${escapeHtml(t.name)} <span class="muted">${escapeHtml(t.type)} ${badge(t.powerTier||c.tier)}</span></div>
              <div class="trait-chip-meta">${escapeHtml((t.tags||[]).join(' / '))}${t.attackForm !== '无' ? ` · ${escapeHtml(t.attackForm)}` : ''}</div>
              <div class="trait-chip-desc">${escapeHtml(t.desc)}</div>
            </div>`
            )
            .join('')}
          <div class="btn-group" style="margin-top:auto;padding-top:6px;">
            <button class="btn btn-secondary" data-action="edit" data-id="${escapeHtml(c.id)}">载入编辑器</button>
            <button class="btn btn-ghost" data-action="left" data-id="${escapeHtml(c.id)}">派往 P1</button>
            <button class="btn btn-ghost" data-action="right" data-id="${escapeHtml(c.id)}">派往 P2</button>
          </div>
        </article>`;
      })
      .join('') || '<p class="muted">没有符合全部筛选条件的角色</p>';
  }

  // ==================== EDITOR ====================
  // 保留文本框作为离线兜底。导出和文件保存分两步，确保浏览器下载仍由点击触发。
  async function downloadJson() {
    const text = $('edJsonArea').value.trim();
    try {
      const parsed = JSON.parse(text);
      const name = (Array.isArray(parsed) ? 'arena-roster' : 'arena-card') + '.json';
      const cap = global.Capacitor;
      if (cap?.getPlatform?.() === 'android') {
        const { saved } = await cap.nativePromise('ArenaFiles', 'saveJson', { name, text });
        showEditorMessage(saved ? 'JSON 文件已保存。' : '已取消保存。');
        return;
      }
      const blob = new Blob([text], { type: 'application/json;charset=utf-8' });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = name;
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(link.href), 30000);
      showEditorMessage('已请求下载。若浏览器拦截下载，可复制 JSON。');
    } catch (err) {
      showEditorMessage(text ? '保存失败，可复制 JSON。' + err.message : '请先导出或粘贴 JSON。');
    }
  }

  function showEditorMessage(message) {
    $('edStatusMsg').textContent = message;
    if (global.matchMedia('(max-width:1000px)').matches) {
      $('edJsonArea').scrollIntoView({ block: 'center', behavior: reduced.matches ? 'instant' : 'smooth' });
    }
  }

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
    const room = RULES.COST_ROOMS.find((r) => Number.isFinite(r.limit) && res.total <= r.limit) || RULES.COST_ROOMS[0];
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
      if (input.classList.contains('hidden')) return;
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
    return () => finishEdit(false);
  }

  // ==================== INIT ====================
  async function init() {
    const cancelVersionEdit = initVersionBadge();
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
    $('btnStartManual').addEventListener('click', () => resetArena());
    $('manualSkillGrid').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-p1-choice]');
      if (timer || !btn || btn.disabled || !state.arena.manualSession) return;
      state.arena.manualSession.stepRound(btn.dataset.p1Choice);
      renderManualState();
    });

    $('arenaRoomSelect').addEventListener('change', (e) => {
      state.arena.roomId = e.target.value;
      renderArenaSelectors();
    });
    $('btnInstantBattle').addEventListener('click', () => runBattle(false));
    $('btnStepBattle').addEventListener('click', () => runBattle(true));
    $('btnNextRound').addEventListener('click', nextRound);
    $('btnRandomSeed').addEventListener('click', () => {
      state.arena.salt += 1;
      runBattle(false);
    });
    $('btnResetArena').addEventListener('click', () => resetArena());

    // 快捷验收对局
    document.querySelectorAll('[data-quick]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const map = {
          gojo_vs_touma: ['gojo_satoru', 'kamijou_touma'],
          t0_vs_t4: ['normal_adult_male', 'gojo_satoru'],
          killua_vs_t800: ['killua_zoldyck', 't800_terminator'],
          sukuna_vs_gojo: ['ryomen_sukuna', 'gojo_satoru'],
          gojo_vs_accelerator: ['gojo_satoru', 'accelerator_early'],
          ichigo_vs_luffy: ['ichigo_arrancar_wangba', 'luffy_enies_lobby_wangba'],
          dabura_vs_mahoraga: ['dabura_modulo_early', 'mahoraga'],
          jotaro_vs_dio: ['kujo_jotaro', 'dio_brando_p3'],
          muzan_vs_yujiro: ['kibutsuji_muzan', 'hanma_yujiro'],
          tooru_vs_spiderman: ['tooru_wou_wangba_t0', 'spider_man'],
          touma_vs_wick: ['kamijou_touma', 'john_wick'],
          touma_vs_kuroko: ['kamijou_touma', 'shirai_kuroko'],
          kazuma_vs_megumin: ['satou_kazuma', 'megumin']
        };
        const pair = map[btn.dataset.quick];
        if (!pair) return;
        state.arena.roomId = 'free';
        $('arenaRoomSelect').value = 'free';
        state.arena.leftId = pair[0];
        state.arena.rightId = pair[1];
        renderArenaSelectors();
        if (state.arena.mode === 'auto') runBattle(false);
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
      showEditorMessage('已将整库角色导出至 JSON 区。');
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
      try {
        syncEditorFormToState();
        const saved = await STORAGE.saveCard(state.editorCard);
        state.cards = await STORAGE.listCards();
        renderArenaSelectors();
        renderRoster();
        showEditorMessage(`已保存「${saved.name}」到本地卡池！`);
      } catch (err) {
        showEditorMessage(`保存失败：${err.message}`);
      }
    });

    $('btnExportCardJson').addEventListener('click', () => {
      syncEditorFormToState();
      $('edJsonArea').value = STORAGE.exportCardJson(state.editorCard);
      showEditorMessage('已导出当前卡牌 JSON。');
    });

    $('btnDownloadJson').addEventListener('click', downloadJson);
    $('btnCopyJson').addEventListener('click', async () => {
      const area = $('edJsonArea');
      if (!area.value.trim()) return showEditorMessage('请先导出或粘贴 JSON。');
      try {
        await navigator.clipboard.writeText(area.value);
        showEditorMessage('JSON 已复制。');
      } catch {
        area.focus();
        area.select();
        showEditorMessage('已选中 JSON，请长按复制或按 Ctrl+C。');
      }
    });
    $('btnReadJson').addEventListener('click', () => $('jsonFile').click());
    $('jsonFile').addEventListener('change', async e => {
      const file = e.target.files[0];
      if (!file) return;
      e.target.value = '';
      try {
        const text = await file.text();
        JSON.parse(text);
        $('edJsonArea').value = text;
        showEditorMessage('已读取文件。确认导入将覆盖本地同 ID 卡牌。');
      } catch (err) {
        showEditorMessage('读取失败：' + err.message);
      }
    });
    $('btnApplyJson').addEventListener('click', () => $('btnImportJson').click());
    $('btnImportJson').addEventListener('click', async () => {
      try {
        const text = $('edJsonArea').value.trim();
        if (!text) {
          showEditorMessage('请先在 JSON 区粘贴卡牌数据。');
          return;
        }
        $('btnImportJson').disabled = $('btnApplyJson').disabled = true;
        const imported = await STORAGE.importJson(text);
        state.cards = await STORAGE.listCards();
        renderArenaSelectors();
        renderRoster();
        if (imported[0]) loadCardIntoEditor(imported[0]);
        showEditorMessage(`成功导入 ${imported.length} 张卡牌至本地卡池！`);
      } catch (err) {
        showEditorMessage(`导入失败：${err.message}`);
      } finally {
        $('btnImportJson').disabled = $('btnApplyJson').disabled = false;
      }
    });

    // ==================== 179人搜索选人弹窗 ====================
    function renderPickerTierTabs() {
      const tabs = ['ALL', ...RULES.V1_TIER_IDS];
      $('pickerTierTabs').innerHTML = tabs
        .map(
          (t) =>
            `<button type="button" class="picker-tier-btn ${state.picker.tier === t ? 'active' : ''}" data-ptier="${t}">${t === 'ALL' ? '全部' : t}</button>`
        )
        .join('');
    }

    function renderFighterPickerGrid() {
      const room = RULES.COST_ROOMS.find((r) => r.id === state.arena.roomId) || RULES.COST_ROOMS[0];
      const currentId = state.arena[state.picker.side + 'Id'];
      const kw = state.picker.query.trim().toLowerCase();

      const items = state.cards
        .map((c) => {
          const cost = RULES.calculateCost(c).total;
          return { card: c, cost, overCost: cost > room.limit };
        })
        .filter(({ card, overCost }) => {
          if (state.picker.tier !== 'ALL' && card.tier !== state.picker.tier) return false;
          if (state.picker.hideOverCost && overCost) return false;
          if (kw) {
            const hay = `${card.name} ${card.work} ${card.setName || ''} ${card.id}`.toLowerCase();
            if (!hay.includes(kw)) return false;
          }
          return true;
        });

      const eligibleCount = items.filter((x) => !x.overCost).length;
      $('pickerRoomBadge').textContent = `当前房间：${room.name}`;
      $('pickerMeta').textContent = `共匹配 ${items.length} 名角色（当前房间可选 ${eligibleCount} 名）`;

      $('pickerGrid').innerHTML = items.length
        ? items
            .map(({ card, cost, overCost }) => {
              const isSelected = card.id === currentId;
              return `
              <button type="button" class="picker-card ${isSelected ? 'selected' : ''} ${overCost ? 'over-cost' : ''}" data-pick-id="${escapeHtml(card.id)}" ${overCost ? 'disabled' : ''}>
                <div class="picker-card-top">
                  ${badge(card.tier)}
                  <span class="cost-pill">${cost} Cost</span>
                </div>
                <div class="picker-card-name" title="${escapeHtml(card.name)}">${escapeHtml(card.name)}</div>
                <div class="picker-card-work" title="${escapeHtml(card.work)}">${escapeHtml(card.work)}${card.setName ? ` · ${escapeHtml(card.setName)}` : ''}</div>
                <div class="picker-card-stats">
                  <span>ATK ${card.stats.atk}</span>
                  <span>DEF ${card.stats.def}</span>
                  <span>SPD ${card.stats.spd}</span>
                  <span>HP ${card.stats.hp}</span>
                </div>
                ${overCost ? '<div class="picker-over-tag">超出当前房间限点</div>' : ''}
              </button>`;
            })
            .join('')
        : '<div class="muted" style="grid-column:1/-1;padding:24px;text-align:center;">未找到匹配的角色，请调整关键词或量级筛选。</div>';
    }

    function closeFighterPicker() {
      $('fighterPickerModal').classList.add('hidden');
      document.body.classList.remove('picker-open');
      document.querySelectorAll('header,main').forEach(el => el.inert = false);
      panel(state.picker.side).querySelector('.fighter-select')?.focus({preventScroll:true});
    }

    function openFighterPicker(side) {
      state.picker.side = side;
      state.picker.query = '';
      state.picker.tier = 'ALL';
      $('pickerSearchInput').value = '';
      $('pickerTitle').textContent = side === 'left' ? '选择左方出战角色 (P1)' : '选择右方出战角色 (P2)';
      renderPickerTierTabs();
      renderFighterPickerGrid();
      $('fighterPickerModal').classList.remove('hidden');
      document.body.classList.add('picker-open');
      document.querySelectorAll('header,main').forEach(el => el.inert = true);
      $('pickerGrid').scrollTop = 0;
      const focus = global.matchMedia('(pointer: coarse)').matches
        ? document.querySelector('.picker-close-btn') : $('pickerSearchInput');
      focus.focus({preventScroll:true});
    }

    for (const side of sides) {
      panel(side).addEventListener('click', e => {
        if (e.target.closest('.fighter-select')) openFighterPicker(side);
      });
    }

    $('fighterPickerModal').addEventListener('click', (e) => {
      if (e.target.closest('[data-picker-close]')) {
        closeFighterPicker();
        return;
      }
      const tierBtn = e.target.closest('[data-ptier]');
      if (tierBtn) {
        state.picker.tier = tierBtn.dataset.ptier;
        renderPickerTierTabs();
        renderFighterPickerGrid();
        return;
      }
      const cardBtn = e.target.closest('[data-pick-id]');
      if (cardBtn && !cardBtn.disabled) {
        const key = state.picker.side + 'Id';
        state.arena[key] = cardBtn.dataset.pickId;
        closeFighterPicker();
        renderArenaSelectors();
        panel(state.picker.side).querySelector('.fighter-select')?.focus({preventScroll:true});
      }
    });

    $('pickerSearchInput').addEventListener('input', (e) => {
      state.picker.query = e.target.value;
      renderFighterPickerGrid();
    });

    $('pickerHideOverCost').addEventListener('change', (e) => {
      state.picker.hideOverCost = e.target.checked;
      renderFighterPickerGrid();
    });

    // Android 的系统返回键与桌面 Escape 共用相同的关闭顺序。
    NS.dismissOverlay = () => {
      if (!$('fighterPickerModal').classList.contains('hidden')) {
        closeFighterPicker();
        return true;
      }
      if (!$('appVersionInput').classList.contains('hidden')) {
        cancelVersionEdit();
        return true;
      }
      if ($('tab-editor').classList.contains('active') && $('edStatusMsg').textContent) {
        $('edStatusMsg').textContent = '';
        return true;
      }
      const expanded = document.querySelector('#tab-arena.active .inspect[aria-expanded=true]');
      if (expanded) expanded.click();
      return Boolean(expanded);
    };
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && NS.dismissOverlay()) e.preventDefault();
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
