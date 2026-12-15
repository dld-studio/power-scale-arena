(function (global) {
  'use strict';

  const NS = (global.PowerScale = global.PowerScale || {});
  NS.ROSTER = [
  {
    "id": "normal_adult_male",
    "name": "普通成年男性",
    "work": "现实世界",
    "tier": "T0",
    "isHuman": true,
    "tierEvidence": "现实世界健康成年人，单拳动能约 60~80 焦耳，作为全量级基准线",
    "dcNote": "无范围破坏，常规徒手搏击",
    "setName": "",
    "stats": {
      "atk": 1.8,
      "def": 1.8,
      "hp": 100,
      "spd": 0.8,
      "sta": 50,
      "tec": 42,
      "hax": 5,
      "res": 20
    },
    "traits": [
      {
        "name": "全力直拳",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T0",
        "staCost": 10,
        "cd": 2,
        "desc": "朴实无华的全力一击，造成 1.25 倍物理伤害",
        "evidence": "普通人全力挥拳的常规打击表现",
        "effect": {
          "kind": "damage",
          "mult": 1.25
        }
      }
    ]
  },
  {
    "id": "natsuki_subaru",
    "name": "菜月昴",
    "work": "Re：从零开始的异世界生活",
    "tier": "T0",
    "isHuman": true,
    "tierEvidence": "本体为略经锻炼的普通高中生，但持有魔女赐予的时间线回溯权能",
    "dcNote": "本体几乎无破坏力，依赖死亡回归获取情报并规避杀招",
    "setName": "嫉妒魔女权能",
    "stats": {
      "atk": 1.62,
      "def": 1.62,
      "hp": 78,
      "spd": 0.85,
      "sta": 60,
      "tec": 42,
      "hax": 85,
      "res": 65
    },
    "traits": [
      {
        "name": "死亡回归",
        "type": "常驻被动",
        "tags": [
          "时空",
          "因果/概念"
        ],
        "attackForm": "无",
        "powerTier": "T10",
        "staCost": 0,
        "cd": 0,
        "desc": "首次受到致命伤害时回溯时间线，满血复活并获得预知闪避加成",
        "evidence": "死亡后自动回溯至存档点，保留全部敌方招式记忆",
        "effect": {
          "kind": "revive",
          "uses": 1,
          "healRatio": 1,
          "grantEvade": true
        }
      },
      {
        "name": "纱幕（Shamak）",
        "type": "主动招式",
        "tags": [
          "异能/术式"
        ],
        "attackForm": "范围洗地",
        "powerTier": "T1",
        "staCost": 18,
        "cd": 3,
        "desc": "释放黑雾遮蔽视野，造成少量伤害并降低敌方速度对数 0.4",
        "evidence": "阴属性初阶魔法，可短时间剥夺目标视觉与方向感",
        "effect": {
          "kind": "damage",
          "mult": 1.1,
          "spdDebuff": 0.4
        }
      }
    ]
  },
  {
    "id": "yagami_light",
    "name": "夜神月",
    "work": "死亡笔记",
    "tier": "T0",
    "isHuman": true,
    "tierEvidence": "本体为高智商普通大学生，体能处于常人上限，核心战力为规则级笔记本",
    "dcNote": "零物理破坏，纯规则心脏麻痹即死",
    "setName": "死神遗物",
    "stats": {
      "atk": 1.8,
      "def": 1.7,
      "hp": 80,
      "spd": 0.9,
      "sta": 55,
      "tec": 48,
      "hax": 92,
      "res": 55
    },
    "traits": [
      {
        "name": "死亡笔记",
        "type": "主动招式",
        "tags": [
          "因果/概念",
          "精神/灵魂"
        ],
        "attackForm": "无",
        "powerTier": "T4",
        "staCost": 20,
        "cd": 5,
        "desc": "蓄力 2 回合写下真名，对人类目标触发规则即死（受 RES 与高位格压制）",
        "evidence": "名字被写入笔记本的人类将在 40 秒后心脏麻痹死亡",
        "effect": {
          "kind": "instant_kill",
          "chargeRounds": 2,
          "requireHuman": true
        }
      },
      {
        "name": "缜密布局",
        "type": "常驻被动",
        "tags": [
          "精神/灵魂"
        ],
        "attackForm": "无",
        "powerTier": "T0",
        "staCost": 0,
        "cd": 0,
        "desc": "每回合洞察对手习惯，技巧 +4 并免疫精神类控制",
        "evidence": "在高压心理博弈中始终保持冷静与精密算计",
        "effect": {
          "kind": "ramp",
          "tecPerRound": 4
        }
      }
    ]
  },
  {
    "id": "asagami_fujino",
    "name": "浅上藤乃",
    "work": "空之境界",
    "tier": "T0",
    "isHuman": true,
    "tierEvidence": "肉身仅为无痛觉的柔弱女高中生，但扭曲之魔眼具备极高穿透与爆楼级破坏力",
    "dcNote": "视线锁定即可扭曲跨海大桥钢缆与建筑承重结构",
    "setName": "扭曲之魔眼",
    "basicAttackTags": [
      "异能/术式",
      "能量/气"
    ],
    "stats": {
      "atk": 2,
      "def": 1.7,
      "hp": 74,
      "spd": 0.85,
      "sta": 58,
      "tec": 40,
      "hax": 88,
      "res": 45
    },
    "traits": [
      {
        "name": "扭曲之魔眼",
        "type": "主动招式",
        "tags": [
          "异能/术式",
          "时空"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T3",
        "staCost": 22,
        "cd": 2,
        "desc": "以左右旋扭曲力强行绞断目标，造成 1.35 倍伤害并无视 0.45 对数防御",
        "evidence": "无视常规护甲直接扭断大桥钢骨与人体骨骼",
        "effect": {
          "kind": "damage",
          "mult": 1.35,
          "ignoreDefL": 0.45
        }
      }
    ]
  },
  {
    "id": "kamijou_touma",
    "name": "上条当麻",
    "work": "魔法禁书目录",
    "tier": "T1",
    "isHuman": true,
    "tierEvidence": "本体为体能略强于普通高中生的强人类，但右手具备魔神级异能抹消位格",
    "dcNote": "无物理范围破坏，依赖贴身格斗与机制反制",
    "setName": "",
    "stats": {
      "atk": 3,
      "def": 2.85,
      "hp": 116,
      "spd": 2.35,
      "sta": 84,
      "tec": 68,
      "hax": 99,
      "res": 95
    },
    "traits": [
      {
        "name": "幻想杀手（Imagine Breaker）",
        "type": "常驻被动",
        "tags": [
          "因果/概念"
        ],
        "attackForm": "无",
        "powerTier": "T15",
        "staCost": 0,
        "cd": 0,
        "desc": "免疫并驱散敌方带有 [能量/气]、[异能/术式]、[时空]、[因果/概念] 标签的攻击、护盾与领域（对纯物理无效）",
        "evidence": "寄宿于右手的异能抹消之力，触碰即可将超自然现象归零",
        "effect": {
          "kind": "nullify",
          "nullifyTags": [
            "能量/气",
            "异能/术式",
            "时空",
            "因果/概念"
          ]
        }
      },
      {
        "name": "前兆感知",
        "type": "常驻被动",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T4",
        "staCost": 0,
        "cd": 0,
        "desc": "长期与异能者搏杀练就的无意识肌肉规避，无视速度差触发 72% 预判闪避并打断敌方连击",
        "evidence": "可凭直觉提前规避超高速异能投射物",
        "effect": {
          "kind": "precognition",
          "preDodgeRate": 0.72,
          "interruptBlitz": true
        }
      },
      {
        "name": "把你那无聊的幻想给打碎",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T1",
        "staCost": 14,
        "cd": 2,
        "desc": "招牌右手直拳，造成 1.4 倍物理伤害并附带 15% 额外暴击率",
        "evidence": "近身瓦解异能后以朴实重拳击倒对手",
        "effect": {
          "kind": "damage",
          "mult": 1.4,
          "critBonus": 0.15
        }
      }
    ]
  },
  {
    "id": "john_wick",
    "name": "约翰·威克",
    "work": "疾速追杀",
    "tier": "T1",
    "isHuman": true,
    "tierEvidence": "顶级职业杀手，精通枪斗术与防弹西装防御，处于街头热兵器顶级水准",
    "dcNote": "单体精准枪械击杀与近身柔术",
    "setName": "大陆酒店装备",
    "stats": {
      "atk": 3.8,
      "def": 3.45,
      "hp": 114,
      "spd": 2.6,
      "sta": 82,
      "tec": 94,
      "hax": 15,
      "res": 60
    },
    "traits": [
      {
        "name": "枪斗术连射",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T1",
        "staCost": 16,
        "cd": 2,
        "desc": "两段精准爆头点射，每段 0.8 倍伤害、无视 0.3 防御对数并提升 20% 暴击率",
        "evidence": "近距离高速切换手枪与步枪连续精准击杀多名武装敌人",
        "effect": {
          "kind": "damage",
          "mult": 0.8,
          "hits": 2,
          "ignoreDefL": 0.3,
          "critBonus": 0.2
        }
      },
      {
        "name": "凯夫拉防弹西装",
        "type": "常驻被动",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T1",
        "staCost": 0,
        "cd": 0,
        "desc": "高密度防弹内衬，提升 0.35 等效防御对数并减免 25% 物理伤害",
        "evidence": "多次近距离承受手枪与冲锋枪射击而不被击穿",
        "effect": {
          "kind": "shield",
          "defBonusL": 0.35,
          "dmgReducePct": 0.25,
          "resistTags": [
            "物理"
          ]
        }
      }
    ]
  },
  {
    "id": "daredevil",
    "name": "夜魔侠",
    "work": "漫威漫画",
    "tier": "T1",
    "isHuman": true,
    "tierEvidence": "人类巅峰体术与子弹级反应，依靠雷达感官在街头级别近战极具统治力",
    "dcNote": "单体精准棍术与穴位打击",
    "setName": "",
    "stats": {
      "atk": 3.72,
      "def": 3.48,
      "hp": 114,
      "spd": 2.75,
      "sta": 85,
      "tec": 92,
      "hax": 25,
      "res": 70
    },
    "traits": [
      {
        "name": "雷达感官",
        "type": "常驻被动",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T1",
        "staCost": 0,
        "cd": 0,
        "desc": "360 度声波定位，无视速度差触发 45% 预判闪避并打断敌方连击，且免疫致盲",
        "evidence": "双目失明却能听声辨位弹开近距离射出的子弹",
        "effect": {
          "kind": "precognition",
          "preDodgeRate": 0.45,
          "interruptBlitz": true,
          "immuneBlind": true
        }
      },
      {
        "name": "比利棍连打",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T1",
        "staCost": 15,
        "cd": 2,
        "desc": "高速甩棍二连击，造成 0.85×2 伤害并有 25% 概率眩晕目标",
        "evidence": "以特制伸缩双棍精准打击关节与神经中枢",
        "effect": {
          "kind": "damage",
          "mult": 0.85,
          "hits": 2,
          "stunChance": 0.25
        }
      }
    ]
  },
  {
    "id": "mr_satan",
    "name": "撒旦先生",
    "work": "龙珠",
    "tier": "T1",
    "isHuman": true,
    "tierEvidence": "地球普通人类中的世界格斗冠军，拥有拉动大巴与硬抗沙鲁随手一拍的夸张韧性",
    "dcNote": "徒手劈碎多块瓦片，偏向搞笑漫画级别的抗打体质",
    "setName": "",
    "stats": {
      "atk": 3.45,
      "def": 3.85,
      "hp": 148,
      "spd": 1.85,
      "sta": 80,
      "tec": 68,
      "hax": 10,
      "res": 55
    },
    "traits": [
      {
        "name": "世界冠军韧性",
        "type": "常驻被动",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T2",
        "staCost": 0,
        "cd": 0,
        "desc": "首次受到致命伤害时锁血存活并恢复 45% 血量",
        "evidence": "被沙鲁拍飞撞山仍能活蹦乱跳的离谱生命力",
        "effect": {
          "kind": "revive",
          "uses": 1,
          "healRatio": 0.7,
          "grantEvade": true
        }
      },
      {
        "name": "撒旦奇迹超级终极重拳",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T1",
        "staCost": 12,
        "cd": 2,
        "desc": "气势十足的冠军重拳，造成 1.35 倍物理伤害",
        "evidence": "天下第一武道会冠军的成名绝技",
        "effect": {
          "kind": "damage",
          "mult": 1.5
        }
      }
    ]
  },
  {
    "id": "batman",
    "name": "蝙蝠侠",
    "work": "DC漫画",
    "tier": "T1",
    "isHuman": true,
    "tierEvidence": "人类体能与武术大师巅峰，结合高科技战衣与临场战术分析越级周旋",
    "dcNote": "单体战术压制与多种蝙蝠装备",
    "setName": "蝙蝠战衣",
    "stats": {
      "atk": 3.96,
      "def": 3.92,
      "hp": 134,
      "spd": 2.62,
      "sta": 88,
      "tec": 98,
      "hax": 45,
      "res": 88
    },
    "traits": [
      {
        "name": "大师级战术反制",
        "type": "常驻被动",
        "tags": [
          "物理",
          "精神/灵魂"
        ],
        "attackForm": "无",
        "powerTier": "T2",
        "staCost": 0,
        "cd": 0,
        "desc": "每回合解析敌方破绽使技巧 +6，并免疫精神控制",
        "evidence": "精通百余种武术与超强意志力，屡次挣脱精神操纵",
        "effect": {
          "kind": "ramp",
          "tecPerRound": 4,
          "immuneMental": true
        }
      },
      {
        "name": "爆裂蝙蝠镖",
        "type": "主动招式",
        "tags": [
          "物理",
          "能量/气"
        ],
        "attackForm": "范围洗地",
        "powerTier": "T2",
        "staCost": 18,
        "cd": 2,
        "desc": "投掷高能爆裂镖覆盖区域，造成 1.5 倍伤害并降低敌方速度 0.3",
        "evidence": "配备微型高爆与电击模块的战术投掷武器",
        "effect": {
          "kind": "damage",
          "mult": 1.4,
          "spdDebuff": 0.2
        }
      }
    ]
  },
  {
    "id": "kiryu_kazuma",
    "name": "桐生一马",
    "work": "如龙",
    "tier": "T1",
    "isHuman": true,
    "tierEvidence": "堂岛之龙，具备徒手击倒猛虎与硬抗重击的极道巅峰人类体格",
    "dcNote": "纯粹近身街头刚猛格斗",
    "setName": "",
    "stats": {
      "atk": 4.05,
      "def": 3.95,
      "hp": 138,
      "spd": 2.45,
      "sta": 88,
      "tec": 90,
      "hax": 15,
      "res": 75
    },
    "traits": [
      {
        "name": "古牧流·虎落",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T2",
        "staCost": 16,
        "cd": 2,
        "desc": "看穿破绽的致命反击拳，造成 1.85 倍伤害并附带 25% 暴击率",
        "evidence": "如龙系列最强反击技，瞬间打穿对手防御姿态",
        "effect": {
          "kind": "damage",
          "mult": 1.68,
          "critBonus": 0.2
        }
      }
    ]
  },
  {
    "id": "captain_america",
    "name": "美国队长",
    "work": "漫威电影宇宙",
    "tier": "T2",
    "isHuman": true,
    "tierEvidence": "超级士兵血清强化体格，徒手可掀翻车辆并承受爆墙级冲击，振金盾可硬抗更高量级打击",
    "dcNote": "近身盾术格斗与弹射投掷",
    "setName": "超级士兵",
    "stats": {
      "atk": 6.05,
      "def": 6.1,
      "hp": 132,
      "spd": 2.75,
      "sta": 94,
      "tec": 91,
      "hax": 20,
      "res": 80
    },
    "traits": [
      {
        "name": "振金圆盾",
        "type": "常驻被动",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T3",
        "staCost": 0,
        "cd": 0,
        "desc": "吸收冲击动能，等效防御对数 +0.6 并减免 35% 物理与能量伤害",
        "evidence": "振金材质可无伤格挡雷神之锤重击与高能激光",
        "effect": {
          "kind": "shield",
          "defBonusL": 0.35,
          "dmgReducePct": 0.24,
          "resistTags": [
            "物理",
            "能量/气"
          ]
        }
      },
      {
        "name": "盾牌冲锋",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T2",
        "staCost": 16,
        "cd": 2,
        "desc": "持盾猛撞并补击，造成 1.55 倍伤害并有 30% 概率眩晕",
        "evidence": "以振金盾边缘高速切入装甲车与敌人防线",
        "effect": {
          "kind": "damage",
          "mult": 1.55,
          "stunChance": 0.3
        }
      }
    ]
  },
  {
    "id": "levi_ackerman",
    "name": "利威尔·阿克曼",
    "work": "进击的巨人",
    "tier": "T2",
    "isHuman": true,
    "tierEvidence": "阿克曼血统赋予人类最强斩击爆发与立体机动高速，可瞬削数米级巨人肌肉骨骼",
    "dcNote": "极速单体多段斩击",
    "setName": "立体机动装置",
    "stats": {
      "atk": 6.15,
      "def": 5.55,
      "hp": 116,
      "spd": 3.05,
      "sta": 84,
      "tec": 97,
      "hax": 20,
      "res": 75
    },
    "traits": [
      {
        "name": "高速回旋斩",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T2",
        "staCost": 18,
        "cd": 2,
        "desc": "高速陀螺三连斩，每段 0.55 倍伤害、无视 0.3 防御并附带 2 回合禁疗",
        "evidence": "瞬间将兽之巨人四肢与眼部切碎，阻断其恢复节奏",
        "effect": {
          "kind": "damage",
          "mult": 0.55,
          "hits": 3,
          "ignoreDefL": 0.3,
          "antiHealRounds": 2
        }
      },
      {
        "name": "阿克曼战斗直觉",
        "type": "常驻被动",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T2",
        "staCost": 0,
        "cd": 0,
        "desc": "立体机动极速闪转，额外提升 22% 闪避率",
        "evidence": "在枪林弹雨与巨人投石中高速穿梭无伤",
        "effect": {
          "kind": "dodge",
          "dodgeBonus": 0.22
        }
      }
    ]
  },
  {
    "id": "t800_terminator",
    "name": "T-800 终结者",
    "work": "终结者",
    "tier": "T2",
    "isHuman": false,
    "tierEvidence": "超合金机械骨架可徒手破墙并承受爆炸与车祸碾压，非人类机械体免疫部分对人规则",
    "dcNote": "重火力压制与重型机械怪力",
    "setName": "天网渗透型",
    "stats": {
      "atk": 5.7,
      "def": 6.3,
      "hp": 160,
      "spd": 1.65,
      "sta": 98,
      "tec": 62,
      "hax": 15,
      "res": 85
    },
    "traits": [
      {
        "name": "超合金内骨骼",
        "type": "常驻被动",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T2",
        "staCost": 0,
        "cd": 0,
        "desc": "重型金属装甲提供 +0.45 防御对数与 30% 物理减伤",
        "evidence": "无视常规枪弹与火焰灼烧持续推进",
        "effect": {
          "kind": "shield",
          "defBonusL": 0.45,
          "dmgReducePct": 0.3,
          "resistTags": [
            "物理"
          ]
        }
      },
      {
        "name": "加特林火力覆盖",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "范围洗地",
        "powerTier": "T2",
        "staCost": 18,
        "cd": 2,
        "desc": "重机枪大范围弹幕洗地，绕过常规闪避造成 1.45 倍伤害",
        "evidence": "单手持加特林扫射警车阵地形成无死角弹幕",
        "effect": {
          "kind": "damage",
          "mult": 1.55,
          "ignoreDefL": 0.15
        }
      }
    ]
  },
  {
    "id": "spider_man",
    "name": "蜘蛛侠",
    "work": "漫威电影宇宙",
    "tier": "T2",
    "isHuman": true,
    "tierEvidence": "具备举起数吨重物与硬抗爆墙级重击的体格，配合蜘蛛感应与蛛丝机动性极强",
    "dcNote": "高机动近战与蛛丝控场",
    "setName": "",
    "stats": {
      "atk": 6.45,
      "def": 6.25,
      "hp": 136,
      "spd": 3.2,
      "sta": 86,
      "tec": 82,
      "hax": 35,
      "res": 65
    },
    "traits": [
      {
        "name": "蜘蛛感应",
        "type": "常驻被动",
        "tags": [
          "精神/灵魂",
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T2",
        "staCost": 0,
        "cd": 0,
        "desc": "提前感知危险轨迹，无视速度差触发 50% 预判闪避并打断敌方连击",
        "evidence": "在完全黑暗与无人机群围攻下闭眼精准闪避所有子弹",
        "effect": {
          "kind": "precognition",
          "preDodgeRate": 0.36,
          "interruptBlitz": true
        }
      },
      {
        "name": "蛛丝束缚连击",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T2",
        "staCost": 16,
        "cd": 2,
        "desc": "蛛丝牵引重击，造成 1.45 倍伤害并降低敌方速度 0.45",
        "evidence": "发射高强度蛛丝限制敌方行动并借力飞踢",
        "effect": {
          "kind": "damage",
          "mult": 1.45,
          "spdDebuff": 0.25
        }
      }
    ]
  },
  {
    "id": "kujo_jotaro",
    "name": "空条承太郎",
    "work": "JOJO的奇妙冒险",
    "tier": "T3",
    "isHuman": true,
    "tierEvidence": "白金之星具备粉碎巨石与金刚石牙齿的爆墙顶峰近战 AP，并掌握 5 秒时停",
    "dcNote": "2 米射程内极高密度欧拉连打，本体较脆",
    "setName": "白金之星",
    "stats": {
      "atk": 9.45,
      "def": 8.85,
      "hp": 126,
      "spd": 4.25,
      "sta": 76,
      "tec": 88,
      "hax": 82,
      "res": 75
    },
    "traits": [
      {
        "name": "白金之星·世界（时停）",
        "type": "主动招式",
        "tags": [
          "时空",
          "异能/术式"
        ],
        "attackForm": "无",
        "powerTier": "T3",
        "staCost": 26,
        "cd": 4,
        "desc": "冻结时间，无视闪避并立即获得 2 次额外行动机会",
        "evidence": "将时间暂停数秒，在绝对静止中贴身打出致命连击",
        "effect": {
          "kind": "time_stop",
          "extraActions": 2
        }
      },
      {
        "name": "欧拉欧拉连打",
        "type": "主动招式",
        "tags": [
          "物理",
          "异能/术式"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T2",
        "staCost": 16,
        "cd": 2,
        "desc": "高速三段重拳轰击，每段 0.72 倍伤害并附带 15% 额外暴击率",
        "evidence": "以超精密高速拳雨瞬间击碎高硬度目标",
        "effect": {
          "kind": "damage",
          "mult": 0.72,
          "hits": 3,
          "critBonus": 0.15
        }
      }
    ]
  },
  {
    "id": "enrico_pucci",
    "name": "恩里克·普奇（白蛇）",
    "work": "JOJO的奇妙冒险",
    "tier": "T2",
    "isHuman": true,
    "tierEvidence": "白蛇具备爆墙级近战与独特的记忆/替身光盘抽取封印机制",
    "dcNote": "单体接触式封印与幻觉酸液",
    "setName": "白蛇",
    "stats": {
      "atk": 6.25,
      "def": 5.7,
      "hp": 118,
      "spd": 2.85,
      "sta": 80,
      "tec": 84,
      "hax": 86,
      "res": 72
    },
    "traits": [
      {
        "name": "幻觉酸液与替身防反",
        "type": "常驻被动",
        "tags": [
          "精神/灵魂",
          "异能/术式"
        ],
        "effect": {
          "kind": "dodge",
          "dodgeBonus": 0.22
        },
        "staCost": 0,
        "cd": 0,
        "attackForm": "无",
        "powerTier": "T2"
      },
      {
        "name": "白蛇·DISC 剥夺贯穿",
        "type": "主动招式",
        "cooldown": 1,
        "tags": [
          "物理",
          "精神/灵魂"
        ],
        "effect": {
          "kind": "damage",
          "mult": 1.62,
          "ignoreDefL": 0.24,
          "critBonus": 0.15
        },
        "staCost": 16,
        "cd": 2,
        "attackForm": "聚能/穿透",
        "powerTier": "T2"
      }
    ]
  },
  {
    "id": "monkey_d_luffy_early",
    "name": "蒙奇·D·路飞（东海篇）",
    "work": "海贼王",
    "tier": "T2",
    "isHuman": true,
    "tierEvidence": "东海篇即可一脚踏碎恶龙公园顶层混凝土，橡胶体质对钝击物理抗性极高",
    "dcNote": "高弹力延伸打击与局部建筑破坏",
    "setName": "橡胶果实",
    "stats": {
      "atk": 6.69,
      "def": 6.48,
      "hp": 134,
      "spd": 2.85,
      "sta": 90,
      "tec": 74,
      "hax": 35,
      "res": 70
    },
    "traits": [
      {
        "name": "橡胶体质",
        "type": "常驻被动",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T2",
        "staCost": 0,
        "cd": 0,
        "desc": "高弹性绝缘身躯，防御对数 +0.4 且减免 35% 物理打击伤害",
        "evidence": "免疫普通子弹与钝器重击，直接弹飞炮弹",
        "effect": {
          "kind": "shield",
          "defBonusL": 0.25,
          "dmgReducePct": 0.22,
          "resistTags": [
            "物理"
          ]
        }
      },
      {
        "name": "橡胶·战斧",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "范围洗地",
        "powerTier": "T2",
        "staCost": 18,
        "cd": 2,
        "desc": "高空蓄力下劈，造成 1.75 倍大范围物理冲击",
        "evidence": "一脚将整座恶龙公园从顶层垂直劈塌",
        "effect": {
          "kind": "damage",
          "mult": 1.75
        }
      }
    ]
  },
  {
    "id": "hanma_yujiro",
    "name": "范马勇次郎",
    "work": "刃牙",
    "tier": "T3",
    "isHuman": true,
    "tierEvidence": "地表最强生物，具备徒手震止局部地震与爆楼级纯物理打击，鬼背开启后战力暴涨",
    "dcNote": "极致的纯物理体术与霸道技巧",
    "setName": "范马血统",
    "stats": {
      "atk": 9.25,
      "def": 9.1,
      "hp": 152,
      "spd": 3.55,
      "sta": 95,
      "tec": 99,
      "hax": 30,
      "res": 90
    },
    "traits": [
      {
        "name": "鬼背解放",
        "type": "变身形态",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T3",
        "staCost": 20,
        "cd": 5,
        "desc": "背部浮现恶鬼之颜：攻防对数 +0.6、速度 +0.4，持续 3 回合",
        "evidence": "肌肉纤维全面激活，瞬间碾压同级武术大师",
        "effect": {
          "kind": "transform",
          "atkDeltaL": 0.6,
          "defDeltaL": 0.6,
          "spdDeltaV": 0.4,
          "duration": 3,
          "triggerHpBelow": 0.85
        }
      },
      {
        "name": "消力与刚拳",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T3",
        "staCost": 16,
        "cd": 2,
        "desc": "极致武学重击，造成 1.5 倍伤害、无视 0.35 防御并提升 20% 暴击率",
        "evidence": "一拳击穿厚重防弹玻璃与混凝土墙壁",
        "effect": {
          "kind": "damage",
          "mult": 1.5,
          "ignoreDefL": 0.35,
          "critBonus": 0.2
        }
      }
    ]
  },
  {
    "id": "killua_zoldyck",
    "name": "奇犽·揍敌客",
    "work": "全职猎人",
    "tier": "T3",
    "isHuman": true,
    "tierEvidence": "变化系念能力者，神速状态具备闪电级神经反射与极高超音速，可压制嵌合蚁护卫",
    "dcNote": "极致速度多动与雷电麻痹连击",
    "setName": "雷电念能力",
    "stats": {
      "atk": 9,
      "def": 8.6,
      "hp": 124,
      "spd": 4.3,
      "sta": 78,
      "tec": 90,
      "hax": 65,
      "res": 82
    },
    "traits": [
      {
        "name": "神速·疾风迅雷",
        "type": "变身形态",
        "tags": [
          "能量/气",
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T3",
        "staCost": 20,
        "cd": 3,
        "desc": "绕过大脑直接以电流驱动肌肉：速度 +0.8、攻击 +0.35，持续 3 回合",
        "evidence": "以近乎雷电的反应速度单方面连续压制尤匹",
        "effect": {
          "kind": "transform",
          "atkDeltaL": 0.35,
          "defDeltaL": 0.15,
          "spdDeltaV": 0.8,
          "duration": 3,
          "triggerHpBelow": 1
        }
      },
      {
        "name": "落雷·雷掌",
        "type": "主动招式",
        "tags": [
          "能量/气"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T3",
        "staCost": 16,
        "cd": 2,
        "desc": "高压雷电二连击，造成 0.85×2 伤害并有 35% 概率麻痹眩晕",
        "evidence": "直接对敌人释放高伏特电流造成肌肉麻痹",
        "effect": {
          "kind": "damage",
          "mult": 0.85,
          "hits": 2,
          "stunChance": 0.35
        }
      }
    ]
  },
  {
    "id": "kibutsuji_muzan",
    "name": "鬼舞辻无惨",
    "work": "鬼灭之刃",
    "tier": "T3",
    "isHuman": false,
    "tierEvidence": "鬼王本体具备爆楼级管鞭高速范围抽击与近乎不死的超速细胞再生",
    "dcNote": "多条骨鞭高频范围覆盖与血液剧毒",
    "setName": "鬼王之血",
    "stats": {
      "atk": 9.45,
      "def": 8.95,
      "hp": 150,
      "spd": 3.9,
      "sta": 96,
      "tec": 72,
      "hax": 78,
      "res": 80
    },
    "traits": [
      {
        "name": "超速细胞再生",
        "type": "常驻被动",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T3",
        "staCost": 0,
        "cd": 0,
        "desc": "每回合自动回复 16% 最大血量，并减免 25% 常规伤害（受禁疗克制）",
        "evidence": "斩首不死，刀刃尚未完全穿过脖颈便已瞬时愈合",
        "effect": {
          "kind": "regen",
          "healPct": 0.16,
          "dmgReducePct": 0.25
        }
      },
      {
        "name": "黑血枳棘·管鞭乱舞",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "范围洗地",
        "powerTier": "T3",
        "staCost": 18,
        "cd": 2,
        "desc": "多条剧毒骨鞭大范围扫荡，造成 1.55 倍伤害并附加每回合 14 点毒伤",
        "evidence": "同时压制多名柱级剑士并注入破坏细胞的剧毒血液",
        "effect": {
          "kind": "damage",
          "mult": 1.55,
          "dotDamage": 14
        }
      }
    ]
  },
  {
    "id": "frieren",
    "name": "芙莉莲",
    "work": "葬送的芙莉莲",
    "tier": "T3",
    "isHuman": false,
    "tierEvidence": "活过千年的精灵大魔法使，肉身偏脆但防御魔法与常规攻击魔法具备爆楼级当量与极高续航",
    "dcNote": "精准穿透炮击与全向六边形魔法屏障",
    "setName": "千年魔导",
    "basicAttackTags": [
      "异能/术式",
      "能量/气"
    ],
    "stats": {
      "atk": 9.6,
      "def": 8.3,
      "hp": 104,
      "spd": 3.45,
      "sta": 96,
      "tec": 93,
      "hax": 84,
      "res": 86
    },
    "traits": [
      {
        "name": "防御魔法屏障",
        "type": "常驻被动",
        "tags": [
          "能量/气",
          "异能/术式"
        ],
        "attackForm": "无",
        "powerTier": "T3",
        "staCost": 0,
        "cd": 0,
        "desc": "六边形结晶屏障，等效防御对数 +4.2 并减免 35% 物理、能量与术式伤害",
        "evidence": "肉身受限但依靠特化防御魔法屏障硬抗高强度攻击",
        "effect": {
          "kind": "shield",
          "defBonusL": 0.45,
          "dmgReducePct": 0.35,
          "resistTags": [
            "物理",
            "能量/气",
            "异能/术式"
          ]
        }
      },
      {
        "name": "一般攻击魔法（Zoltraak）",
        "type": "主动招式",
        "tags": [
          "能量/气",
          "异能/术式"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T3",
        "staCost": 16,
        "cd": 2,
        "desc": "高密度魔力穿透炮，造成 1.5 倍伤害并无视 0.35 对数防御",
        "evidence": "经人类解析改良的贯穿型魔力光束，可瞬间击穿魔族防御",
        "effect": {
          "kind": "damage",
          "mult": 1.5,
          "ignoreDefL": 0.35
        }
      },
      {
        "name": "破灭之雷（Judradjim）",
        "type": "主动招式",
        "tags": [
          "能量/气",
          "异能/术式"
        ],
        "attackForm": "范围洗地",
        "powerTier": "T3",
        "staCost": 24,
        "cd": 3,
        "desc": "召唤大范围高压雷柱洗地，造成 2.0 倍伤害",
        "evidence": "覆盖整个迷宫大厅的毁灭性雷电魔法",
        "effect": {
          "kind": "damage",
          "mult": 2
        }
      }
    ]
  },
  {
    "id": "giorno_giovanna_ger",
    "name": "乔鲁诺·乔巴拿（镇魂曲·汪吧T0）",
    "work": "JOJO的奇妙冒险",
    "tier": "T3",
    "isHuman": true,
    "tierEvidence": "汪吧T0彩蛋角色：常规弹指破坏力为爆楼级（T3），但黄金体验镇魂曲具备将一切动作与意志强制归零的因果律权能（T10），对非宇宙级形成绝对机制压制",
    "dcNote": "单体因果归零反制与生命能量射线",
    "setName": "黄金体验镇魂曲·因果彩蛋",
    "stats": {
      "atk": 8.6,
      "def": 8.2,
      "hp": 100,
      "spd": 3.5,
      "sta": 98,
      "tec": 94,
      "hax": 99,
      "res": 96
    },
    "traits": [
      {
        "name": "黄金体验镇魂曲·动作归零",
        "type": "常驻被动",
        "tags": [
          "因果/概念"
        ],
        "attackForm": "无",
        "powerTier": "T10",
        "staCost": 8,
        "cd": 1,
        "desc": "非宇宙级敌方发动进攻时，将其攻击意志与动作强制归于“零”并反击",
        "evidence": "将对手的攻击意志与动作归于“零”的因果律反制，独立于时间删除之外发动",
        "effect": {
          "kind": "zero_return",
          "counterMult": 1.65
        }
      },
      {
        "name": "脱离时间流·无限预知规避",
        "type": "常驻被动",
        "tags": [
          "因果/概念",
          "时空"
        ],
        "attackForm": "无",
        "powerTier": "T10",
        "staCost": 0,
        "cd": 0,
        "desc": "无视时间删除与速度差，触发 78% 预判闪避并打断敌方连击",
        "evidence": "在绯红之王已删除的时间维度内依然保持自我意识并强行回溯",
        "effect": {
          "kind": "precognition",
          "preDodgeRate": 0.78,
          "interruptBlitz": true
        }
      },
      {
        "name": "生命创造·因果再生护体",
        "type": "常驻被动",
        "tags": [
          "因果/概念",
          "异能/术式"
        ],
        "attackForm": "无",
        "powerTier": "T10",
        "staCost": 0,
        "cd": 0,
        "desc": "生命能量与因果护壁大幅抵消非宇宙级攻势，等效防御 +1.3 对数且减伤 55%",
        "evidence": "镇魂曲全方位觉醒带来的绝对护主与反伤特性",
        "effect": {
          "kind": "shield",
          "defBonusL": 1.3,
          "dmgReducePct": 0.55
        }
      },
      {
        "name": "无法抵达的真实",
        "type": "常驻被动",
        "tags": [
          "因果/概念"
        ],
        "attackForm": "无",
        "powerTier": "T10",
        "staCost": 0,
        "cd": 0,
        "desc": "自身“败亡的结果”永远无法抵达真实，最多 2 次满血归零重置",
        "evidence": "镇魂曲赋予的绝对因果保护，抹消一切针对本体的致命结果",
        "effect": {
          "kind": "revive",
          "uses": 2,
          "healRatio": 1,
          "grantEvade": true
        }
      },
      {
        "name": "生命能量弹射·无限死循环",
        "type": "主动招式",
        "tags": [
          "因果/概念",
          "异能/术式"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T10",
        "staCost": 14,
        "cd": 2,
        "desc": "指尖生命射线洞穿目标并触发无限死亡因果崩解，造成 2.35 倍高穿防伤害",
        "evidence": "随手弹指即贯穿手掌并炸毁大型石柱，配合连打将对手打入无限死亡循环",
        "effect": {
          "kind": "damage",
          "mult": 2.35,
          "ignoreDefL": 1.6,
          "critBonus": 0.3
        }
      }
    ],
    "basicAttackTags": [
      "物理",
      "异能/术式",
      "因果/概念"
    ]
  },
  {
    "id": "hoshimi_miyabi",
    "name": "星见雅",
    "work": "绝区零",
    "tier": "T3",
    "isHuman": true,
    "tierEvidence": "新艾利都最年轻虚狩，妖刀“无尾”配合极速居合拔刀斩具备爆楼级凝缩斩击 AP",
    "dcNote": "高密度霜烈斩击与大范围拔刀剑气",
    "setName": "对空洞特别行动部第六课",
    "stats": {
      "atk": 9.65,
      "def": 8.85,
      "hp": 114,
      "spd": 4.15,
      "sta": 88,
      "tec": 96,
      "hax": 68,
      "res": 76
    },
    "traits": [
      {
        "name": "霜月·蓄力拔刀斩",
        "type": "主动招式",
        "tags": [
          "物理",
          "能量/气"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T3",
        "staCost": 20,
        "cd": 2,
        "desc": "凝缩霜烈剑气三段瞬斩，每段 0.55 倍伤害、无视 0.3 防御并提升 20% 暴击率",
        "evidence": "一刀劈开巨型以骸并冻结整条路径上的空间残影",
        "effect": {
          "kind": "damage",
          "mult": 0.55,
          "hits": 3,
          "ignoreDefL": 0.3,
          "critBonus": 0.2
        }
      },
      {
        "name": "踏雪无痕",
        "type": "常驻被动",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T3",
        "staCost": 0,
        "cd": 0,
        "desc": "极速剑步规避要害，额外提升 22% 闪避率",
        "evidence": "在高速攻防中以极小身法幅度化解重型以骸扑击",
        "effect": {
          "kind": "dodge",
          "dodgeBonus": 0.22
        }
      }
    ]
  },
  {
    "id": "fushiguro_toji",
    "name": "伏黑甚尔",
    "work": "咒术回战",
    "tier": "T4",
    "isHuman": true,
    "tierEvidence": "零咒力天与咒缚肉体巅峰，纯物理力量与极速足以碾压特级咒灵，天逆鉾可强制解除术式",
    "dcNote": "纯物理爆发与特级咒具切换",
    "setName": "天与咒缚",
    "stats": {
      "atk": 10.9,
      "def": 10.75,
      "hp": 148,
      "spd": 4.25,
      "sta": 94,
      "tec": 95,
      "hax": 60,
      "res": 88
    },
    "traits": [
      {
        "name": "天逆鉾（强制解除术式）",
        "type": "常驻被动",
        "tags": [
          "物理",
          "因果/概念"
        ],
        "attackForm": "无",
        "powerTier": "T4",
        "staCost": 0,
        "cd": 0,
        "desc": "接触即可强制解除 [异能/术式] 类防御与领域",
        "evidence": "特级咒具，曾正面刺穿五条悟的无下限不可侵护盾",
        "effect": {
          "kind": "nullify",
          "nullifyTags": [
            "异能/术式"
          ]
        }
      },
      {
        "name": "释魂刀·穿心连斩",
        "type": "主动招式",
        "tags": [
          "物理",
          "精神/灵魂"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T3",
        "staCost": 18,
        "cd": 2,
        "desc": "无视肉体硬度直切灵魂，造成 1.55 倍伤害并无视 0.35 对数防御",
        "evidence": "配合天与咒缚五感直接切开高防御特级咒灵",
        "effect": {
          "kind": "damage",
          "mult": 1.55,
          "ignoreDefL": 0.35
        }
      }
    ]
  },
  {
    "id": "gojo_satoru",
    "name": "五条悟",
    "work": "咒术回战",
    "tier": "T4",
    "isHuman": true,
    "tierEvidence": "全力虚式·茈与无量空处具备摧毁街区级规模的当量与统治级机制",
    "dcNote": "常规体术爆楼级，全力茈与领域可覆盖整条街区",
    "setName": "无下限术式",
    "stats": {
      "atk": 11.33,
      "def": 11.18,
      "hp": 128,
      "spd": 4.3,
      "sta": 96,
      "tec": 92,
      "hax": 95,
      "res": 85
    },
    "traits": [
      {
        "name": "不可侵",
        "type": "常驻被动",
        "tags": [
          "异能/术式",
          "时空"
        ],
        "attackForm": "无",
        "powerTier": "T4",
        "staCost": 0,
        "cd": 0,
        "desc": "无 [时空]/[因果/概念] 穿透、非领域必中且攻方未显著超越自身防御（ATK <= DEF+0.25）时，伤害强制归 0 且不触发命中特效",
        "evidence": "无限收敛空间阻隔常规物理与能量接触",
        "effect": {
          "kind": "invincible",
          "bypassTags": [
            "时空",
            "因果/概念"
          ]
        }
      },
      {
        "name": "虚式·茈",
        "type": "主动招式",
        "tags": [
          "异能/术式",
          "能量/气"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T5",
        "staCost": 25,
        "cd": 3,
        "desc": "高倍率直线湮灭伤害（×1.45）并等效无视 0.3 对数防御",
        "evidence": "苍与赫碰撞产生的假想质量直线抹除路径目标",
        "effect": {
          "kind": "damage",
          "mult": 1.45,
          "ignoreDefL": 0.3
        }
      },
      {
        "name": "无量空处",
        "type": "领域结界",
        "tags": [
          "异能/术式",
          "精神/灵魂"
        ],
        "attackForm": "范围洗地",
        "powerTier": "T5",
        "staCost": 30,
        "cd": 5,
        "desc": "必中展开领域 2 回合，检定 HAX vs RES 使敌方眩晕 2 回合",
        "evidence": "向目标大脑强行灌输无限重复的感知信息",
        "effect": {
          "kind": "domain",
          "duration": 2,
          "stunRounds": 2,
          "guaranteedHit": true,
          "atkBonusL": 0.2
        }
      },
      {
        "name": "反转术式（全功率）",
        "type": "常驻被动",
        "tags": [
          "异能/术式"
        ],
        "attackForm": "无",
        "powerTier": "T4",
        "staCost": 0,
        "cd": 0,
        "desc": "持续以反转术式刷新肉体与大脑，每回合回复 7% 最大生命值并减免 9% 常规伤害",
        "evidence": "新宿决战中在伏魔御厨子斩击下以全功率反转术式硬抗并维持战力",
        "effect": {
          "kind": "regen",
          "healPct": 0.07,
          "dmgReducePct": 0.09
        }
      }
    ]
  },
  {
    "id": "ryomen_sukuna",
    "name": "两面宿傩",
    "work": "咒术回战",
    "tier": "T4",
    "isHuman": false,
    "tierEvidence": "诅咒之王，开放式领域伏魔御厨子配合灶·开可直接将半径 200 米街区夷为平地",
    "dcNote": "半径 200 米无死角斩击洗地与超高热火焰箭",
    "setName": "御厨子",
    "stats": {
      "atk": 11.28,
      "def": 11.08,
      "hp": 138,
      "spd": 4.25,
      "sta": 98,
      "tec": 96,
      "hax": 92,
      "res": 88
    },
    "traits": [
      {
        "name": "伏魔御厨子",
        "type": "领域结界",
        "tags": [
          "异能/术式",
          "物理"
        ],
        "attackForm": "范围洗地",
        "powerTier": "T5",
        "staCost": 28,
        "cd": 5,
        "desc": "开放式必中领域持续 2 回合，攻击对数 +0.20，每回合造成 0.75 倍必中斩击，结束时引爆 1.55 倍范围斩击",
        "evidence": "半径 200 米内对一切有咒力与无咒力物体降下必中斩击雨",
        "effect": {
          "kind": "domain",
          "duration": 2,
          "stunRounds": 0,
          "guaranteedHit": true,
          "atkBonusL": 0.18,
          "dotMult": 0.65,
          "endBurstMult": 1.35
        }
      },
      {
        "name": "世界斩",
        "type": "主动招式",
        "tags": [
          "异能/术式",
          "时空"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T5",
        "staCost": 24,
        "cd": 3,
        "desc": "连同空间一并斩断，造成 1.45 倍伤害并无视 0.28 对数防御（[时空]标签必穿不可侵）",
        "evidence": "扩展术式对象至空间本身，正面突破不可侵防线",
        "effect": {
          "kind": "damage",
          "mult": 1.45,
          "ignoreDefL": 0.28
        }
      },
      {
        "name": "反转术式",
        "type": "常驻被动",
        "tags": [
          "异能/术式"
        ],
        "attackForm": "无",
        "powerTier": "T4",
        "staCost": 0,
        "cd": 0,
        "desc": "每回合回复 10% 最大血量，并减免 15% 常规伤害",
        "evidence": "顶级咒力操控可在战斗中瞬间再生断肢",
        "effect": {
          "kind": "regen",
          "healPct": 0.08,
          "dmgReducePct": 0.12
        }
      }
    ]
  },
  {
    "id": "misaka_mikoto",
    "name": "御坂美琴",
    "work": "某科学的超电磁炮",
    "tier": "T4",
    "isHuman": true,
    "tierEvidence": "学园都市 Level 5 第三位，肉身为普通中学生但电磁炮与落雷具备街区级能量密度",
    "dcNote": "直线超高速硬币炮与大范围落雷洗地，防御依赖电磁护盾",
    "setName": "电击使",
    "basicAttackTags": [
      "异能/术式",
      "能量/气"
    ],
    "stats": {
      "atk": 11.08,
      "def": 10.35,
      "hp": 98,
      "spd": 4.1,
      "sta": 90,
      "tec": 86,
      "hax": 78,
      "res": 80
    },
    "traits": [
      {
        "name": "铁砂防御·主动磁力壁障",
        "type": "变身形态",
        "tags": [
          "异能/术式",
          "能量/气"
        ],
        "attackForm": "无",
        "powerTier": "T4",
        "staCost": 16,
        "cd": 4,
        "desc": "主动操纵铁砂构筑高密度防御护甲并强化输出，攻防 +0.35 / +0.65 对数、速度 +0.2，持续 3 回合",
        "evidence": "主动聚集地底铁砂形成全方位防御屏障与铁砂巨剑",
        "effect": {
          "kind": "transform",
          "atkDeltaL": 0.35,
          "defDeltaL": 0.65,
          "spdDeltaV": 0.2,
          "duration": 3,
          "triggerHpBelow": 0.99
        }
      },
      {
        "name": "超电磁炮（Railgun）",
        "type": "主动招式",
        "tags": [
          "能量/气",
          "异能/术式"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T4",
        "staCost": 18,
        "cd": 2,
        "desc": "以 3 倍音速发射电磁硬币，造成 1.65 倍伤害并无视 0.28 防御",
        "evidence": "瞬间击穿厚重装甲与大型建筑墙体的招牌贯穿炮击",
        "effect": {
          "kind": "damage",
          "mult": 1.65,
          "ignoreDefL": 0.28,
          "critBonus": 0.16
        }
      },
      {
        "name": "真正的落雷",
        "type": "主动招式",
        "tags": [
          "能量/气",
          "异能/术式"
        ],
        "attackForm": "范围洗地",
        "powerTier": "T4",
        "staCost": 20,
        "cd": 3,
        "desc": "引动云层十亿伏特落雷洗地，造成 1.75 倍范围伤害并有 35% 概率眩晕",
        "evidence": "直接召唤自然雷暴覆盖整片街区战场",
        "effect": {
          "kind": "damage",
          "mult": 1.75,
          "ignoreDefL": 0.2,
          "stunChance": 0.35
        }
      }
    ]
  },
  {
    "id": "artoria_pendragon",
    "name": "阿尔托莉雅·潘德拉贡",
    "work": "Fate/stay night",
    "tier": "T4",
    "isHuman": false,
    "tierEvidence": "顶级剑阶英灵，魔力放出加持近战与宝具誓约胜利之剑具备街区级巅峰破坏力",
    "dcNote": "对城级光炮范围洗地与极高对魔力抗性",
    "setName": "骑士王",
    "stats": {
      "atk": 11.2,
      "def": 11.02,
      "hp": 130,
      "spd": 3.85,
      "sta": 92,
      "tec": 94,
      "hax": 75,
      "res": 92
    },
    "traits": [
      {
        "name": "誓约胜利之剑（Excalibur）",
        "type": "主动招式",
        "tags": [
          "能量/气",
          "异能/术式"
        ],
        "attackForm": "范围洗地",
        "powerTier": "T5",
        "staCost": 28,
        "cd": 4,
        "desc": "解放星之圣剑光束洗地，造成 2.35 倍大范围能量伤害",
        "evidence": "将魔力转化为极高密度光束蒸发整片战场",
        "effect": {
          "kind": "damage",
          "mult": 2.35
        }
      },
      {
        "name": "阿瓦隆之鞘（残响）",
        "type": "常驻被动",
        "tags": [
          "异能/术式"
        ],
        "attackForm": "无",
        "powerTier": "T4",
        "staCost": 0,
        "cd": 0,
        "desc": "每回合回复 12% 血量并减免 25% 伤害",
        "evidence": "远离尘世的理想乡赋予的强大自愈与守护效果",
        "effect": {
          "kind": "regen",
          "healPct": 0.12,
          "dmgReducePct": 0.25
        }
      }
    ]
  },
  {
    "id": "genos",
    "name": "杰诺斯（魔鬼改造人）",
    "work": "一拳超人",
    "tier": "T4",
    "isHuman": false,
    "tierEvidence": "S 级英雄，焚烧炮可一击蒸发整栋进化之家大楼及后方山头，属于标准街区级火力",
    "dcNote": "超大范围高温火焰焚烧炮洗地",
    "setName": "库斯诺博士武装",
    "stats": {
      "atk": 11.15,
      "def": 10.75,
      "hp": 128,
      "spd": 4.3,
      "sta": 86,
      "tec": 78,
      "hax": 35,
      "res": 70
    },
    "traits": [
      {
        "name": "最大出力·螺旋焚烧炮",
        "type": "主动招式",
        "tags": [
          "能量/气"
        ],
        "attackForm": "范围洗地",
        "powerTier": "T4",
        "staCost": 24,
        "cd": 3,
        "desc": "超高温能量光束洗地，绕过闪避造成 2.2 倍伤害并附带 2 回合禁疗",
        "evidence": "一击将整栋大型混凝土建筑与山坡彻底气化",
        "effect": {
          "kind": "damage",
          "mult": 1.75,
          "antiHealRounds": 2,
          "ignoreDefL": 0.25
        }
      },
      {
        "name": "机关枪连拳",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T4",
        "staCost": 14,
        "cd": 2,
        "desc": "高速机械臂三连击，每段 0.72 倍物理伤害",
        "evidence": "以超高速机械拳雨压制鬼级怪人",
        "effect": {
          "kind": "damage",
          "mult": 0.72,
          "hits": 3
        }
      },
      {
        "name": "高机动喷射推进规避",
        "type": "常驻被动",
        "tags": [
          "物理"
        ],
        "effect": {
          "kind": "dodge",
          "dodgeBonus": 0.22
        },
        "attackForm": "无",
        "powerTier": "T4"
      }
    ]
  },
  {
    "id": "uchiha_itachi",
    "name": "宇智波鼬",
    "work": "火影忍者",
    "tier": "T4",
    "isHuman": true,
    "tierEvidence": "万花筒写轮眼巅峰，须佐能乎八咫镜防御与天照、月读在街区级具备极强综合统治力",
    "dcNote": "精神领域控制、不灭黑炎与须佐护盾",
    "setName": "万花筒写轮眼",
    "stats": {
      "atk": 11.1,
      "def": 10.85,
      "hp": 92,
      "spd": 4.25,
      "sta": 72,
      "tec": 96,
      "hax": 94,
      "res": 86
    },
    "traits": [
      {
        "name": "月读",
        "type": "领域结界",
        "tags": [
          "精神/灵魂",
          "异能/术式"
        ],
        "attackForm": "范围洗地",
        "powerTier": "T4",
        "staCost": 26,
        "cd": 4,
        "desc": "展开精神幻术领域 2 回合，必中并检定 HAX vs RES 使敌方眩晕 2 回合",
        "evidence": "在精神世界内绝对支配时间与空间，瞬间摧毁目标意志",
        "effect": {
          "kind": "domain",
          "duration": 2,
          "stunRounds": 2,
          "guaranteedHit": true,
          "atkBonusL": 0.15
        }
      },
      {
        "name": "须佐能乎·八咫镜",
        "type": "常驻被动",
        "tags": [
          "能量/气",
          "异能/术式"
        ],
        "attackForm": "无",
        "powerTier": "T4",
        "staCost": 0,
        "cd": 0,
        "desc": "查克拉巨人护盾，防御对数 +0.55 并减免 30% 物理与能量伤害",
        "evidence": "硬抗雷遁麒麟轰击而护住本体不受重创",
        "effect": {
          "kind": "shield",
          "defBonusL": 0.55,
          "dmgReducePct": 0.3,
          "resistTags": [
            "物理",
            "能量/气"
          ]
        }
      },
      {
        "name": "天照",
        "type": "主动招式",
        "tags": [
          "能量/气",
          "异能/术式"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T4",
        "staCost": 20,
        "cd": 3,
        "desc": "视线焦距燃起不灭黑炎，造成 1.6 倍伤害并附加每回合 16 点灼烧与 2 回合禁疗",
        "evidence": "号称燃尽目标前永不熄灭的最高级火遁黑炎",
        "effect": {
          "kind": "damage",
          "mult": 1.6,
          "dotDamage": 16,
          "antiHealRounds": 2
        }
      }
    ]
  },
  {
    "id": "edogawa_conan",
    "name": "江户川柯南",
    "work": "名侦探柯南",
    "tier": "T0",
    "isHuman": true,
    "tierEvidence": "小学一年级生肉身（T0），但持有阿笠博士开发的脚力增强鞋（T2道具爆发）与麻醉针",
    "dcNote": "本体无破坏力，脚力增强鞋可踢碎钢筋或踢飞汽车级物体",
    "setName": "阿笠博士发明",
    "stats": {
      "atk": 1.7,
      "def": 1.7,
      "hp": 85,
      "spd": 0.9,
      "sta": 65,
      "tec": 78,
      "hax": 45,
      "res": 55
    },
    "traits": [
      {
        "name": "脚力增强鞋·全力抽射",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T2",
        "staCost": 16,
        "cd": 3,
        "desc": "电磁刺激脚部肌肉全力踢出，造成 1.65 倍伤害并无视 0.25 防御",
        "evidence": "曾一脚踢断铁柱或击落小型飞行器，瞬间爆发远超常人",
        "effect": {
          "kind": "damage",
          "mult": 1.65,
          "ignoreDefL": 0.25
        }
      },
      {
        "name": "手表型麻醉针",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T1",
        "staCost": 12,
        "cd": 3,
        "desc": "发射速效麻醉针，造成 1.1 倍伤害并尝试麻痹/封印敌方主动技 1 回合",
        "evidence": "一秒内令成年目标昏迷倒地",
        "effect": {
          "kind": "seal",
          "mult": 1.1,
          "sealRounds": 1
        }
      }
    ]
  },
  {
    "id": "lelouch_vi_britannia",
    "name": "鲁鲁修·兰佩路基",
    "work": "反叛的鲁鲁修",
    "tier": "T0",
    "isHuman": true,
    "tierEvidence": "体弱普通高中生肉身（T0），核心战力为对视即可强制命令的绝对遵守 Geass",
    "dcNote": "无物理破坏力，单人决斗依赖先手 Geass 精神控制",
    "setName": "王之力 Geass",
    "basicAttackTags": [
      "物理"
    ],
    "stats": {
      "atk": 1.55,
      "def": 1.55,
      "hp": 72,
      "spd": 0.82,
      "sta": 55,
      "tec": 46,
      "hax": 96,
      "res": 60
    },
    "traits": [
      {
        "name": "绝对遵守的 Geass",
        "type": "主动招式",
        "tags": [
          "精神/灵魂",
          "因果/概念"
        ],
        "attackForm": "无",
        "powerTier": "T4",
        "staCost": 22,
        "cd": 5,
        "desc": "直视目标双眼下达自裁或停手指令，按 HAX vs RES 检定触发即死/强控",
        "evidence": "对人类与部分超常个体可瞬间剥夺自我意志",
        "effect": {
          "kind": "instant_kill",
          "haxScale": 1.35
        },
        "cooldown": 1
      },
      {
        "name": "战术防身手枪",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T1",
        "staCost": 10,
        "cd": 2,
        "desc": "使用制式手枪点射，造成 1.35 倍物理伤害",
        "evidence": "虽体能极弱，但具备基本枪械射击能力",
        "effect": {
          "kind": "damage",
          "mult": 1.35,
          "ignoreDefL": 0.2
        }
      }
    ]
  },
  {
    "id": "leon_s_kennedy",
    "name": "里昂·S·肯尼迪",
    "work": "生化危机",
    "tier": "T1",
    "isHuman": true,
    "tierEvidence": "顶尖特工体质（T1巅峰），可与克劳萨冷兵器拼刀并凭借麦林破甲重创生化兵器",
    "dcNote": "单兵战术枪械与体术，具备高威力麦林破甲火力（T2门槛）",
    "setName": "DSO 特工武装",
    "stats": {
      "atk": 3.82,
      "def": 3.62,
      "hp": 120,
      "spd": 2.25,
      "sta": 84,
      "tec": 90,
      "hax": 15,
      "res": 72
    },
    "traits": [
      {
        "name": "战术匕首招架",
        "type": "常驻被动",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T1",
        "staCost": 0,
        "cd": 0,
        "desc": "近战格挡与翻滚规避，提供 22% 闪避与 12% 减伤",
        "evidence": "面对电锯与激光走廊仍能凭借极限反应招架闪避",
        "effect": {
          "kind": "dodge",
          "dmgReducePct": 0.12,
          "dodgeBonus": 0.22
        }
      },
      {
        "name": "麦林手枪穿透点射",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T2",
        "staCost": 16,
        "cd": 2,
        "desc": "大口径麦林近距离射击，造成 1.55 倍伤害并无视 0.3 对数防御",
        "evidence": "可一枪击穿重装生化兵器装甲",
        "effect": {
          "kind": "damage",
          "mult": 1.55,
          "ignoreDefL": 0.3
        }
      }
    ]
  },
  {
    "id": "yor_forger",
    "name": "约尔·福杰（荆棘公主）",
    "work": "间谍过家家",
    "tier": "T2",
    "isHuman": true,
    "tierEvidence": "VSBW 核定 9-B+ 爆墙级，单脚踢偏疾驰轿车、弯折钢甲、排球击穿屋顶",
    "dcNote": "纯单体近战踢技与暗器细针，瞬时冲击达爆墙级",
    "setName": "暗杀术",
    "stats": {
      "atk": 6.05,
      "def": 5.55,
      "hp": 118,
      "spd": 2.95,
      "sta": 85,
      "tec": 88,
      "hax": 15,
      "res": 78
    },
    "traits": [
      {
        "name": "超常怪力回旋踢",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T2",
        "staCost": 16,
        "cd": 2,
        "desc": "全力灌注怪力的踢击，造成 1.65 倍物理伤害并无视 0.25 防御",
        "evidence": "一脚可将行驶中的轿车踢偏，弯折厚重钢铁护甲",
        "effect": {
          "kind": "damage",
          "mult": 1.65,
          "ignoreDefL": 0.25
        }
      },
      {
        "name": "杀手本能闪避",
        "type": "常驻被动",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T2",
        "staCost": 0,
        "cd": 0,
        "desc": "极高的动态神经与柔韧性，提供 26% 常规闪避",
        "evidence": "面对枪林弹雨与多位杀手围攻可流畅闪转腾挪",
        "effect": {
          "kind": "dodge",
          "dodgeBonus": 0.26
        }
      }
    ]
  },
  {
    "id": "ryougi_shiki",
    "name": "两仪式",
    "work": "空之境界",
    "tier": "T2",
    "isHuman": true,
    "tierEvidence": "严格限定《空之境界》本体肉身（T2爆墙级，斩断导弹与幽灵），核心为直死之魔眼切割死线",
    "dcNote": "单体精密斩击，直死之魔眼可绕过常规耐久与再生",
    "setName": "直死之魔眼",
    "stats": {
      "atk": 5.95,
      "def": 5.2,
      "hp": 110,
      "spd": 3.15,
      "sta": 78,
      "tec": 94,
      "hax": 95,
      "res": 82
    },
    "traits": [
      {
        "name": "直死之魔眼·死线切割",
        "type": "主动招式",
        "tags": [
          "物理",
          "因果/概念"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T5",
        "staCost": 22,
        "cd": 3,
        "desc": "沿死线挥刀，造成 1.65 倍伤害、无视 0.3 防御并附加 2 回合禁疗",
        "evidence": "可直接斩杀荒耶宗莲、浅上藤乃歪曲之魔眼乃至概念存在",
        "effect": {
          "kind": "damage",
          "mult": 1.65,
          "ignoreDefL": 0.3,
          "antiHealRounds": 2
        }
      },
      {
        "name": "心眼与柔剑步法",
        "type": "常驻被动",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T2",
        "staCost": 0,
        "cd": 0,
        "desc": "依托直觉与剑术闪避，提供 28% 闪避率",
        "evidence": "自卫剑术配合魔眼视野可精准切落高速飞行物体",
        "effect": {
          "kind": "dodge",
          "dodgeBonus": 0.28
        }
      }
    ]
  },
  {
    "id": "dio_brando_p3",
    "name": "DIO（世界）",
    "work": "JOJO的奇妙冒险",
    "tier": "T3",
    "isHuman": false,
    "tierEvidence": "替身“世界”具备近距离力量 A 级爆楼破坏力与 9 秒时间停止，按汪吧/VSBW 主流口径升档至 T3（爆楼级 8-C）",
    "dcNote": "单体超高速连打、飞刀压制与最高 5 秒以上时停",
    "setName": "吸血鬼与替身「世界」",
    "stats": {
      "atk": 9.42,
      "def": 8.9,
      "hp": 144,
      "spd": 4.15,
      "sta": 90,
      "tec": 86,
      "hax": 90,
      "res": 82
    },
    "traits": [
      {
        "name": "The World·时间停止",
        "type": "主动招式",
        "tags": [
          "时空",
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T3",
        "staCost": 28,
        "cd": 4,
        "desc": "停止时间连续输出，造成 1.85 倍伤害并禁止敌方该回合反击",
        "evidence": "成熟期可时停 5~9 秒并在时停内投掷飞刀与重拳连击",
        "effect": {
          "kind": "time_stop",
          "extraActions": 2
        },
        "cooldown": 3
      },
      {
        "name": "吸血鬼再生",
        "type": "常驻被动",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T3",
        "staCost": 0,
        "cd": 0,
        "desc": "每回合回复 8% 最大血量，减免 10% 常规伤害",
        "evidence": "断肢与贯通伤可迅速愈合，仅惧怕波纹与彻底摧毁大脑",
        "effect": {
          "kind": "regen",
          "healPct": 0.08,
          "dmgReducePct": 0.1
        }
      },
      {
        "name": "世界·木大木大连打",
        "type": "主动招式",
        "cooldown": 1,
        "tags": [
          "物理"
        ],
        "effect": {
          "kind": "damage",
          "mult": 0.72,
          "hits": 3,
          "critBonus": 0.15
        },
        "attackForm": "无",
        "powerTier": "T3"
      }
    ]
  },
  {
    "id": "kamado_tanjiro",
    "name": "灶门炭治郎（无限城篇）",
    "work": "鬼灭之刃",
    "tier": "T3",
    "isHuman": true,
    "tierEvidence": "无限城开纹+通透世界+赫刀对标上弦与 T3 鬼舞辻无惨，剑压与破坏力稳居 8-C 爆楼级",
    "dcNote": "高密度日之呼吸连斩，赫刀克制再生型敌人",
    "setName": "日之呼吸",
    "stats": {
      "atk": 9.05,
      "def": 8.65,
      "hp": 122,
      "spd": 3.85,
      "sta": 90,
      "tec": 92,
      "hax": 55,
      "res": 84
    },
    "traits": [
      {
        "name": "通透世界",
        "type": "常驻被动",
        "tags": [
          "物理",
          "精神/灵魂"
        ],
        "attackForm": "无",
        "powerTier": "T3",
        "staCost": 0,
        "cd": 0,
        "desc": "看穿肌肉收缩与血流预判先机，38% 预知闪避并可打断高速多动",
        "evidence": "无限城对猗窝座时完全看破斗气与攻击轨迹",
        "effect": {
          "kind": "precognition",
          "preDodgeRate": 0.38,
          "interruptBlitz": true
        }
      },
      {
        "name": "日之呼吸·圆舞一闪（赫刀）",
        "type": "主动招式",
        "tags": [
          "物理",
          "能量/气"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T3",
        "staCost": 18,
        "cd": 3,
        "desc": "炽红赫刀高速突刺斩击，造成 1.75 倍伤害、无视 0.25 防御并附带 2 回合禁疗",
        "evidence": "赫刀灼烧伤口令上弦鬼与鬼舞辻无惨再生大幅受阻",
        "effect": {
          "kind": "damage",
          "mult": 1.75,
          "ignoreDefL": 0.25,
          "antiHealRounds": 2
        }
      }
    ]
  },
  {
    "id": "hatake_kakashi_p1",
    "name": "旗木卡卡西（第一部）",
    "work": "火影忍者",
    "tier": "T3",
    "isHuman": true,
    "tierEvidence": "严格限定火影第一部波之国/中忍考试时期（VSBW 核定 8-C ~ 8-B），尚未使用万花筒神威",
    "dcNote": "单体极致穿透雷切与大范围水遁地形压制",
    "setName": "写轮眼与雷遁",
    "stats": {
      "atk": 9.15,
      "def": 8.65,
      "hp": 114,
      "spd": 3.75,
      "sta": 68,
      "tec": 94,
      "hax": 70,
      "res": 82
    },
    "traits": [
      {
        "name": "三勾玉写轮眼洞察",
        "type": "常驻被动",
        "tags": [
          "精神/灵魂",
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T3",
        "staCost": 0,
        "cd": 0,
        "desc": "洞察敌方结印与动作前兆，提供 36% 预知闪避并打断高速连动",
        "evidence": "波之国战复制再不斩水遁并精准预判高速斩击",
        "effect": {
          "kind": "precognition",
          "preDodgeRate": 0.36,
          "interruptBlitz": true
        }
      },
      {
        "name": "雷切",
        "type": "主动招式",
        "tags": [
          "能量/气",
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T3",
        "staCost": 16,
        "cd": 2,
        "desc": "高密度雷遁突刺，造成 1.65 倍伤害并无视 0.28 防御",
        "evidence": "据凯所言曾以此招劈断天上落雷，第一部最高穿甲奥义",
        "effect": {
          "kind": "damage",
          "mult": 1.65,
          "ignoreDefL": 0.28
        }
      },
      {
        "name": "水遁·大瀑布之术",
        "type": "主动招式",
        "tags": [
          "能量/气",
          "异能/术式"
        ],
        "attackForm": "范围洗地",
        "powerTier": "T3",
        "staCost": 18,
        "cd": 3,
        "desc": "召唤巨量水流冲击战场，造成 1.55 倍范围伤害",
        "evidence": "掀翻林地并冲垮大型建筑级别障碍",
        "effect": {
          "kind": "damage",
          "mult": 1.55
        }
      }
    ]
  },
  {
    "id": "edward_elric",
    "name": "爱德华·艾尔利克",
    "work": "钢之炼金术师",
    "tier": "T3",
    "isHuman": true,
    "tierEvidence": "VSBW 核定 8-C 爆楼级，无阵炼成可瞬间重构数层楼高巨型石柱、巨炮与高碳钢防线",
    "dcNote": "中范围地形改造、石刺突袭与分解炼金术",
    "setName": "真理之门炼金术",
    "basicAttackTags": [
      "物理",
      "异能/术式"
    ],
    "stats": {
      "atk": 8.35,
      "def": 8.15,
      "hp": 118,
      "spd": 3.3,
      "sta": 84,
      "tec": 88,
      "hax": 68,
      "res": 76
    },
    "traits": [
      {
        "name": "高速重塑防壁",
        "type": "常驻被动",
        "tags": [
          "异能/术式",
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T3",
        "staCost": 0,
        "cd": 0,
        "desc": "瞬间炼成岩石与金属壁障，提供 +1.0 防御对数与 20% 常规减伤",
        "evidence": "拍手瞬间即可拔起多层防壁挡下爆炸与强击",
        "effect": {
          "kind": "shield",
          "defBonusL": 1,
          "dmgReducePct": 0.2
        }
      },
      {
        "name": "炼金巨石尖刺阵列",
        "type": "主动招式",
        "tags": [
          "异能/术式",
          "物理"
        ],
        "attackForm": "范围洗地",
        "powerTier": "T3",
        "staCost": 16,
        "cd": 2,
        "desc": "地面涌出大范围尖刺与机械铠强袭，造成 1.65 倍伤害并无视 0.25 防御",
        "evidence": "对人造人战斗中频繁以整条街道级地形炼成压制敌手",
        "effect": {
          "kind": "damage",
          "mult": 1.65,
          "ignoreDefL": 0.25
        }
      }
    ]
  },
  {
    "id": "kurosaki_ichigo_sub",
    "name": "黑崎一护（代理死神篇）",
    "work": "死神",
    "tier": "T3",
    "isHuman": false,
    "tierEvidence": "严格限定现世代理死神篇（未卍解，对应基力安大虚战与双刀初悟），破坏力稳居爆楼级（8-C）",
    "dcNote": "巨型斩魄刀灵压斩击与初期月牙天冲剑压",
    "setName": "斩月（始解）",
    "stats": {
      "atk": 9.18,
      "def": 8.75,
      "hp": 128,
      "spd": 3.75,
      "sta": 86,
      "tec": 78,
      "hax": 35,
      "res": 76
    },
    "traits": [
      {
        "name": "月牙天冲（初期）",
        "type": "主动招式",
        "tags": [
          "能量/气",
          "物理"
        ],
        "attackForm": "范围洗地",
        "powerTier": "T3",
        "staCost": 18,
        "cd": 2,
        "desc": "挥动始解斩月释放高浓度灵压斩击，造成 1.8 倍伤害并无视 0.2 防御",
        "evidence": "浦原特训后一击斩碎场地岩柱并逼退基力安级大虚",
        "effect": {
          "kind": "damage",
          "mult": 1.8,
          "ignoreDefL": 0.2
        }
      },
      {
        "name": "灵压护体与硬抗韧性",
        "type": "常驻被动",
        "tags": [
          "能量/气"
        ],
        "attackForm": "无",
        "powerTier": "T3",
        "staCost": 0,
        "cd": 0,
        "desc": "死神高浓度灵压抵御常规冲击，提供 15% 减伤并每回合回复 5% HP",
        "evidence": "代理死神篇多次硬扛大型虚重击仍能持续挥刀反击",
        "effect": {
          "kind": "regen",
          "healPct": 0.05,
          "dmgReducePct": 0.15
        }
      }
    ]
  },
  {
    "id": "uzumaki_naruto_v1",
    "name": "漩涡鸣人（终结谷一尾）",
    "work": "火影忍者",
    "tier": "T4",
    "isHuman": true,
    "tierEvidence": "严格限定火影第一部终结谷一尾尾兽衣形态，朱红螺旋丸对拼咒印二千鸟炸毁整片瀑布岩壁（8-B 街区级）",
    "dcNote": "尾兽外衣咆哮冲击波与朱红螺旋丸爆破覆盖终结谷局部战场",
    "setName": "九尾查克拉外衣",
    "stats": {
      "atk": 10.82,
      "def": 10.75,
      "hp": 146,
      "spd": 4.15,
      "sta": 94,
      "tec": 86,
      "hax": 55,
      "res": 84
    },
    "traits": [
      {
        "name": "妖狐外衣再生",
        "type": "常驻被动",
        "tags": [
          "能量/气"
        ],
        "attackForm": "无",
        "powerTier": "T4",
        "staCost": 0,
        "cd": 0,
        "desc": "九尾查克拉包裹躯体自动愈合重伤，每回合回复 8% 最大血量并减伤 12%",
        "evidence": "被千鸟贯胸后数秒内依靠九尾查克拉完全愈合并爆发一尾形态",
        "effect": {
          "kind": "regen",
          "healPct": 0.1,
          "dmgReducePct": 0.15
        }
      },
      {
        "name": "朱红螺旋丸",
        "type": "主动招式",
        "tags": [
          "能量/气",
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T4",
        "staCost": 20,
        "cd": 3,
        "desc": "灌注九尾查克拉的暴走螺旋丸，造成 1.65 倍伤害并无视 0.25 防御",
        "evidence": "在终结谷瀑布与咒印二佐助黑千鸟对轰产生巨大球状能量爆炸",
        "effect": {
          "kind": "damage",
          "mult": 1.7,
          "ignoreDefL": 0.27
        }
      }
    ]
  },
  {
    "id": "okkotsu_yuta",
    "name": "乙骨忧太（完全显现·里香）",
    "work": "咒术回战",
    "tier": "T4",
    "isHuman": true,
    "tierEvidence": "仙台结界战与夏油杰百鬼夜行期间定位街区级（8-B），坐拥庞大咒力量、里香合击与纯爱炮",
    "dcNote": "高出力纯爱炮贯穿整条街区，具备反转术式与咒言控场",
    "setName": "特级咒术师·里香",
    "stats": {
      "atk": 11.26,
      "def": 11.1,
      "hp": 128,
      "spd": 4.2,
      "sta": 95,
      "tec": 88,
      "hax": 85,
      "res": 84
    },
    "traits": [
      {
        "name": "反转术式与庞大咒力护身",
        "type": "常驻被动",
        "tags": [
          "异能/术式"
        ],
        "attackForm": "无",
        "powerTier": "T4",
        "staCost": 0,
        "cd": 0,
        "desc": "庞大咒力强化防御并自我治疗，每回合回复 8% HP 并减免 12% 伤害",
        "evidence": "仙台结界连续车轮战中频繁使用反转术式再生重伤",
        "effect": {
          "kind": "regen",
          "healPct": 0.08,
          "dmgReducePct": 0.12
        }
      },
      {
        "name": "模仿咒言·纯爱炮（最大出力）",
        "type": "主动招式",
        "tags": [
          "异能/术式",
          "能量/气"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T4",
        "staCost": 20,
        "cd": 2,
        "desc": "以咒言定身抢出破绽后全力轰出最大出力纯爱炮，造成 1.74 倍穿防伤害并附带 16% 暴击",
        "evidence": "完全显现里香状态下同时动用模仿术式与高出力咒力炮正面压制特级对手",
        "effect": {
          "kind": "damage",
          "mult": 1.74,
          "ignoreDefL": 0.28,
          "critBonus": 0.16
        }
      }
    ]
  },
  {
    "id": "satou_kazuma",
    "name": "佐藤和真",
    "work": "为美好的世界献上祝福！",
    "tier": "T0",
    "isHuman": true,
    "tierEvidence": "异世界冒险者中略高于普通人的体格（T0），胜在极高幸运暴击、偷窃封印与灵活初级魔法",
    "dcNote": "单体近身短剑与初级冰冻/狙击，无范围破坏力",
    "setName": "鬼畜冒险者技巧",
    "stats": {
      "atk": 1.78,
      "def": 1.74,
      "hp": 88,
      "spd": 1,
      "sta": 68,
      "tec": 80,
      "hax": 58,
      "res": 55
    },
    "traits": [
      {
        "name": "Steal·偷窃",
        "type": "主动招式",
        "tags": [
          "异能/术式"
        ],
        "attackForm": "无",
        "powerTier": "T1",
        "staCost": 12,
        "cd": 3,
        "desc": "依托极高幸运夺走敌方武器或打乱节奏，造成 1.15 倍伤害并封印敌方主动技 1 回合",
        "evidence": "面对剑圣级对手仍能精准偷走魔剑使其丧失战力",
        "effect": {
          "kind": "seal",
          "mult": 1.15,
          "sealRounds": 1
        }
      },
      {
        "name": "致命狙击（Snipe）",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T1",
        "staCost": 14,
        "cd": 2,
        "desc": "拉弓狙击要害，造成 1.45 倍伤害并附带 25% 额外暴击率",
        "evidence": "超远距离必中弓术配合幸运判定极易触发暴击",
        "effect": {
          "kind": "damage",
          "mult": 1.45,
          "ignoreDefL": 0.2,
          "critBonus": 0.25
        }
      }
    ]
  },
  {
    "id": "megumin",
    "name": "惠惠",
    "work": "为美好的世界献上祝福！",
    "tier": "T0",
    "isHuman": true,
    "tierEvidence": "红魔族少女脆弱肉身（T0），全部魔力点满爆裂魔法（Explosion 达 T4 街区级毁灭当量）",
    "dcNote": "一发爆裂魔法炸平城堡/整片街区，放完后极度耗蓝进入乏力状态",
    "setName": "爆裂魔法至上",
    "basicAttackTags": [
      "物理"
    ],
    "stats": {
      "atk": 1.58,
      "def": 1.56,
      "hp": 74,
      "spd": 0.82,
      "sta": 45,
      "tec": 62,
      "hax": 60,
      "res": 50
    },
    "traits": [
      {
        "name": "Explosion·爆裂魔法",
        "type": "主动招式",
        "tags": [
          "异能/术式",
          "能量/气"
        ],
        "attackForm": "范围洗地",
        "powerTier": "T4",
        "staCost": 40,
        "cd": 6,
        "desc": "倾泻全魔力释放究极爆裂，造成 2.15 倍毁灭性伤害并无视 0.10 防御（超高耗蓝与超长 CD）",
        "evidence": "一击轰塌机动要塞护盾与大片城墙地形，但施放后立刻魔力枯竭",
        "effect": {
          "kind": "damage",
          "mult": 2.15,
          "ignoreDefL": 0.1
        }
      },
      {
        "name": "魔杖敲击",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T0",
        "staCost": 6,
        "cd": 1,
        "desc": "魔法冷却时的近身挣扎，造成 1.1 倍物理伤害",
        "evidence": "缺蓝时仅剩普通少女体能",
        "effect": {
          "kind": "damage",
          "mult": 1.1
        }
      }
    ]
  },
  {
    "id": "loid_forger",
    "name": "洛伊德·福杰（黄昏）",
    "work": "间谍过家家",
    "tier": "T1",
    "isHuman": true,
    "tierEvidence": "东国顶尖王牌间谍（VSBW 核定 9-C~9-B 下限），枪法、近身格斗与战局预判拉满",
    "dcNote": "单兵战术枪械与精密格斗，擅长读招反制",
    "setName": "WISE 王牌特工",
    "stats": {
      "atk": 3.78,
      "def": 3.55,
      "hp": 116,
      "spd": 2.45,
      "sta": 86,
      "tec": 92,
      "hax": 20,
      "res": 76
    },
    "traits": [
      {
        "name": "超精密战场预判",
        "type": "常驻被动",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T1",
        "staCost": 0,
        "cd": 0,
        "desc": "瞬间计算敌方弹道与攻击意图，提供 32% 预知闪避并打断高速连动",
        "evidence": "在爆炸烟雾与多人围攻中精确计算子弹与敌人脚步",
        "effect": {
          "kind": "precognition",
          "preDodgeRate": 0.32,
          "interruptBlitz": true
        }
      },
      {
        "name": "消音手枪点射与擒拿连击",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T1",
        "staCost": 14,
        "cd": 2,
        "desc": "精准射击弱点接擒拿重摔，造成 1.55 倍伤害并无视 0.25 防御",
        "evidence": "单人潜入瞬间制服全副武装恐怖分子小队",
        "effect": {
          "kind": "damage",
          "mult": 1.55,
          "ignoreDefL": 0.25
        }
      }
    ]
  },
  {
    "id": "emiya_kiritsugu",
    "name": "卫宫切嗣",
    "work": "Fate/Zero",
    "tier": "T1",
    "isHuman": true,
    "tierEvidence": "现代魔术师杀手（T1巅峰肉身），持有固有结界时间加速与专破异能防御的「起源弹」",
    "dcNote": "现代重火力与概念破魔子弹，面对高魔异能者极具威胁",
    "setName": "魔术师杀手",
    "stats": {
      "atk": 4.02,
      "def": 3.75,
      "hp": 120,
      "spd": 2.68,
      "sta": 82,
      "tec": 90,
      "hax": 82,
      "res": 75
    },
    "traits": [
      {
        "name": "固有时制御·四倍速",
        "type": "常驻被动",
        "tags": [
          "异能/术式",
          "时空"
        ],
        "attackForm": "无",
        "powerTier": "T2",
        "staCost": 0,
        "cd": 0,
        "desc": "加速自身体内时间流逝，提供 30% 闪避率",
        "evidence": "以二倍/三倍/四倍速躲避麻婆神父八极拳与高速狙击",
        "effect": {
          "kind": "dodge",
          "dodgeBonus": 0.3
        }
      },
      {
        "name": "起源弹（切断与结合）",
        "type": "主动招式",
        "tags": [
          "物理",
          "因果/概念"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T3",
        "staCost": 20,
        "cd": 3,
        "desc": "造成 1.55 倍穿透伤害（无视 0.3 防御），命中后尝试封印敌方异能/主动技 2 回合",
        "evidence": "击中肯尼斯礼装月灵髓液并直接烧毁其全身魔术回路",
        "effect": {
          "kind": "seal",
          "mult": 1.55,
          "ignoreDefL": 0.3,
          "sealRounds": 2
        }
      },
      {
        "name": "破魔反制",
        "type": "常驻被动",
        "tags": [
          "因果/概念"
        ],
        "attackForm": "无",
        "powerTier": "T3",
        "staCost": 0,
        "cd": 0,
        "desc": "针对带 [异能/术式] 标签的目标具备额外压制与抗性",
        "evidence": "专门针对魔术体系设计的暗杀战术",
        "effect": {
          "kind": "nullify",
          "nullifyTags": [
            "异能/术式"
          ]
        }
      },
      {
        "name": "Calico & 魔弹狙击",
        "type": "主动招式",
        "cooldown": 1,
        "tags": [
          "物理",
          "异能/术式"
        ],
        "effect": {
          "kind": "damage",
          "mult": 1.5,
          "ignoreDefL": 0.25
        },
        "attackForm": "聚能/穿透",
        "powerTier": "T1"
      }
    ]
  },
  {
    "id": "himura_kenshin",
    "name": "绯村剑心",
    "work": "浪客剑心",
    "tier": "T2",
    "isHuman": true,
    "tierEvidence": "超人类神速剑客（VSBW/汪吧公认 9-B 爆墙级，神速拔刀斩碎巨石与大型机关）",
    "dcNote": "单体极致超音速神速拔刀连斩",
    "setName": "飞天御剑流",
    "stats": {
      "atk": 7.05,
      "def": 6.65,
      "hp": 112,
      "spd": 3.3,
      "sta": 84,
      "tec": 96,
      "hax": 20,
      "res": 76
    },
    "traits": [
      {
        "name": "天翔龙闪",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T2",
        "staCost": 18,
        "cd": 3,
        "desc": "超越神速的二段拔刀奥义，造成 1.75 倍伤害并无视 0.25 防御",
        "evidence": "左脚踏前超越极限拔刀，制造真空强风卷入对手再斩",
        "effect": {
          "kind": "damage",
          "mult": 1.75,
          "ignoreDefL": 0.25
        }
      },
      {
        "name": "心眼见切",
        "type": "常驻被动",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T2",
        "staCost": 0,
        "cd": 0,
        "desc": "凭借剑豪直觉预判攻势，提供 30% 预知闪避",
        "evidence": "面对志志雄与宗次郎神速步法仍能读招反击",
        "effect": {
          "kind": "precognition",
          "preDodgeRate": 0.3,
          "interruptBlitz": true
        }
      }
    ]
  },
  {
    "id": "guts_berserk",
    "name": "格斯（黑衣剑士）",
    "work": "剑风传奇",
    "tier": "T2",
    "isHuman": true,
    "tierEvidence": "VSBW 与汪吧公认爆墙级巅峰（9-B ~ 9-A 下限，挥舞百公斤斩龙剑斩断使徒与石柱）",
    "dcNote": "极重剑压劈砍、义手大炮近距离爆破与惊人生命韧性",
    "setName": "黑色剑士武装",
    "stats": {
      "atk": 6.65,
      "def": 6.2,
      "hp": 138,
      "spd": 2.85,
      "sta": 92,
      "tec": 86,
      "hax": 25,
      "res": 85
    },
    "traits": [
      {
        "name": "斩龙剑重劈",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T2",
        "staCost": 16,
        "cd": 2,
        "desc": "全力挥动百斤巨剑劈砍，造成 1.7 倍伤害并无视 0.25 防御",
        "evidence": "一击将穿甲重骑士连人带马连同身后石柱一刀两断",
        "effect": {
          "kind": "damage",
          "mult": 1.58,
          "ignoreDefL": 0.25
        }
      },
      {
        "name": "死战不退的韧性",
        "type": "常驻被动",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T2",
        "staCost": 0,
        "cd": 0,
        "desc": "习惯在绝境浴血奋战，常驻减免 18% 常规伤害",
        "evidence": "全身多处骨折与穿刺伤下仍能挥剑反杀使徒",
        "effect": {
          "kind": "regen",
          "healPct": 0.04,
          "dmgReducePct": 0.1
        }
      }
    ]
  },
  {
    "id": "bruno_bucciarati",
    "name": "布鲁诺·布加拉提",
    "work": "JOJO的奇妙冒险",
    "tier": "T2",
    "isHuman": true,
    "tierEvidence": "黄金之风五部主力替身「钢链手指」（速度/破坏力均为爆墙高阶，与常规近战替身周旋）",
    "dcNote": "单体高密连打与拉链分解/地形穿行规避",
    "setName": "钢链手指",
    "stats": {
      "atk": 6,
      "def": 5.3,
      "hp": 108,
      "spd": 3.1,
      "sta": 86,
      "tec": 92,
      "hax": 78,
      "res": 82
    },
    "traits": [
      {
        "name": "拉链空间隐匿",
        "type": "常驻被动",
        "tags": [
          "物理",
          "时空"
        ],
        "attackForm": "无",
        "powerTier": "T2",
        "staCost": 0,
        "cd": 0,
        "desc": "在地面或自身拉开拉链躲入夹缝，提供 28% 闪避率",
        "evidence": "在列车与教堂战中频繁以拉链分解自身规避致命斩击",
        "effect": {
          "kind": "dodge",
          "dodgeBonus": 0.28
        }
      },
      {
        "name": "Ari Ari Ari·拉链分解连打",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T2",
        "staCost": 16,
        "cd": 2,
        "desc": "高速替身连打打入拉链解体目标，造成 1.65 倍伤害并无视 0.28 防御",
        "evidence": "正面突破近战替身防御并将其身体拉链拆解",
        "effect": {
          "kind": "damage",
          "mult": 1.65,
          "ignoreDefL": 0.28
        }
      }
    ]
  },
  {
    "id": "jogo_wangba",
    "name": "漏瑚（汪吧版）",
    "work": "咒术回战",
    "tier": "T4",
    "isHuman": false,
    "tierEvidence": "汪吧爆楼巅峰/街区守门员标准（VSBW 动画版像素测算达 Low 7-C，本卡采用汪吧保守实绩定位 T3 巅峰）",
    "dcNote": "大范围高热岩浆洗地与领域「盖棺铁围山」，极之番陨落可达 T4 门槛",
    "setName": "特级咒灵·火炎",
    "basicAttackTags": [
      "异能/术式",
      "能量/气"
    ],
    "stats": {
      "atk": 10.92,
      "def": 10.55,
      "hp": 112,
      "spd": 3.8,
      "sta": 92,
      "tec": 86,
      "hax": 85,
      "res": 82
    },
    "traits": [
      {
        "name": "盖棺铁围山",
        "type": "领域结界",
        "tags": [
          "异能/术式",
          "能量/气"
        ],
        "attackForm": "范围洗地",
        "powerTier": "T4",
        "staCost": 26,
        "cd": 5,
        "desc": "必中熔岩领域持续 2 回合，攻击对数 +0.2，每回合造成 0.65 倍必中灼烧斩击",
        "evidence": "领域内瞬间形成极高热熔岩地形并降下必中巨岩攻击",
        "effect": {
          "kind": "domain",
          "duration": 2,
          "stunRounds": 0,
          "guaranteedHit": true,
          "atkBonusL": 0.2,
          "dotMult": 0.72,
          "endBurstMult": 1.4
        }
      },
      {
        "name": "极之番·陨",
        "type": "主动招式",
        "tags": [
          "异能/术式",
          "物理"
        ],
        "attackForm": "范围洗地",
        "powerTier": "T4",
        "staCost": 24,
        "cd": 4,
        "desc": "召唤巨大熔岩陨石砸落，造成 1.95 倍大范围高热伤害",
        "evidence": "涉谷事变中砸毁大片大楼与周边街道（但速度较慢）",
        "effect": {
          "kind": "damage",
          "mult": 1.72,
          "ignoreDefL": 0.28
        }
      }
    ]
  },
  {
    "id": "yagami_iori",
    "name": "八神庵",
    "work": "拳皇",
    "tier": "T3",
    "isHuman": true,
    "tierEvidence": "拳皇三神器家族顶级格斗家（爆楼级，苍炎爆发与八稚女可轰穿建筑墙壁）",
    "dcNote": "单体高连击抓投体术配合苍炎爆破",
    "setName": "八神流古武术",
    "stats": {
      "atk": 8.65,
      "def": 8.45,
      "hp": 128,
      "spd": 3.55,
      "sta": 88,
      "tec": 92,
      "hax": 50,
      "res": 80
    },
    "traits": [
      {
        "name": "禁千二百十一式·八稚女",
        "type": "主动招式",
        "tags": [
          "物理",
          "能量/气"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T3",
        "staCost": 20,
        "cd": 3,
        "desc": "突进乱抓接苍炎爆破，造成 1.75 倍伤害并无视 0.25 防御",
        "evidence": "拳皇系列招牌超必杀，瞬间多段撕裂并引爆苍炎",
        "effect": {
          "kind": "damage",
          "mult": 1.75,
          "ignoreDefL": 0.25
        }
      },
      {
        "name": "苍炎护体·鬼步幻影",
        "type": "常驻被动",
        "tags": [
          "物理",
          "能量/气"
        ],
        "effect": {
          "kind": "dodge",
          "dodgeBonus": 0.22
        },
        "attackForm": "无",
        "powerTier": "T3"
      }
    ]
  },
  {
    "id": "gaara_p1",
    "name": "我爱罗（第一部·君麻吕战）",
    "work": "火影忍者",
    "tier": "T3",
    "isHuman": true,
    "tierEvidence": "火影第一部佐助夺还篇，流沙瀑流与砂瀑大葬直接覆盖整片森林并压碎岩层（8-C 爆楼级）",
    "dcNote": "大范围流沙掩埋与自动护主绝对防御砂之盾",
    "setName": "守鹤砂遁",
    "basicAttackTags": [
      "异能/术式",
      "物理"
    ],
    "stats": {
      "atk": 9.4,
      "def": 6.4,
      "hp": 116,
      "spd": 3.3,
      "sta": 92,
      "tec": 80,
      "hax": 60,
      "res": 82
    },
    "traits": [
      {
        "name": "绝对防御·砂之盾",
        "type": "常驻被动",
        "tags": [
          "异能/术式",
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T3",
        "staCost": 0,
        "cd": 0,
        "desc": "砂砾自动护体，提供 +3.4 防御对数与 22% 减伤（真实肉身脆但砂盾极厚）",
        "evidence": "自主挡下极高速攻击与强力爆破",
        "effect": {
          "kind": "shield",
          "defBonusL": 3,
          "dmgReducePct": 0.22
        }
      },
      {
        "name": "流沙瀑流·砂瀑大葬",
        "type": "主动招式",
        "tags": [
          "异能/术式",
          "物理"
        ],
        "attackForm": "范围洗地",
        "powerTier": "T3",
        "staCost": 22,
        "cd": 2,
        "desc": "掀起海啸般流沙碾压目标，造成 1.7 倍伤害并无视 0.25 防御",
        "evidence": "将整片森林化为流沙并产生巨大地下挤压压力",
        "effect": {
          "kind": "damage",
          "mult": 1.7,
          "ignoreDefL": 0.25
        }
      }
    ]
  },
  {
    "id": "mahoraga",
    "name": "八握剑异戒神将魔虚罗（汪吧版）",
    "work": "咒术回战",
    "tier": "T4",
    "isHuman": false,
    "tierEvidence": "十影法最强式神（街区级 8-B，低于五条/宿傩，涉谷硬吃伏魔御厨子斩击并持续适应）",
    "dcNote": "高耐久近战巨怪与退魔之剑，具备越战越强的法轮适应与再生",
    "setName": "十影法式神",
    "stats": {
      "atk": 11.12,
      "def": 11.08,
      "hp": 158,
      "spd": 4.05,
      "sta": 94,
      "tec": 78,
      "hax": 88,
      "res": 90
    },
    "traits": [
      {
        "name": "法轮转动·适应与再生",
        "type": "常驻被动",
        "tags": [
          "因果/概念",
          "异能/术式"
        ],
        "attackForm": "无",
        "powerTier": "T4",
        "staCost": 0,
        "cd": 0,
        "desc": "受击后法轮转动适应一切现象，每回合回复 10% HP 并常驻减伤 20%",
        "evidence": "硬吃宿傩大量斩击后迅速适应并恢复断肢与躯干",
        "effect": {
          "kind": "regen",
          "healPct": 0.13,
          "dmgReducePct": 0.24
        }
      },
      {
        "name": "退魔之剑·正面重斩",
        "type": "主动招式",
        "tags": [
          "物理",
          "异能/术式"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T4",
        "staCost": 16,
        "cd": 2,
        "desc": "挥动腕部退魔之剑斩击，造成 1.55 倍伤害并无视 0.25 防御",
        "evidence": "一击将宿傩击飞数栋大楼外并切穿大楼结构",
        "effect": {
          "kind": "damage",
          "mult": 1.65,
          "ignoreDefL": 0.28
        }
      }
    ]
  },
  {
    "id": "crocodile_alabasta",
    "name": "沙·克洛克达尔（阿拉巴斯坦篇·汪吧版）",
    "work": "海贼王",
    "tier": "T4",
    "isHuman": true,
    "tierEvidence": "阿拉巴斯坦篇七武海（街区级 8-B，沙沙果实制造干裂大地与大型沙暴，自然系元素化免疫常规物攻）",
    "dcNote": "大范围沙暴洗地与侵蚀轮回水分抽干，弱点为液体或高阶特殊机制",
    "setName": "自然系·沙沙果实",
    "stats": {
      "atk": 10.76,
      "def": 10.68,
      "hp": 124,
      "spd": 3.85,
      "sta": 90,
      "tec": 86,
      "hax": 78,
      "res": 82
    },
    "traits": [
      {
        "name": "自然系·沙化元素免疫",
        "type": "常驻被动",
        "tags": [
          "异能/术式",
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T4",
        "staCost": 0,
        "cd": 0,
        "desc": "身体化为流沙规避大部分常规物理与低阶冲击，提供 32% 闪避与 15% 减伤",
        "evidence": "未沾水前免疫普通刀剑、枪械与常规物理打击",
        "effect": {
          "kind": "dodge",
          "dmgReducePct": 0.15,
          "dodgeBonus": 0.32
        }
      },
      {
        "name": "侵蚀轮回·沙漠宝刀",
        "type": "主动招式",
        "tags": [
          "异能/术式",
          "能量/气"
        ],
        "attackForm": "范围洗地",
        "powerTier": "T4",
        "staCost": 22,
        "cd": 3,
        "desc": "沙刃劈裂地面并吸干目标水分，造成 1.65 倍伤害并附带 2 回合禁疗",
        "evidence": "一击将整片王宫广场与地下遗址撕裂并沙漠化",
        "effect": {
          "kind": "damage",
          "mult": 1.65,
          "ignoreDefL": 0.25,
          "antiHealRounds": 2
        }
      }
    ]
  },
  {
    "id": "rintarou_okabe",
    "name": "冈部伦太郎",
    "work": "命运石之门",
    "tier": "T0",
    "isHuman": true,
    "tierEvidence": "普通大学生体质（VSBW 10-B），战力核心在于世界线收束预知（Reading Steiner）与时间跳跃带来的极高容错与情报先手",
    "dcNote": "纯人类肉搏与未来道具辅助，无任何范围破坏力",
    "setName": "命运石之门观测者",
    "stats": {
      "atk": 1.75,
      "def": 1.75,
      "hp": 84,
      "spd": 0.85,
      "sta": 64,
      "tec": 36,
      "hax": 74,
      "res": 76
    },
    "basicAttackTags": [
      "物理"
    ],
    "traits": [
      {
        "name": "Reading Steiner·世界线观测",
        "type": "常驻被动",
        "tags": [
          "时空",
          "因果/概念"
        ],
        "attackForm": "无",
        "powerTier": "T1",
        "staCost": 0,
        "cd": 0,
        "desc": "保留跨世界线记忆并预判收束节点，提升闪避、减伤并具备时空抗性",
        "evidence": "历经数百次时间跳跃仍保持自我观测连续性，熟悉收束致命节点",
        "effect": {
          "kind": "precognition",
          "dodgeBonus": 0.05,
          "dmgReducePct": 0.08,
          "precognition": true,
          "resistTags": [
            "时空",
            "因果/概念",
            "精神/灵魂"
          ],
          "preDodgeRate": 0.18,
          "interruptBlitz": true
        }
      },
      {
        "name": "时间跳跃机（D-Mail回溯）",
        "type": "主动招式",
        "tags": [
          "时空"
        ],
        "attackForm": "无",
        "powerTier": "T2",
        "staCost": 14,
        "cd": 4,
        "desc": "将意识发回过去重构站位与战术，回复 16% 生命并小幅反击敌方破绽",
        "evidence": "在α/β世界线中反复以时间跳跃规避致命死局并反制敌方行动",
        "effect": {
          "kind": "regen",
          "healPct": 0.09,
          "mult": 0.65,
          "cleanDebuff": true,
          "dmgReducePct": 0.08
        }
      }
    ]
  },
  {
    "id": "yugi_muto_dark",
    "name": "武藤游戏（暗游戏·黑暗游戏版）",
    "work": "游戏王（早期漫画）",
    "tier": "T0",
    "isHuman": true,
    "tierEvidence": "肉体仍为普通高中生（VSBW 10-B，禁用三幻神），依靠千年积木开启“黑暗游戏”规则惩罚与精神粉碎（Mind Crush）打击对手灵魂",
    "dcNote": "无物理破坏力，伤害集中于规则反噬与精神崩溃",
    "setName": "千年积木的黑暗决斗",
    "stats": {
      "atk": 1.75,
      "def": 1.8,
      "hp": 92,
      "spd": 0.95,
      "sta": 70,
      "tec": 76,
      "hax": 82,
      "res": 78
    },
    "basicAttackTags": [
      "精神/灵魂"
    ],
    "traits": [
      {
        "name": "千年积木·黑暗游戏守护",
        "type": "常驻被动",
        "tags": [
          "因果/概念",
          "精神/灵魂"
        ],
        "attackForm": "无",
        "powerTier": "T2",
        "staCost": 0,
        "cd": 0,
        "desc": "双灵魂共存并受千年积木庇护，大幅抵抗精神/因果攻击并提升先手命中",
        "evidence": "帕伽索斯千年眼难以彻底读心，多次免疫并反制精神侵蚀",
        "effect": {
          "kind": "shield",
          "dmgReducePct": 0.12,
          "dodgeBonus": 0.1,
          "resistTags": [
            "精神/灵魂",
            "因果/概念"
          ],
          "defBonusL": 0.12
        }
      },
      {
        "name": "惩罚游戏·Mind Crush（心灵粉碎）",
        "type": "主动招式",
        "tags": [
          "精神/灵魂",
          "因果/概念"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T2",
        "staCost": 16,
        "cd": 3,
        "desc": "对违反游戏规则者降下心灵粉碎惩罚，造成 1.45 倍灵魂穿防伤害并封印 1 回合",
        "evidence": "在早期黑暗游戏及决斗者王国多次以 Mind Crush 击碎对手恶念使其昏迷",
        "effect": {
          "kind": "seal",
          "mult": 1.45,
          "ignoreDefL": 0.25,
          "sealRounds": 1
        }
      },
      {
        "name": "黑魔导·黑魔导爆裂破",
        "type": "主动招式",
        "cooldown": 2,
        "tags": [
          "异能/术式"
        ],
        "effect": {
          "kind": "damage",
          "mult": 1.48,
          "ignoreDefL": 0.18
        },
        "attackForm": "范围洗地",
        "powerTier": "T0"
      }
    ]
  },
  {
    "id": "senku_ishigami",
    "name": "石神千空",
    "work": "Dr. STONE 新石纪",
    "tier": "T0",
    "isHuman": true,
    "tierEvidence": "肉体极弱的普通高中生（VSBW 10-B），但借助硝化甘油纸飞机与石化装置（Medusa）可打出 T1~T2 级越级科学杀伤",
    "dcNote": "本体毫无近战抗打能力，依赖黑火药/硝化甘油爆破与石化光束",
    "setName": "科学王国总司令",
    "stats": {
      "atk": 1.6,
      "def": 1.56,
      "hp": 74,
      "spd": 0.84,
      "sta": 56,
      "tec": 36,
      "hax": 72,
      "res": 68
    },
    "basicAttackTags": [
      "物理"
    ],
    "traits": [
      {
        "name": "硝化甘油爆破纸飞机",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "范围洗地",
        "powerTier": "T1",
        "staCost": 16,
        "cd": 3,
        "desc": "以精准弹道投掷涂覆硝化甘油的纸飞机引发爆轰，造成 1.32 倍爆发伤害",
        "evidence": "VSBW 测算千空投掷的爆破纸飞机达 79.4 kJ（9-B 爆墙门槛）",
        "effect": {
          "kind": "damage",
          "mult": 1.32,
          "ignoreDefL": 0.1,
          "critBonus": 0.12
        }
      },
      {
        "name": "石化装置·Medusa（低功率脉冲）",
        "type": "主动招式",
        "tags": [
          "异能/术式"
        ],
        "attackForm": "范围洗地",
        "powerTier": "T2",
        "staCost": 18,
        "cd": 4,
        "desc": "触发迷你石化光束压制敌方行动，造成 1.15 倍无视部分防御伤害并封印 1 回合",
        "evidence": "利用科学计算精确控制石化装置半径与时机逆转战局",
        "effect": {
          "kind": "seal",
          "mult": 1.15,
          "ignoreDefL": 0.12,
          "sealRounds": 1
        }
      }
    ]
  },
  {
    "id": "l_lawliet",
    "name": "L·罗莱特",
    "work": "死亡笔记",
    "tier": "T1",
    "isHuman": true,
    "tierEvidence": "具备极强卡波耶拉体术与反狙击反应（VSBW 真人版 9-C / 漫画顶级人类 10-A~9-C），以极高智商、替身诱饵与反制情报著称",
    "dcNote": "常规侦探近身格斗与闪光弹/陷阱辅助，专克即死与暗算",
    "setName": "世界第一名侦探",
    "stats": {
      "atk": 3.15,
      "def": 3.05,
      "hp": 104,
      "spd": 2.05,
      "sta": 82,
      "tec": 72,
      "hax": 72,
      "res": 80
    },
    "basicAttackTags": [
      "物理"
    ],
    "traits": [
      {
        "name": "真名隐匿与死士替身",
        "type": "常驻被动",
        "tags": [
          "因果/概念"
        ],
        "attackForm": "无",
        "powerTier": "T1",
        "staCost": 0,
        "cd": 0,
        "desc": "从不暴露真实身份并预设替身诱饵，免疫或大幅削弱因果/精神锁敌并提升闪避",
        "evidence": "用林德·L·泰勒诱饵一举锁定夜神月所在地区，极难被常规情报锁死",
        "effect": {
          "kind": "precognition",
          "dodgeBonus": 0.18,
          "dmgReducePct": 0.12,
          "precognition": true,
          "resistTags": [
            "因果/概念",
            "精神/灵魂"
          ],
          "preDodgeRate": 0.26,
          "interruptBlitz": true
        }
      },
      {
        "name": "卡波耶拉飞踢·闪光陷阱",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T1",
        "staCost": 14,
        "cd": 2,
        "desc": "以出其不意的卡波耶拉踢击配合闪光震慑，造成 1.50 倍伤害并打乱敌方技能",
        "evidence": "与夜神月对打毫不落于下风，并能迅速制服武装人员",
        "effect": {
          "kind": "damage",
          "mult": 1.5,
          "ignoreDefL": 0.15,
          "critBonus": 0.2
        }
      }
    ]
  },
  {
    "id": "joker_tdk",
    "name": "小丑（黑暗骑士版）",
    "work": "蝙蝠侠：黑暗骑士",
    "tier": "T1",
    "isHuman": true,
    "tierEvidence": "街头级疯狂格斗与高抗痛肉体（VSBW 9-C 肉体，火箭筒/诡雷可达 9-A/8-C 准备伤害），擅长混乱陷阱与心理瓦解",
    "dcNote": "匕首、铁棒、手榴弹与预设炸药诡雷，主打高混乱换血",
    "setName": "哥谭混沌代理者",
    "stats": {
      "atk": 3.35,
      "def": 3.15,
      "hp": 110,
      "spd": 2,
      "sta": 82,
      "tec": 72,
      "hax": 60,
      "res": 78
    },
    "basicAttackTags": [
      "物理"
    ],
    "traits": [
      {
        "name": "疯狂抗痛与无序诡计",
        "type": "常驻被动",
        "tags": [
          "物理",
          "精神/灵魂"
        ],
        "attackForm": "无",
        "powerTier": "T1",
        "staCost": 0,
        "cd": 0,
        "desc": "笑着承受蝙蝠侠审讯痛殴仍能反制，减伤 14% 并具备高精神抗性",
        "evidence": "审讯室承受重击毫无动摇，并在街头正面翻车后迅速起身继续行动",
        "effect": {
          "kind": "shield",
          "dmgReducePct": 0.14,
          "dodgeBonus": 0.08,
          "resistTags": [
            "精神/灵魂"
          ],
          "defBonusL": 0.12
        }
      },
      {
        "name": "RPG火箭筒·连环诡雷",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "范围洗地",
        "powerTier": "T2",
        "staCost": 18,
        "cd": 2,
        "desc": "冷不防掏出火箭筒与诡雷爆破，造成 1.65 倍爆发伤害",
        "evidence": "街头伏击直接重创蝙蝠战车，并屡次以炸药陷阱挟持战局",
        "effect": {
          "kind": "damage",
          "mult": 1.65,
          "ignoreDefL": 0.18,
          "critBonus": 0.15
        }
      }
    ]
  },
  {
    "id": "ip_man_yen",
    "name": "叶问（甄子丹版）",
    "work": "叶问系列",
    "tier": "T1",
    "isHuman": true,
    "tierEvidence": "巅峰武术宗师（VSBW 9-C+ 街头巅峰），以极高攻速连击（日字冲拳）、听桥卸力与近战技巧压制同级格斗家",
    "dcNote": "纯近身咏春拳脚，无远程武器但贴身连打极密",
    "setName": "咏春一代宗师",
    "stats": {
      "atk": 3.58,
      "def": 3.4,
      "hp": 114,
      "spd": 2.3,
      "sta": 86,
      "tec": 92,
      "hax": 25,
      "res": 72
    },
    "basicAttackTags": [
      "物理"
    ],
    "traits": [
      {
        "name": "咏春听桥·消打并济",
        "type": "常驻被动",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T1",
        "staCost": 0,
        "cd": 0,
        "desc": "贴身以问路手卸力化劲，提升 15% 闪避与 14% 减伤",
        "evidence": "面对洪震南、泰森及十名空手道黑带围攻皆能以巧破力",
        "effect": {
          "kind": "dodge",
          "dodgeBonus": 0.15,
          "dmgReducePct": 0.14
        }
      },
      {
        "name": "连环日字冲拳",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T1",
        "staCost": 14,
        "cd": 2,
        "desc": "中线极速连击要害，打出 1.55 倍精准伤害并带高暴击倾向",
        "evidence": "三分钟内以疾风骤雨般的日字冲拳击溃三浦将军与空手道众",
        "effect": {
          "kind": "damage",
          "mult": 1.55,
          "ignoreDefL": 0.15,
          "critBonus": 0.25
        }
      }
    ]
  },
  {
    "id": "arthur_morgan",
    "name": "亚瑟·摩根",
    "work": "荒野大镖客：救赎2",
    "tier": "T1",
    "isHuman": true,
    "tierEvidence": "爆墙门槛级体格与耐力（VSBW 9-B，可承受高威力枪击与猛兽扑咬），配合“死神之眼”实现极速精准点射",
    "dcNote": "左轮双枪、杠杆步枪与炸药，擅长中距离瞬间倾泻火力",
    "setName": "范德林德神枪手",
    "stats": {
      "atk": 3.62,
      "def": 3.3,
      "hp": 118,
      "spd": 2.45,
      "sta": 84,
      "tec": 84,
      "hax": 42,
      "res": 68
    },
    "basicAttackTags": [
      "物理"
    ],
    "traits": [
      {
        "name": "亡命徒坚韧",
        "type": "常驻被动",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T1",
        "staCost": 0,
        "cd": 0,
        "desc": "极强战场求生韧性，获得 14% 减伤并提升反击命中",
        "evidence": "中弹、跌落、肉搏灰熊后仍能持续高速拔枪作战",
        "effect": {
          "kind": "shield",
          "dmgReducePct": 0.14,
          "dodgeBonus": 0.08,
          "defBonusL": 0.12
        }
      },
      {
        "name": "死神之眼·极速六连射",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T1",
        "staCost": 16,
        "cd": 2,
        "desc": "进入死神之眼慢放视野连射要害，造成 1.65 倍破防重击",
        "evidence": "拔枪瞬间连续精准击毙多名传奇枪手与武装骑兵",
        "effect": {
          "kind": "damage",
          "mult": 1.65,
          "ignoreDefL": 0.2,
          "critBonus": 0.25
        }
      }
    ]
  },
  {
    "id": "polnareff_sc",
    "name": "波鲁纳雷夫（银色战车）",
    "work": "JOJO的奇妙冒险 第三部",
    "tier": "T3",
    "isHuman": true,
    "tierEvidence": "星尘斗士主力近战替身使者（VSBW 9-A ~ High 8-C），银色战车具备极高剑速与近身精密斩击能力",
    "dcNote": "细剑高速刺击与残像压制，本体防御需依赖替身护体",
    "setName": "银色战车剑豪",
    "stats": {
      "atk": 8.95,
      "def": 8.3,
      "hp": 114,
      "spd": 4.45,
      "sta": 84,
      "tec": 90,
      "hax": 52,
      "res": 68
    },
    "basicAttackTags": [
      "物理"
    ],
    "traits": [
      {
        "name": "卸甲狂速·残像剑舞",
        "type": "常驻被动",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T3",
        "staCost": 0,
        "cd": 0,
        "desc": "银色战车脱去盔甲后速度暴涨，提供 22% 闪避与 10% 伤害减免",
        "evidence": "脱甲后制造出多个高速残像，正面对决亚空瘴气与倒吊男光速轨迹",
        "effect": {
          "kind": "dodge",
          "dodgeBonus": 0.16,
          "dmgReducePct": 0.1
        }
      },
      {
        "name": "千本精密连刺·剑刃弹射",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T3",
        "staCost": 16,
        "cd": 2,
        "desc": "狂风暴雨般的细剑突刺，造成 1.60 倍穿透伤害且极易暴击",
        "evidence": "一瞬间斩碎空中飞火与硬币，并能弹射剑刃出其不意狙击",
        "effect": {
          "kind": "damage",
          "mult": 1.48,
          "ignoreDefL": 0.2,
          "critBonus": 0.22
        }
      }
    ]
  },
  {
    "id": "kento_nanami",
    "name": "七海建人",
    "work": "咒术回战",
    "tier": "T3",
    "isHuman": true,
    "tierEvidence": "一级咒术师中坚（VSBW 8-B 街区级，汪吧亦为街区主力），依靠十划咒法强制弱点打击与“加班束缚”高额增伤",
    "dcNote": "钝刀贴身劈砍与“瓦落瓦落”崩塌洗地，擅长精准破防",
    "setName": "十划咒法·加班束缚",
    "stats": {
      "atk": 8.55,
      "def": 8.5,
      "hp": 132,
      "spd": 3.15,
      "sta": 88,
      "tec": 86,
      "hax": 66,
      "res": 76
    },
    "basicAttackTags": [
      "物理",
      "异能/术式"
    ],
    "traits": [
      {
        "name": "束缚·加班时间",
        "type": "常驻被动",
        "tags": [
          "异能/术式"
        ],
        "attackForm": "无",
        "powerTier": "T4",
        "staCost": 0,
        "cd": 0,
        "desc": "进入加班状态后咒力上限解放，提升防御与稳定性（14% 减伤与抗性加成）",
        "evidence": "以工作时间限制自身咒力换取加班时段 110%~120% 出力爆发",
        "effect": {
          "kind": "shield",
          "dmgReducePct": 0.14,
          "atkBonusL": 0.1,
          "resistTags": [
            "异能/术式",
            "精神/灵魂"
          ],
          "defBonusL": 0.12
        }
      },
      {
        "name": "十划咒法·黑闪连击",
        "type": "主动招式",
        "tags": [
          "物理",
          "异能/术式"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T4",
        "staCost": 18,
        "cd": 2,
        "desc": "在目标 7:3 比例线上强行制造弱点劈砍，造成 1.62 倍高穿防伤害并带高暴击",
        "evidence": "曾保持连续四次黑闪记录，对真人及特级咒灵造成有效重创",
        "effect": {
          "kind": "damage",
          "mult": 1.62,
          "ignoreDefL": 0.28,
          "critBonus": 0.25
        }
      }
    ]
  },
  {
    "id": "aoi_todo",
    "name": "东堂葵",
    "work": "咒术回战",
    "tier": "T3",
    "isHuman": true,
    "tierEvidence": "一级咒术师巅峰近战（VSBW 8-B 街区级），硬体魄配合高频“不义游戏”换位极大提升闪避与突袭效率",
    "dcNote": "纯粹近战重拳与黑闪爆发，极度擅长打乱敌方节奏",
    "setName": "不义游戏近战狂",
    "stats": {
      "atk": 8.6,
      "def": 8.55,
      "hp": 136,
      "spd": 3.35,
      "sta": 90,
      "tec": 85,
      "hax": 72,
      "res": 74
    },
    "basicAttackTags": [
      "物理",
      "异能/术式"
    ],
    "traits": [
      {
        "name": "不义游戏（Boogie Woogie）",
        "type": "常驻被动",
        "tags": [
          "时空",
          "异能/术式"
        ],
        "attackForm": "无",
        "powerTier": "T4",
        "staCost": 0,
        "cd": 0,
        "desc": "拍手瞬间置换双方位置，获得 22% 闪避与 10% 减伤，专治笨重远程弹幕",
        "evidence": "在花御与真人战中以超高频拍手换位令对手完全摸不到攻击节奏",
        "effect": {
          "kind": "dodge",
          "dodgeBonus": 0.16,
          "dmgReducePct": 0.1
        }
      },
      {
        "name": "超智商预判·黑闪重拳",
        "type": "主动招式",
        "tags": [
          "物理",
          "异能/术式"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T4",
        "staCost": 16,
        "cd": 2,
        "desc": "假动作拍手接黑闪全力轰击，造成 1.65 倍伤害",
        "evidence": "单挑正面碾压数只一级咒灵并协同虎杖打穿花御防御",
        "effect": {
          "kind": "damage",
          "mult": 1.65,
          "ignoreDefL": 0.2,
          "critBonus": 0.25
        }
      }
    ]
  },
  {
    "id": "alexander_anderson",
    "name": "亚历山大·安德森",
    "work": "地狱之歌（Hellsing）",
    "tier": "T3",
    "isHuman": true,
    "tierEvidence": "梵蒂冈十三课“再生者”王牌（VSBW 8-B 街区级），自带高速自愈、圣经结界封锁与爱莲娜的圣钉爆发",
    "dcNote": "神圣铳剑高速斩击与圣经结界空间封锁，专克异能与不死系",
    "setName": "神枪之剑·再生神父",
    "stats": {
      "atk": 9.75,
      "def": 9.5,
      "hp": 145,
      "spd": 3.85,
      "sta": 88,
      "tec": 84,
      "hax": 76,
      "res": 82
    },
    "basicAttackTags": [
      "物理",
      "异能/术式"
    ],
    "traits": [
      {
        "name": "再生者体质·圣经结界",
        "type": "常驻被动",
        "tags": [
          "异能/术式"
        ],
        "attackForm": "无",
        "powerTier": "T3",
        "staCost": 0,
        "cd": 0,
        "desc": "人工改造的超高速再生配合神圣抗性，每回合恢复 6% 生命并减伤 10%",
        "evidence": "头部中弹、断肢后瞬间愈合继续狂攻，并能以圣经结界封锁传送",
        "effect": {
          "kind": "regen",
          "healPct": 0.06,
          "dmgReducePct": 0.1,
          "resistTags": [
            "异能/术式",
            "精神/灵魂",
            "时空"
          ]
        }
      },
      {
        "name": "祝福铳剑乱舞·圣光制裁",
        "type": "主动招式",
        "tags": [
          "物理",
          "异能/术式"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T3",
        "staCost": 18,
        "cd": 2,
        "desc": "投掷附带神圣破坏力的铳剑齐射，造成 1.68 倍穿透伤害",
        "evidence": "正面与常态阿卡多拼刀对射将其砍成碎块",
        "effect": {
          "kind": "damage",
          "mult": 1.68,
          "ignoreDefL": 0.25,
          "critBonus": 0.15
        }
      }
    ]
  },
  {
    "id": "bondrewd",
    "name": "黎明卿·波多尔多",
    "work": "来自深渊",
    "tier": "T3",
    "isHuman": false,
    "tierEvidence": "白笛遗物武装形态（VSBW 8-B 街区级），拥有高速反应、枢机归还之光（Sparagmos）穿透光束与弹药包免死替身",
    "dcNote": "高能切割光束、诅咒针与诱导光弹，持久战与换伤极强",
    "setName": "深渊白笛·新世黎明",
    "stats": {
      "atk": 9.8,
      "def": 9.4,
      "hp": 125,
      "spd": 3.8,
      "sta": 86,
      "tec": 84,
      "hax": 82,
      "res": 80
    },
    "basicAttackTags": [
      "能量/气",
      "异能/术式"
    ],
    "traits": [
      {
        "name": "弹药包替死·诅咒转移",
        "type": "常驻被动",
        "tags": [
          "因果/概念"
        ],
        "attackForm": "无",
        "powerTier": "T3",
        "staCost": 0,
        "cd": 0,
        "desc": "将深渊上升负荷与致命伤转嫁至弹药包，提供 16% 减伤与额外抗性",
        "evidence": "凭借弹药包在六层深渊强行承受诅咒并完成祝福转化",
        "effect": {
          "kind": "shield",
          "dmgReducePct": 0.22,
          "dodgeBonus": 0.08,
          "resistTags": [
            "因果/概念",
            "精神/灵魂"
          ],
          "defBonusL": 0.22
        }
      },
      {
        "name": "枢机归还之光（Sparagmos）",
        "type": "主动招式",
        "tags": [
          "能量/气"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T3",
        "staCost": 18,
        "cd": 2,
        "desc": "释放连不死生物都能抹消的高能光刃，造成 1.55 倍高穿防伤害（红线内）",
        "evidence": "斩断雷古手臂并正面硬撼觉醒雷古的激战",
        "effect": {
          "kind": "damage",
          "mult": 1.55,
          "ignoreDefL": 0.35,
          "critBonus": 0.15
        }
      }
    ]
  },
  {
    "id": "rika_furude",
    "name": "古手梨花（棋盘人间体）",
    "work": "寒蝉鸣泣之时",
    "tier": "T0",
    "isHuman": true,
    "tierEvidence": "雏见泽棋盘内的普通人类少女体格（VSBW 10-B 人间域），依托百年轮回记忆带来的危机预判与注射器/陷阱反杀",
    "dcNote": "无范围破坏力，依靠百年经验预读与近身奇袭",
    "setName": "百年轮回观测者",
    "stats": {
      "atk": 1.65,
      "def": 1.65,
      "hp": 78,
      "spd": 0.85,
      "sta": 64,
      "tec": 38,
      "hax": 72,
      "res": 78
    },
    "basicAttackTags": [
      "物理"
    ],
    "traits": [
      {
        "name": "百年轮回预判",
        "type": "常驻被动",
        "tags": [
          "时空",
          "因果/概念"
        ],
        "attackForm": "无",
        "powerTier": "T1",
        "staCost": 0,
        "cd": 0,
        "desc": "熟知无数轮回的惨剧套路，获得先手预知、10% 闪避与精神抗性",
        "evidence": "在祭囃篇凭借百年记忆提前拆解鹰野三四全部暗杀布局",
        "effect": {
          "kind": "precognition",
          "dodgeBonus": 0.05,
          "dmgReducePct": 0.06,
          "precognition": true,
          "resistTags": [
            "精神/灵魂",
            "时空"
          ],
          "preDodgeRate": 0.18,
          "interruptBlitz": true
        }
      },
      {
        "name": "镇静剂针筒·绝境反刺",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T0",
        "staCost": 14,
        "cd": 2,
        "desc": "趁敌方大意贴身注射高浓度药剂，造成 1.45 倍穿防伤害并伴随高暴击",
        "evidence": "多次在绝境下果断使用针筒与随身利器反制成年凶手",
        "effect": {
          "kind": "damage",
          "mult": 1.22,
          "ignoreDefL": 0.05,
          "critBonus": 0.1
        }
      }
    ]
  },
  {
    "id": "satoru_fujinuma",
    "name": "藤沼悟",
    "work": "只有我不存在的城市",
    "tier": "T0",
    "isHuman": true,
    "tierEvidence": "普通青年漫画家体质（VSBW 10-B/Athletic Human），拥有被动触发的“再上映（Revival）”短时回溯规避致命伤",
    "dcNote": "纯人类肉搏与临场道具救援，无破坏力加成",
    "setName": "再上映时间回溯",
    "stats": {
      "atk": 1.72,
      "def": 1.72,
      "hp": 84,
      "spd": 0.88,
      "sta": 66,
      "tec": 42,
      "hax": 68,
      "res": 70
    },
    "basicAttackTags": [
      "物理"
    ],
    "traits": [
      {
        "name": "再上映（Revival）",
        "type": "常驻被动",
        "tags": [
          "时空"
        ],
        "attackForm": "无",
        "powerTier": "T2",
        "staCost": 0,
        "cd": 0,
        "desc": "危机前强制时间倒流数分钟规避死劫，提供 12% 减伤与预知闪避",
        "evidence": "多次在车祸与凶案现场前触发再上映逆转死亡结果",
        "effect": {
          "kind": "precognition",
          "dodgeBonus": 0.06,
          "dmgReducePct": 0.08,
          "precognition": true,
          "resistTags": [
            "时空"
          ],
          "preDodgeRate": 0.18,
          "interruptBlitz": true
        }
      },
      {
        "name": "时间差抢攻·临时急救",
        "type": "主动招式",
        "tags": [
          "物理",
          "时空"
        ],
        "attackForm": "无",
        "powerTier": "T1",
        "staCost": 14,
        "cd": 3,
        "desc": "借回溯先机打断敌方动作并稳住伤势，造成 1.05 倍伤害并回复 15% 生命",
        "evidence": "凭借多次重演摸清犯人动向并提前布置防线",
        "effect": {
          "kind": "regen",
          "healPct": 0.07,
          "mult": 0.85,
          "dmgReducePct": 0.08
        }
      }
    ]
  },
  {
    "id": "kaiji_itou",
    "name": "伊藤开司",
    "work": "赌博默示录",
    "tier": "T0",
    "isHuman": true,
    "tierEvidence": "普通人类体质（VSBW 10-B），但在极境绝望下拥有极高的心理博弈抗压与孤注一掷的翻盘爆发力",
    "dcNote": "纯肉搏与临场心理陷阱，靠极限换血取胜",
    "setName": "绝境赌徒·逆转无赖",
    "stats": {
      "atk": 1.65,
      "def": 1.62,
      "hp": 76,
      "spd": 0.84,
      "sta": 64,
      "tec": 38,
      "hax": 62,
      "res": 82
    },
    "basicAttackTags": [
      "物理"
    ],
    "traits": [
      {
        "name": "极境抗压·精神铁壁",
        "type": "常驻被动",
        "tags": [
          "精神/灵魂"
        ],
        "attackForm": "无",
        "powerTier": "T0",
        "staCost": 0,
        "cd": 0,
        "desc": "经历断指切耳与高空钢梁仍不崩溃，减伤 12% 并具备极强精神抗性",
        "evidence": "在限定猜拳、铁骨渡与E卡等生死赌局中屡次顶住精神崩溃逆转",
        "effect": {
          "kind": "shield",
          "dmgReducePct": 0.08,
          "resistTags": [
            "精神/灵魂",
            "因果/概念"
          ],
          "defBonusL": 0.12
        }
      },
      {
        "name": "孤注一掷·必杀反赌",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T0",
        "staCost": 15,
        "cd": 3,
        "desc": "看穿对手心理破绽后搏命重击，造成 1.15 倍高暴击伤害",
        "evidence": "在 E 卡与沼泽弹珠机决战中抓住毫厘漏洞一举击溃庄家",
        "effect": {
          "kind": "damage",
          "mult": 1.15,
          "ignoreDefL": 0,
          "critBonus": 0.12
        }
      }
    ]
  },
  {
    "id": "ryo_saeba",
    "name": "冴羽獠（寒羽良）",
    "work": "城市猎人",
    "tier": "T1",
    "isHuman": true,
    "tierEvidence": "街头清道夫天花板（VSBW 博客测算 3003~3209 J 街头级 9-C / 部分 feat 达 9-B 边缘），拥有一孔穿弹的绝伦枪法与杀气预判",
    "dcNote": "柯尔特蟒蛇 .357 左轮与近身暗杀术，主打超准点射与高闪避",
    "setName": "新宿城市猎人",
    "stats": {
      "atk": 3.76,
      "def": 3.4,
      "hp": 114,
      "spd": 2.55,
      "sta": 84,
      "tec": 92,
      "hax": 35,
      "res": 74
    },
    "basicAttackTags": [
      "物理"
    ],
    "traits": [
      {
        "name": "杀气感知·绝境直觉",
        "type": "常驻被动",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T1",
        "staCost": 0,
        "cd": 0,
        "desc": "能凭空气杀气在开枪前躲避狙击，获得 18% 闪避与预知先手",
        "evidence": "未见狙击手与枪声前便凭杀气侧身躲开致命子弹",
        "effect": {
          "kind": "precognition",
          "dodgeBonus": 0.18,
          "dmgReducePct": 0.08,
          "precognition": true,
          "preDodgeRate": 0.26,
          "interruptBlitz": true
        }
      },
      {
        "name": "一发入魂·单孔连射",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T1",
        "staCost": 16,
        "cd": 2,
        "desc": "将所有子弹精确命中同一弹孔击穿护甲，造成 1.58 倍高穿防暴击伤害",
        "evidence": "标志性绝技“一孔连射”连续六发命中靶心同一处击穿防弹目标",
        "effect": {
          "kind": "damage",
          "mult": 1.58,
          "ignoreDefL": 0.22,
          "critBonus": 0.25
        }
      }
    ]
  },
  {
    "id": "kaito_kid",
    "name": "怪盗基德（黑羽快斗）",
    "work": "魔术快斗 / 名侦探柯南",
    "tier": "T1",
    "isHuman": true,
    "tierEvidence": "巅峰人类敏捷与魔术道具高手（9-C 街头级），擅长闪光烟雾、扑克牌枪远程骚扰与滑翔翼高机动周旋",
    "dcNote": "扑克牌金属弹射、闪光弹与滑翔翼机动，几乎不与人硬碰硬",
    "setName": "月光下的魔术师",
    "stats": {
      "atk": 3.35,
      "def": 3.25,
      "hp": 112,
      "spd": 2.35,
      "sta": 82,
      "tec": 82,
      "hax": 48,
      "res": 74
    },
    "basicAttackTags": [
      "物理"
    ],
    "traits": [
      {
        "name": "烟雾幻术·滑翔机动",
        "type": "常驻被动",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T1",
        "staCost": 0,
        "cd": 0,
        "desc": "瞬间释放烟雾弹与滑翔翼脱身，提供 22% 闪避与 10% 减伤",
        "evidence": "屡次在数十名持枪警力与京极真追击下凭烟雾与滑翔逃脱",
        "effect": {
          "kind": "dodge",
          "dodgeBonus": 0.16,
          "dmgReducePct": 0.1
        }
      },
      {
        "name": "扑克牌枪·闪光奇袭",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T1",
        "staCost": 14,
        "cd": 2,
        "desc": "金属扑克牌连射配合闪光弹奇袭，造成 1.50 倍高暴击穿防伤害",
        "evidence": "金属扑克牌可轻松切碎玻璃、打落武器并借闪光弹致盲对手打出破绽",
        "effect": {
          "kind": "damage",
          "mult": 1.5,
          "ignoreDefL": 0.16,
          "critBonus": 0.2
        }
      }
    ]
  },
  {
    "id": "black_jack",
    "name": "黑杰克（间黑男）",
    "work": "怪医黑杰克",
    "tier": "T1",
    "isHuman": true,
    "tierEvidence": "人类巅峰外科解剖精准度与极强生命力（10-A~9-C），自创手术刀飞镖击杀与战场自我缝合抢救",
    "dcNote": "外科手术刀精准投掷点穴与随身麻醉/止血包强效续航",
    "setName": "无照神医·手术刀飞镖",
    "stats": {
      "atk": 3.22,
      "def": 3.12,
      "hp": 108,
      "spd": 1.95,
      "sta": 82,
      "tec": 72,
      "hax": 40,
      "res": 76
    },
    "basicAttackTags": [
      "物理"
    ],
    "traits": [
      {
        "name": "战场自我缝合",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T1",
        "staCost": 14,
        "cd": 3,
        "desc": "在交火中给自己完成止血缝合，回复 24% 生命并顺势反击",
        "evidence": "在沙漠中只靠镜子与麻药便给自己完成开腹摘除瘤体手术",
        "effect": {
          "kind": "regen",
          "healPct": 0.12,
          "mult": 0.85,
          "cleanDebuff": true,
          "dmgReducePct": 0.08
        }
      },
      {
        "name": "精密手术刀飞镖",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T1",
        "staCost": 14,
        "cd": 2,
        "desc": "以毫米级解剖精度投掷手术刀直击动脉或神经，造成 1.55 倍穿防伤害",
        "evidence": "百步穿杨掷出手术刀精准切断持枪歹徒肌腱而不伤要害",
        "effect": {
          "kind": "damage",
          "mult": 1.55,
          "ignoreDefL": 0.22,
          "critBonus": 0.25
        }
      }
    ]
  },
  {
    "id": "spike_spiegel",
    "name": "斯派克·斯皮格尔",
    "work": "星际牛仔",
    "tier": "T1",
    "isHuman": true,
    "tierEvidence": "爆墙级肉体耐力与截拳道枪斗术（VSBW 9-B 肉体，不含剑鱼II战机），腹部中弹跌落高楼仍能继续战斗",
    "dcNote": "杰里科 941 手枪与如水般的截拳道闪避反击",
    "setName": "如水截拳道·赏金猎人",
    "stats": {
      "atk": 3.65,
      "def": 3.35,
      "hp": 116,
      "spd": 2.55,
      "sta": 84,
      "tec": 88,
      "hax": 32,
      "res": 70
    },
    "basicAttackTags": [
      "物理"
    ],
    "traits": [
      {
        "name": "如水身法（Be Water）",
        "type": "常驻被动",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T1",
        "staCost": 0,
        "cd": 0,
        "desc": "在近距离枪林弹雨中行云流水般闪躲，获得 18% 闪避与 10% 减伤",
        "evidence": "近距离多次预判闪开子弹并轻松周旋于多名武装分子之间",
        "effect": {
          "kind": "dodge",
          "dodgeBonus": 0.18,
          "dmgReducePct": 0.1
        }
      },
      {
        "name": "截拳道连踢·杰里科点射",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T1",
        "staCost": 15,
        "cd": 2,
        "desc": "贴身连环踢击接手枪补射，造成 1.60 倍伤害并伴随高暴击",
        "evidence": "负伤单挑比夏斯与红龙会整栋大楼打手仍不落下风",
        "effect": {
          "kind": "damage",
          "mult": 1.6,
          "ignoreDefL": 0.18,
          "critBonus": 0.2
        }
      }
    ]
  },
  {
    "id": "harry_hart",
    "name": "哈利·哈特（加拉哈德）",
    "work": "王牌特工：特工学院",
    "tier": "T1",
    "isHuman": true,
    "tierEvidence": "爆墙级高机动王牌特工（VSBW 9-B 物理与防弹长伞护盾），在教堂暴走战中徒手与冷兵器单刷数十人",
    "dcNote": "防弹雨伞格挡、毒镖手表、电击戒指与近身绅士格斗",
    "setName": "不知礼仪何以立人",
    "stats": {
      "atk": 3.75,
      "def": 3.65,
      "hp": 118,
      "spd": 2.4,
      "sta": 86,
      "tec": 90,
      "hax": 42,
      "res": 74
    },
    "basicAttackTags": [
      "物理"
    ],
    "traits": [
      {
        "name": "金士曼防弹长伞",
        "type": "常驻被动",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T1",
        "staCost": 0,
        "cd": 0,
        "desc": "定制防弹长伞完美格挡枪械扫射，提供 16% 减伤与 12% 闪避",
        "evidence": "防弹长伞正面硬抗自动步枪连射毫发无伤，并能反手发射霰弹",
        "effect": {
          "kind": "shield",
          "dmgReducePct": 0.16,
          "dodgeBonus": 0.12,
          "defBonusL": 0.12
        }
      },
      {
        "name": "教堂百人斩·特工兵器组合",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T1",
        "staCost": 16,
        "cd": 2,
        "desc": "伞枪轰击配合电击指环与毒刃鞋跟，造成 1.55 倍伤害",
        "evidence": "负伤状态下以极其利落的动作连杀整个失控教堂的狂暴人群",
        "effect": {
          "kind": "damage",
          "mult": 1.55,
          "ignoreDefL": 0.18,
          "critBonus": 0.2
        }
      }
    ]
  },
  {
    "id": "revy_black_lagoon",
    "name": "蕾薇（双枪手）",
    "work": "黑礁（Black Lagoon）",
    "tier": "T1",
    "isHuman": true,
    "tierEvidence": "极强枪斗术与爆炸物输出（VSBW 9-A 肉体与 RPG），可在炮火与枪林中正面屠戮佣兵团与装甲艇",
    "dcNote": "双持伯莱塔 M92F 改装手枪与 RPG 火箭筒正面洗地",
    "setName": "罗阿那普拉双枪魔女",
    "stats": {
      "atk": 3.78,
      "def": 3.25,
      "hp": 112,
      "spd": 2.5,
      "sta": 86,
      "tec": 86,
      "hax": 28,
      "res": 68
    },
    "basicAttackTags": [
      "物理"
    ],
    "traits": [
      {
        "name": "枪林漫步·狂气突进",
        "type": "常驻被动",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T1",
        "staCost": 0,
        "cd": 0,
        "desc": "在密集弹幕中高速翻滚倾泻火力，获得 15% 闪避与 10% 减伤",
        "evidence": "正面迎击整支纳粹潜艇武装船员与雇佣兵团几乎无伤突围",
        "effect": {
          "kind": "dodge",
          "dodgeBonus": 0.15,
          "dmgReducePct": 0.1
        }
      },
      {
        "name": "双枪狂射·RPG反舰轰炸",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "范围洗地",
        "powerTier": "T1",
        "staCost": 16,
        "cd": 2,
        "desc": "双枪连射压制接 RPG 火箭弹直轰，造成 1.62 倍高暴击范围爆发",
        "evidence": "海上快艇交战一发 RPG 直接凌空击毁追击武装直升机",
        "effect": {
          "kind": "damage",
          "mult": 1.62,
          "ignoreDefL": 0.18,
          "critBonus": 0.2
        }
      }
    ]
  },
  {
    "id": "roronoa_zoro_east_blue",
    "name": "罗罗诺亚·索隆（东海篇）",
    "work": "海贼王（东海篇）",
    "tier": "T2",
    "isHuman": true,
    "tierEvidence": "东海篇早期大剑豪雏形（VSBW High 8-C 大楼级），重伤状态仍能斩断钢刃、硬抗鹰眼普通一刀并横扫恶龙干部",
    "dcNote": "三刀流近身斩击爆发，高攻高韧性近战输出位",
    "setName": "东海三刀流剑士",
    "stats": {
      "atk": 6.72,
      "def": 6.25,
      "hp": 136,
      "spd": 2.9,
      "sta": 88,
      "tec": 88,
      "hax": 25,
      "res": 76
    },
    "basicAttackTags": [
      "物理"
    ],
    "traits": [
      {
        "name": "剑士铁血意志",
        "type": "常驻被动",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T2",
        "staCost": 0,
        "cd": 0,
        "desc": "身负重伤仍绝不倒下，提供 14% 伤害减免与精神抗性",
        "evidence": "被鹰眼斩伤胸口后依然保持高强度战斗连续击败小八与众多海贼",
        "effect": {
          "kind": "shield",
          "dmgReducePct": 0.14,
          "resistTags": [
            "精神/灵魂"
          ],
          "defBonusL": 0.12
        }
      },
      {
        "name": "三刀流·鬼斩 / 虎狩",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T2",
        "staCost": 16,
        "cd": 2,
        "desc": "高速突进交错三刃斩击，造成 1.62 倍穿透爆发",
        "evidence": "东海篇主力绝杀技，正面斩破多名恶龙海贼团高级干部防御",
        "effect": {
          "kind": "damage",
          "mult": 1.62,
          "ignoreDefL": 0.2,
          "critBonus": 0.2
        }
      }
    ]
  },
  {
    "id": "adeptus_astartes_veteran",
    "name": "阿斯塔特修士（极限战士老兵）",
    "work": "战锤40K",
    "tier": "T3",
    "isHuman": false,
    "tierEvidence": "帝国星际战士标准精锐战力（VSBW 8-B 街区级），基因改造双心脏/超人反应配合陶钢动力甲与爆弹枪重火力",
    "dcNote": "爆弹枪穿甲爆破、链锯剑近战撕裂与动力甲重装甲抗压",
    "setName": "马库拉格的钢铁壁垒",
    "stats": {
      "atk": 9.45,
      "def": 9.65,
      "hp": 145,
      "spd": 3.1,
      "sta": 92,
      "tec": 86,
      "hax": 48,
      "res": 84
    },
    "basicAttackTags": [
      "物理"
    ],
    "traits": [
      {
        "name": "陶钢动力甲·黑甲壳防护",
        "type": "常驻被动",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T3",
        "staCost": 0,
        "cd": 0,
        "desc": "厚重陶钢甲与阿斯塔特双心脏稳态，减伤 18% 并自带精神/灵魂坚毅抗性",
        "evidence": "正面承受重武器直击与亚空间精神低语仍能持续推进作战",
        "effect": {
          "kind": "shield",
          "dmgReducePct": 0.18,
          "resistTags": [
            "精神/灵魂",
            "异能/术式"
          ],
          "defBonusL": 0.12
        }
      },
      {
        "name": "爆弹枪齐射·链锯剑处决",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T3",
        "staCost": 18,
        "cd": 2,
        "desc": ".75口径质量反应爆弹体内引爆接链锯剑撕裂，造成 1.60 倍高穿防伤害",
        "evidence": "爆弹枪与链锯剑撕碎兽人铁甲战车与混沌星际战士装甲",
        "effect": {
          "kind": "damage",
          "mult": 1.6,
          "ignoreDefL": 0.25,
          "critBonus": 0.15
        }
      }
    ]
  },
  {
    "id": "aoshi_shinomori",
    "name": "四乃森苍紫",
    "work": "浪客剑心",
    "tier": "T2",
    "isHuman": true,
    "tierEvidence": "御庭番众最强首领（VSBW 8-B 街区级），双小太刀极速近身连斩“回天剑舞六连”与阴流拳法兼备",
    "dcNote": "极致近身攻速与连续六段斩击，主打先手压制与高速连打",
    "setName": "御庭番众·修罗双刃",
    "stats": {
      "atk": 6.95,
      "def": 6.6,
      "hp": 112,
      "spd": 3.25,
      "sta": 86,
      "tec": 92,
      "hax": 38,
      "res": 74
    },
    "basicAttackTags": [
      "物理"
    ],
    "traits": [
      {
        "name": "流水步法·双刃架挡",
        "type": "常驻被动",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T2",
        "staCost": 0,
        "cd": 0,
        "desc": "高速绕步使敌方难以捕捉实体，提供 20% 闪避与 10% 减伤",
        "evidence": "流水步法在高速移动中制造幻影，连剑心亦需全力以心眼捕捉",
        "effect": {
          "kind": "dodge",
          "dodgeBonus": 0.14,
          "dmgReducePct": 0.1
        }
      },
      {
        "name": "奥义·回天剑舞六连",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T2",
        "staCost": 18,
        "cd": 2,
        "desc": "左右双手小太刀连续六段交错斩击要害，造成 1.65 倍高暴击穿防伤害",
        "evidence": "御庭番众最高奥义，正面与绯村剑心天翔龙闪对拼的决胜绝技",
        "effect": {
          "kind": "damage",
          "mult": 1.52,
          "ignoreDefL": 0.16,
          "critBonus": 0.18
        }
      }
    ]
  },
  {
    "id": "sora_ngnl",
    "name": "空（空白）",
    "work": "游戏人生（No Game No Life）",
    "tier": "T0",
    "isHuman": true,
    "tierEvidence": "普通人类体质（VSBW 10-B），战力全点在超凡心理博弈、诱导诈唬与先手局势预判（precognition）",
    "dcNote": "无物理破坏力，靠看穿敌方行动轨迹先发制人",
    "setName": "『　』不败棋手",
    "stats": {
      "atk": 1.62,
      "def": 1.62,
      "hp": 75,
      "spd": 0.84,
      "sta": 62,
      "tec": 34,
      "hax": 76,
      "res": 80
    },
    "basicAttackTags": [
      "物理"
    ],
    "traits": [
      {
        "name": "冷读术·全盘先读",
        "type": "常驻被动",
        "tags": [
          "精神/灵魂",
          "因果/概念"
        ],
        "attackForm": "无",
        "powerTier": "T1",
        "staCost": 0,
        "cd": 0,
        "desc": "在开局前便推演对手心理与招式顺序，获得先手预知与精神抗性",
        "evidence": "以纯粹人类之身看穿天翼种与兽人种读心及超常反应并逆转胜利",
        "effect": {
          "kind": "precognition",
          "dodgeBonus": 0.04,
          "dmgReducePct": 0.05,
          "precognition": true,
          "resistTags": [
            "精神/灵魂",
            "因果/概念"
          ],
          "preDodgeRate": 0.18,
          "interruptBlitz": true
        }
      },
      {
        "name": "心理陷阱·破局反击",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T0",
        "staCost": 14,
        "cd": 3,
        "desc": "诱导对手走入必败死角后精准反击，造成 1.12 倍高暴击伤害",
        "evidence": "利用言语诈唬与规则漏洞令强敌自我瓦解",
        "effect": {
          "kind": "damage",
          "mult": 1.12,
          "ignoreDefL": 0,
          "critBonus": 0.1
        }
      }
    ]
  },
  {
    "id": "hachiman_hikigaya",
    "name": "比企谷八幡",
    "work": "我的青春恋爱物语果然有问题",
    "tier": "T0",
    "isHuman": true,
    "tierEvidence": "普通高中生体质（10-B），具备极强的孤立心理耐受与自爆式洞察拆招能力",
    "dcNote": "纯人类肉搏与言辞心理冲击，擅长顶住精神/魅惑类控场",
    "setName": "孤高侍奉部自爆流",
    "stats": {
      "atk": 1.7,
      "def": 1.7,
      "hp": 78,
      "spd": 0.88,
      "sta": 64,
      "tec": 36,
      "hax": 56,
      "res": 84
    },
    "basicAttackTags": [
      "物理"
    ],
    "traits": [
      {
        "name": "死鱼眼洞察·精神免疫",
        "type": "常驻被动",
        "tags": [
          "精神/灵魂"
        ],
        "attackForm": "无",
        "powerTier": "T0",
        "staCost": 0,
        "cd": 0,
        "desc": "对社交套路与精神蛊惑极度免疫，提供 10% 减伤与高精神/灵魂抗性",
        "evidence": "面对各种人际试探与情绪操弄始终保持冷静抽离",
        "effect": {
          "kind": "shield",
          "dmgReducePct": 0.06,
          "resistTags": [
            "精神/灵魂",
            "因果/概念"
          ],
          "defBonusL": 0.12
        }
      },
      {
        "name": "自爆式毒舌·破防突袭",
        "type": "主动招式",
        "tags": [
          "物理",
          "精神/灵魂"
        ],
        "attackForm": "无",
        "powerTier": "T0",
        "staCost": 14,
        "cd": 3,
        "desc": "戳破敌方伪装使其节奏大乱，造成 1.12 倍伤害",
        "evidence": "多次用自毁式发言直接瓦解对手心理防线并扭转局面",
        "effect": {
          "kind": "damage",
          "mult": 1.25,
          "ignoreDefL": 0,
          "critBonus": 0.1
        }
      }
    ]
  },
  {
    "id": "houtarou_oreki",
    "name": "折木奉太郎",
    "work": "冰菓",
    "tier": "T0",
    "isHuman": true,
    "tierEvidence": "普通高中生体质（10-B），依靠极简“节能主义”保留体力并以精准推理预判对手破绽",
    "dcNote": "纯人类体能，靠低消耗与精确命中实现稳健换血",
    "setName": "节能主义·神山侦探",
    "stats": {
      "atk": 1.62,
      "def": 1.62,
      "hp": 75,
      "spd": 0.84,
      "sta": 68,
      "tec": 34,
      "hax": 52,
      "res": 74
    },
    "basicAttackTags": [
      "物理"
    ],
    "traits": [
      {
        "name": "节能主义·体力留存",
        "type": "常驻被动",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T0",
        "staCost": 0,
        "cd": 0,
        "desc": "只做必要动作减少破绽，提供 10% 闪避与 8% 减伤",
        "evidence": "从不做多余消耗，仅凭少量线索瞬间锁定事件全貌",
        "effect": {
          "kind": "dodge",
          "dodgeBonus": 0.05,
          "dmgReducePct": 0.05
        }
      },
      {
        "name": "一针见血·精密反击",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T0",
        "staCost": 12,
        "cd": 3,
        "desc": "以最低消耗直击对手逻辑与动作死角，造成 1.12 倍高暴击伤害",
        "evidence": "极短时间内完成推演并一击命中核心关键",
        "effect": {
          "kind": "damage",
          "mult": 1.12,
          "ignoreDefL": 0,
          "critBonus": 0.1
        }
      }
    ]
  },
  {
    "id": "sherlock_holmes_2009",
    "name": "夏洛克·福尔摩斯（2009电影版）",
    "work": "大侦探福尔摩斯（2009）",
    "tier": "T1",
    "isHuman": true,
    "tierEvidence": "巅峰人类巴顿术与手枪战力（VSBW 10-A 肉体 / 9-C 武器），擅长战前慢动作“演绎法拆招”连续击打敌方要害",
    "dcNote": "近身巴顿术连击与左轮/陷阱反制，预判能力极强",
    "setName": "贝克街演绎法格斗",
    "stats": {
      "atk": 3.35,
      "def": 3.22,
      "hp": 110,
      "spd": 2.05,
      "sta": 82,
      "tec": 80,
      "hax": 48,
      "res": 76
    },
    "basicAttackTags": [
      "物理"
    ],
    "traits": [
      {
        "name": "战斗演绎法·慢动作预判",
        "type": "常驻被动",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T1",
        "staCost": 0,
        "cd": 0,
        "desc": "在动手前推演对方重心与出招顺序，获得先手预知与 14% 闪避",
        "evidence": "地下拳场一秒内预演完“混淆视听—肋骨断裂—下巴脱臼”全套连招",
        "effect": {
          "kind": "precognition",
          "dodgeBonus": 0.14,
          "dmgReducePct": 0.08,
          "precognition": true,
          "preDodgeRate": 0.22,
          "interruptBlitz": true
        }
      },
      {
        "name": "巴顿术要害连击（Discombobulate）",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T1",
        "staCost": 15,
        "cd": 2,
        "desc": "按推演轨迹连续打击耳膜、咽喉与肋骨，造成 1.56 倍穿防伤害",
        "evidence": "三秒内凭借精密连击彻底击倒体型远超自己的街头拳手",
        "effect": {
          "kind": "damage",
          "mult": 1.56,
          "ignoreDefL": 0.2,
          "critBonus": 0.22
        }
      }
    ]
  },
  {
    "id": "rocky_balboa",
    "name": "洛奇·巴尔博亚",
    "work": "洛奇系列",
    "tier": "T1",
    "isHuman": true,
    "tierEvidence": "巅峰重量级拳王（9-C 街头级肉体与抗击打），以惊人的抗揍韧性与越战越勇的左勾拳重击著称",
    "dcNote": "纯拳击近身硬碰硬，高血量与减伤扛过爆发后反杀",
    "setName": "意大利种马·铁血拳王",
    "stats": {
      "atk": 3.52,
      "def": 3.65,
      "hp": 132,
      "spd": 1.92,
      "sta": 92,
      "tec": 80,
      "hax": 15,
      "res": 78
    },
    "basicAttackTags": [
      "物理"
    ],
    "traits": [
      {
        "name": "铁血下巴·永不倒下",
        "type": "常驻被动",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T1",
        "staCost": 0,
        "cd": 0,
        "desc": "承受重拳轰击仍越战越勇，提供 18% 伤害减免与精神抗性",
        "evidence": "硬吃阿波罗与伊万·德拉戈上千磅重拳十五回合屹立不倒",
        "effect": {
          "kind": "shield",
          "dmgReducePct": 0.18,
          "resistTags": [
            "精神/灵魂"
          ],
          "defBonusL": 0.12
        }
      },
      {
        "name": "绝地左勾拳连击",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T1",
        "staCost": 15,
        "cd": 2,
        "desc": "扛住攻势后贴身轰出毁灭性左勾拳，造成 1.58 倍高暴击伤害",
        "evidence": "多次在体力见底的最后回合一拳 KO 世界拳王",
        "effect": {
          "kind": "damage",
          "mult": 1.58,
          "ignoreDefL": 0.15,
          "critBonus": 0.22
        }
      }
    ]
  },
  {
    "id": "rick_grimes_early",
    "name": "瑞克·格莱姆斯（剧版）",
    "work": "行尸走肉",
    "tier": "T1",
    "isHuman": true,
    "tierEvidence": "末世求生警长（VSBW 9-C 生存者模板），擅长柯尔特蟒蛇左轮点射、斧刃近搏与绝境止痛急救",
    "dcNote": "左轮手枪、战术匕首与破片手雷，主打硬派枪械换血",
    "setName": "亚历山大铁血警长",
    "stats": {
      "atk": 3.25,
      "def": 3.15,
      "hp": 110,
      "spd": 1.98,
      "sta": 84,
      "tec": 74,
      "hax": 22,
      "res": 76
    },
    "basicAttackTags": [
      "物理"
    ],
    "traits": [
      {
        "name": "末世求生韧性·肾上腺素",
        "type": "常驻被动",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T1",
        "staCost": 0,
        "cd": 0,
        "desc": "身经百战的求生本能，减伤 12% 并提升危急闪避 8%",
        "evidence": "负重伤、经历无数尸潮与掠夺者伏击依然强硬反杀",
        "effect": {
          "kind": "shield",
          "dmgReducePct": 0.12,
          "dodgeBonus": 0.08,
          "defBonusL": 0.12
        }
      },
      {
        "name": "柯尔特蟒蛇·爆头处决",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T1",
        "staCost": 15,
        "cd": 2,
        "desc": "标志性 .357 蟒蛇左轮近距离精准点射，造成 1.55 倍穿防伤害",
        "evidence": "一枪精准击毙持械劫匪与变异行尸，极少失手",
        "effect": {
          "kind": "damage",
          "mult": 1.55,
          "ignoreDefL": 0.18,
          "critBonus": 0.2
        }
      }
    ]
  },
  {
    "id": "ran_mouri",
    "name": "毛利兰",
    "work": "名侦探柯南",
    "tier": "T1",
    "isHuman": true,
    "tierEvidence": "全国空手道冠军（VSBW 9-B 爆墙级，拳碎卷帘门与混凝土墙、近距离闪避手枪子弹）",
    "dcNote": "纯近身空手道踢技与超快反应闪避，无视常规武装持枪威胁",
    "setName": "东都空手道天使",
    "stats": {
      "atk": 3.62,
      "def": 3.45,
      "hp": 112,
      "spd": 2.35,
      "sta": 84,
      "tec": 86,
      "hax": 20,
      "res": 70
    },
    "basicAttackTags": [
      "物理"
    ],
    "traits": [
      {
        "name": "弹道预判·空手道闪身",
        "type": "常驻被动",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T1",
        "staCost": 0,
        "cd": 0,
        "desc": "能在手枪出膛瞬间侧身闪避并贴近反击，提供 18% 闪避与 10% 减伤",
        "evidence": "VSBW 记录毛利兰曾近距离躲开手枪实弹射击并反制持枪犯人",
        "effect": {
          "kind": "dodge",
          "dodgeBonus": 0.18,
          "dmgReducePct": 0.1
        }
      },
      {
        "name": "回旋飞踢·碎墙重击",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T1",
        "staCost": 16,
        "cd": 2,
        "desc": "全力腾空回旋踢击穿护具，造成 1.62 倍高暴击爆墙伤害",
        "evidence": "一拳打裂厚墙、飞踢踢碎车窗并击倒高大武装歹徒",
        "effect": {
          "kind": "damage",
          "mult": 1.62,
          "ignoreDefL": 0.18,
          "critBonus": 0.2
        }
      }
    ]
  },
  {
    "id": "ethan_hunt",
    "name": "伊桑·亨特",
    "work": "碟中谍系列",
    "tier": "T1",
    "isHuman": true,
    "tierEvidence": "IMF 顶级全能特工（VSBW 9-B 爆墙级，徒手砸穿柱体、坠楼撞车及坠机后仍能持续肉搏）",
    "dcNote": "特工枪械、战术伪装扰乱与高强度耐力格斗",
    "setName": "不可能的任务·IMF王牌",
    "stats": {
      "atk": 3.62,
      "def": 3.45,
      "hp": 118,
      "spd": 2.4,
      "sta": 88,
      "tec": 86,
      "hax": 38,
      "res": 76
    },
    "basicAttackTags": [
      "物理"
    ],
    "traits": [
      {
        "name": "不可能的耐打与潜行伪装",
        "type": "常驻被动",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T1",
        "staCost": 0,
        "cd": 0,
        "desc": "历经多次撞车坠机仍能继续战斗，提供 15% 减伤与 12% 闪避",
        "evidence": "克里姆林宫爆炸、直升机坠毁及正面车撞后均迅速起身死战",
        "effect": {
          "kind": "dodge",
          "dmgReducePct": 0.15,
          "dodgeBonus": 0.12
        }
      },
      {
        "name": "近战CQC·特工步枪点射",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T1",
        "staCost": 16,
        "cd": 2,
        "desc": "迅速拔枪四连点射接关节技压制，造成 1.56 倍穿防伤害",
        "evidence": "瞬间拔枪击倒四名武装目标，并在厕所生死战与重装特工硬拼",
        "effect": {
          "kind": "damage",
          "mult": 1.56,
          "ignoreDefL": 0.2,
          "critBonus": 0.18
        }
      }
    ]
  },
  {
    "id": "aki_hayakawa",
    "name": "早川秋",
    "work": "电锯人（公安对魔特异4课）",
    "tier": "T2",
    "isHuman": true,
    "tierEvidence": "公安主力恶魔猎人（VSBW 9-A 小楼级，反应达高超音速），契约“未来恶魔”预知先手与“诅咒之剑”穿防钉杀",
    "dcNote": "未来视预判闪避配合狐狸恶魔吞噬/诅咒剑穿甲爆发",
    "setName": "未来恶魔与诅咒之剑",
    "stats": {
      "atk": 6.75,
      "def": 6.1,
      "hp": 96,
      "spd": 2.85,
      "sta": 84,
      "tec": 88,
      "hax": 70,
      "res": 74
    },
    "basicAttackTags": [
      "物理",
      "异能/术式"
    ],
    "traits": [
      {
        "name": "未来恶魔之眼（Pre-Cognition）",
        "type": "常驻被动",
        "tags": [
          "时空",
          "因果/概念"
        ],
        "attackForm": "无",
        "powerTier": "T3",
        "staCost": 0,
        "cd": 0,
        "desc": "右眼寄宿未来恶魔预见数秒后未来，提供先手预知、16% 闪避与 10% 减伤",
        "evidence": "依靠未来视正面闪避幽灵恶魔与武士刀的致命斩击并反杀",
        "effect": {
          "kind": "precognition",
          "dodgeBonus": 0.16,
          "dmgReducePct": 0.1,
          "precognition": true,
          "resistTags": [
            "时空"
          ],
          "preDodgeRate": 0.32,
          "interruptBlitz": true
        }
      },
      {
        "name": "狐狸恶魔·诅咒钉剑突刺",
        "type": "主动招式",
        "tags": [
          "物理",
          "因果/概念"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T2",
        "staCost": 16,
        "cd": 2,
        "desc": "召唤狐狸巨口撕咬或以诅咒钉剑直刺三下触发诅咒爆杀，造成 1.56 倍高穿防伤害",
        "evidence": "连刺三下即能引发诅咒恶魔捏碎武士刀心脏",
        "effect": {
          "kind": "damage",
          "mult": 1.56,
          "ignoreDefL": 0.28,
          "critBonus": 0.18
        }
      }
    ]
  },
  {
    "id": "power_chainsaw",
    "name": "帕瓦（血之魔人）",
    "work": "电锯人（公安对魔特异4课）",
    "tier": "T2",
    "isHuman": false,
    "tierEvidence": "血之魔人常态（VSBW 9-A 小楼级，高超音速战斗反应），可随手凝血化作大锤/长枪重击并靠吸血回复",
    "dcNote": "凝血重锤爆发与战斗吸血续航，脆皮但输出与回复兼备",
    "setName": "诺贝尔奖级血之魔人",
    "stats": {
      "atk": 7.1,
      "def": 6.65,
      "hp": 120,
      "spd": 3.1,
      "sta": 84,
      "tec": 78,
      "hax": 58,
      "res": 68
    },
    "basicAttackTags": [
      "物理",
      "异能/术式"
    ],
    "traits": [
      {
        "name": "血之魔人再生·吸血续航",
        "type": "常驻被动",
        "tags": [
          "异能/术式"
        ],
        "attackForm": "无",
        "powerTier": "T2",
        "staCost": 0,
        "cd": 0,
        "desc": "操控自身与敌方血液修复创口，每回合回复 6% 生命并减伤 10%",
        "evidence": "魔人状态吸食血液即可迅速恢复战力并继续重创恶魔",
        "effect": {
          "kind": "regen",
          "healPct": 0.06,
          "dmgReducePct": 0.1
        }
      },
      {
        "name": "千吨血之大锤·血枪突刺",
        "type": "主动招式",
        "tags": [
          "物理",
          "异能/术式"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T2",
        "staCost": 16,
        "cd": 2,
        "desc": "凝聚巨型血锤砸碎目标护甲，造成 1.64 倍爆楼重击",
        "evidence": "瞬间凝出血锤将海参恶魔砸成肉泥，配合电次激战诸多强敌",
        "effect": {
          "kind": "damage",
          "mult": 1.64,
          "ignoreDefL": 0.2,
          "critBonus": 0.2
        }
      }
    ]
  },
  {
    "id": "biscuit_krueger",
    "name": "比司吉·酷露佳",
    "work": "全职猎人",
    "tier": "T3",
    "isHuman": true,
    "tierEvidence": "二星宝石猎人兼念能力宗师（VSBW 8-B 街区级），真身形态具备压倒性的肉体力量与流/坚攻防转换技巧",
    "dcNote": "纯粹念强化重拳与极高体力槽，持久战与近身碾压极强",
    "setName": "魔法美容师·真身重拳",
    "stats": {
      "atk": 9.7,
      "def": 9.6,
      "hp": 145,
      "spd": 3.7,
      "sta": 92,
      "tec": 90,
      "hax": 48,
      "res": 78
    },
    "basicAttackTags": [
      "物理",
      "能量/气"
    ],
    "traits": [
      {
        "name": "念之流转·周与坚",
        "type": "常驻被动",
        "tags": [
          "能量/气"
        ],
        "attackForm": "无",
        "powerTier": "T3",
        "staCost": 0,
        "cd": 0,
        "desc": "精密调配全身念气防御要害，减伤 16% 并获得 10% 闪避",
        "evidence": "作为云古师父与小杰奇犽的导师，攻防念气切换毫无破绽",
        "effect": {
          "kind": "shield",
          "dmgReducePct": 0.11,
          "dodgeBonus": 0.06,
          "resistTags": [
            "能量/气"
          ],
          "defBonusL": 0.12
        }
      },
      {
        "name": "真身解放·碎岳直拳",
        "type": "主动招式",
        "tags": [
          "物理",
          "能量/气"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T3",
        "staCost": 18,
        "cd": 2,
        "desc": "解除伪装露出两米筋肉真身轰出念力重拳，造成 1.64 倍穿防伤害",
        "evidence": "真身一拳直接将巴拉轰成重伤昏迷，力量远超贪婪之岛常规玩家",
        "effect": {
          "kind": "damage",
          "mult": 1.54,
          "ignoreDefL": 0.18,
          "critBonus": 0.15
        }
      }
    ]
  },
  {
    "id": "aang_base",
    "name": "安（常态无神通状态）",
    "work": "降世神通：最后的气宗",
    "tier": "T3",
    "isHuman": true,
    "tierEvidence": "少年宗师常态（VSBW 8-B 街区级，不开启神通状态），精通气/水/土/火四元素御术与极高风系闪避机动",
    "dcNote": "大范围元素冲击与气御滑翔闪避，攻防全面且自带抗性",
    "setName": "最后的气宗·四象御术",
    "stats": {
      "atk": 9.45,
      "def": 9.15,
      "hp": 105,
      "spd": 3.6,
      "sta": 88,
      "tec": 88,
      "hax": 64,
      "res": 80
    },
    "basicAttackTags": [
      "能量/气"
    ],
    "traits": [
      {
        "name": "气宗滑步·元素护盾",
        "type": "常驻被动",
        "tags": [
          "能量/气"
        ],
        "attackForm": "无",
        "powerTier": "T3",
        "staCost": 0,
        "cd": 0,
        "desc": "借气流高速滑翔闪躲并以岩石/水流护身，提供 18% 闪避与 12% 减伤",
        "evidence": "常态下多次以气御术从祖寇、阿祖拉及烈火王追击中灵活周旋",
        "effect": {
          "kind": "dodge",
          "dodgeBonus": 0.18,
          "dmgReducePct": 0.12,
          "resistTags": [
            "能量/气",
            "精神/灵魂"
          ]
        }
      },
      {
        "name": "四元素聚流·气爆冲击",
        "type": "主动招式",
        "tags": [
          "能量/气"
        ],
        "attackForm": "范围洗地",
        "powerTier": "T3",
        "staCost": 18,
        "cd": 2,
        "desc": "同时调度气浪、巨岩与水火形成范围元素轰击，造成 1.60 倍穿透伤害",
        "evidence": "常态下即可劈开巨岩、掀翻战船并与烈火王正面周旋多回合",
        "effect": {
          "kind": "damage",
          "mult": 1.6,
          "ignoreDefL": 0.22,
          "critBonus": 0.16
        }
      }
    ]
  },
  {
    "id": "maomao_apothecary",
    "name": "猫猫",
    "work": "药屋少女的呢喃",
    "tier": "T0",
    "isHuman": true,
    "tierEvidence": "瘦弱少女药师体质（VSBW 10-B 人类），极强百毒抗性与药理知识，靠银针与毒粉反制对手",
    "dcNote": "无破坏力，依赖试毒抗压与精准药理点穴反击",
    "setName": "后宫试毒药师",
    "stats": {
      "atk": 1.56,
      "def": 1.56,
      "hp": 72,
      "spd": 0.84,
      "sta": 64,
      "tec": 35,
      "hax": 56,
      "res": 86
    },
    "basicAttackTags": [
      "物理"
    ],
    "traits": [
      {
        "name": "百毒试药体质",
        "type": "常驻被动",
        "tags": [
          "异能/术式"
        ],
        "attackForm": "无",
        "powerTier": "T0",
        "staCost": 0,
        "cd": 0,
        "desc": "长期以身试毒练就极高抗性，减伤 8% 并大幅抵抗异能/精神侵蚀",
        "evidence": "能把剧毒当零嘴吃下并冷静分析成分，免疫常规迷药与毒雾",
        "effect": {
          "kind": "shield",
          "dmgReducePct": 0.05,
          "resistTags": [
            "异能/术式",
            "精神/灵魂"
          ],
          "defBonusL": 0.12
        }
      },
      {
        "name": "银针点穴·麻痹药粉",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T0",
        "staCost": 14,
        "cd": 3,
        "desc": "袖中弹出银针配合致晕药粉，造成 1.14 倍穿防伤害",
        "evidence": "熟悉人体穴位与药物配比，可瞬间放倒毫无防备的成年人",
        "effect": {
          "kind": "damage",
          "mult": 1.05,
          "ignoreDefL": 0,
          "critBonus": 0.08
        }
      }
    ]
  },
  {
    "id": "shiro_ngnl",
    "name": "白（空白）",
    "work": "游戏人生（No Game No Life）",
    "tier": "T0",
    "isHuman": true,
    "tierEvidence": "普通少女体质（VSBW 10-B），拥有超越超级计算机的弹道与博弈运算力，能精确预判对方每一步动作",
    "dcNote": "肉体极弱但预判命中极高，靠精确计算抢先手反击",
    "setName": "『　』绝对演算",
    "stats": {
      "atk": 1.58,
      "def": 1.58,
      "hp": 70,
      "spd": 0.82,
      "sta": 60,
      "tec": 32,
      "hax": 74,
      "res": 76
    },
    "basicAttackTags": [
      "物理"
    ],
    "traits": [
      {
        "name": "宇宙级弹道演算",
        "type": "常驻被动",
        "tags": [
          "因果/概念"
        ],
        "attackForm": "无",
        "powerTier": "T1",
        "staCost": 0,
        "cd": 0,
        "desc": "将战场所有风速、角度与动作建模为数学公式，获得先手预知与 8% 闪避",
        "evidence": "在全息枪战中单凭风速与跳弹公式精准反杀精灵与天翼种",
        "effect": {
          "kind": "precognition",
          "dodgeBonus": 0.04,
          "dmgReducePct": 0,
          "precognition": true,
          "preDodgeRate": 0.18,
          "interruptBlitz": true
        }
      },
      {
        "name": "将死（Checkmate）精准点杀",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T0",
        "staCost": 14,
        "cd": 3,
        "desc": "锁定敌方必经落点打出必杀计算击，造成 1.15 倍高暴击伤害",
        "evidence": "国际象棋击败神灵种后仍保持零失误精密计算",
        "effect": {
          "kind": "damage",
          "mult": 1.05,
          "ignoreDefL": 0,
          "critBonus": 0.08
        }
      }
    ]
  },
  {
    "id": "aqua_hoshino",
    "name": "阿库亚（星野爱久爱海）",
    "work": "【我推的孩子】",
    "tier": "T0",
    "isHuman": true,
    "tierEvidence": "普通高中生/演员体质（10-B），前世外科医生解剖知识加上极度冷静的复仇算计，擅长抓破绽贴身换命",
    "dcNote": "纯人类体质，靠医学要害知识与冷静算计换血",
    "setName": "黑色星瞳复仇者",
    "stats": {
      "atk": 1.62,
      "def": 1.6,
      "hp": 75,
      "spd": 0.84,
      "sta": 64,
      "tec": 40,
      "hax": 50,
      "res": 78
    },
    "basicAttackTags": [
      "物理"
    ],
    "traits": [
      {
        "name": "冷静诱导·心理布防",
        "type": "常驻被动",
        "tags": [
          "精神/灵魂"
        ],
        "attackForm": "无",
        "powerTier": "T0",
        "staCost": 0,
        "cd": 0,
        "desc": "习惯掩藏情绪并反向利用他人心理，减伤 7% 并抗精神干扰",
        "evidence": "长期在演艺圈与复仇暗线中冷静操纵舆论与人际弱点",
        "effect": {
          "kind": "shield",
          "dmgReducePct": 0.05,
          "resistTags": [
            "精神/灵魂"
          ],
          "defBonusL": 0.12
        }
      },
      {
        "name": "外科解剖要害刺击",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T0",
        "staCost": 14,
        "cd": 3,
        "desc": "依托医生解剖学知识直击致命部位，造成 1.14 倍高暴击伤害",
        "evidence": "熟悉人体致命血管与神经位置，决断极狠",
        "effect": {
          "kind": "damage",
          "mult": 1.05,
          "ignoreDefL": 0,
          "critBonus": 0.08
        }
      }
    ]
  },
  {
    "id": "hwang_inho_frontman",
    "name": "黄仁昊（Front Man）",
    "work": "鱿鱼游戏（第2~3季）",
    "tier": "T1",
    "isHuman": true,
    "tierEvidence": "前精英警察兼游戏负责人（VSBW 9-C，配 M1911 手枪），格斗干脆利落且极擅心理操控与冷酷枪决",
    "dcNote": "M1911 手枪精准点射、近身擒拿与面具威压",
    "setName": "游戏负责人·黑面具",
    "stats": {
      "atk": 3.35,
      "def": 3.25,
      "hp": 112,
      "spd": 2.1,
      "sta": 82,
      "tec": 78,
      "hax": 42,
      "res": 78
    },
    "basicAttackTags": [
      "物理"
    ],
    "traits": [
      {
        "name": "冷酷控场·老练反制",
        "type": "常驻被动",
        "tags": [
          "物理",
          "精神/灵魂"
        ],
        "attackForm": "无",
        "powerTier": "T1",
        "staCost": 0,
        "cd": 0,
        "desc": "前刑警反制经验与极度冷静心态，减伤 12%、闪避提升 10% 并抗精神冲击",
        "evidence": "第2季卧底反杀叛乱玩家与近身压制多名壮汉毫不慌乱",
        "effect": {
          "kind": "shield",
          "dmgReducePct": 0.12,
          "dodgeBonus": 0.1,
          "resistTags": [
            "精神/灵魂"
          ],
          "defBonusL": 0.12
        }
      },
      {
        "name": "M1911 冷血点射",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T1",
        "staCost": 15,
        "cd": 2,
        "desc": "抬手即射命中要害，造成 1.56 倍穿防伤害",
        "evidence": "近距离精准射杀违规者与叛军成员，弹无虚发",
        "effect": {
          "kind": "damage",
          "mult": 1.56,
          "ignoreDefL": 0.18,
          "critBonus": 0.2
        }
      }
    ]
  },
  {
    "id": "seong_gihun",
    "name": "成奇勋（456号）",
    "work": "鱿鱼游戏（第2~3季）",
    "tier": "T1",
    "isHuman": true,
    "tierEvidence": "两度入局的幸存者老兵（VSBW 9-C，配枪械与生存斗志），拥有极强抗打韧性与绝境搏命反杀本能",
    "dcNote": "MP5/手枪点射与街头混战搏命，越残血越难被压垮",
    "setName": "456号不屈幸存者",
    "stats": {
      "atk": 3.08,
      "def": 3.02,
      "hp": 108,
      "spd": 2,
      "sta": 88,
      "tec": 62,
      "hax": 32,
      "res": 82
    },
    "basicAttackTags": [
      "物理"
    ],
    "traits": [
      {
        "name": "生死游戏老兵韧性",
        "type": "常驻被动",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T1",
        "staCost": 0,
        "cd": 0,
        "desc": "历经多轮残酷淘汰赛的求生直觉，提供 16% 减伤与精神抗性",
        "evidence": "从第一季赢到第2~3季武装突围战仍屹立不倒",
        "effect": {
          "kind": "shield",
          "dmgReducePct": 0.16,
          "resistTags": [
            "精神/灵魂"
          ],
          "defBonusL": 0.12
        }
      },
      {
        "name": "绝境夺枪反击",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T1",
        "staCost": 15,
        "cd": 2,
        "desc": "近身搏命夺势后扣动扳机反击，造成 1.55 倍高暴击伤害",
        "evidence": "第2季末带领玩家夺取守卫枪械展开正面交火",
        "effect": {
          "kind": "damage",
          "mult": 1.55,
          "ignoreDefL": 0.16,
          "critBonus": 0.22
        }
      }
    ]
  },
  {
    "id": "klein_moretti_clown",
    "name": "克莱恩·莫雷蒂（序列8小丑）",
    "work": "诡秘之主",
    "tier": "T1",
    "isHuman": true,
    "tierEvidence": "低序列非凡者前期模板（10-A~9-C 街头级），掌握灵视占卜预知、肢体极度协调、纸牌飞镖与左轮精准射击",
    "dcNote": "扑克牌化作钢刃飞射、火焰跳跃逃脱与左轮猎魔子弹点射",
    "setName": "值夜者·占卜小丑",
    "stats": {
      "atk": 3.68,
      "def": 3.4,
      "hp": 112,
      "spd": 2.35,
      "sta": 82,
      "tec": 84,
      "hax": 66,
      "res": 78
    },
    "basicAttackTags": [
      "物理",
      "异能/术式"
    ],
    "traits": [
      {
        "name": "灵视占卜·小丑协调",
        "type": "常驻被动",
        "tags": [
          "异能/术式",
          "精神/灵魂"
        ],
        "attackForm": "无",
        "powerTier": "T1",
        "staCost": 0,
        "cd": 0,
        "desc": "危险直觉提前预警并辅以小丑级柔韧闪避，获预知、16% 闪避与精神抗性",
        "evidence": "序列8小丑赋予超常平衡感与危险直觉，灵视看穿非人隐匿",
        "effect": {
          "kind": "precognition",
          "dodgeBonus": 0.16,
          "dmgReducePct": 0.08,
          "precognition": true,
          "resistTags": [
            "精神/灵魂",
            "异能/术式"
          ],
          "preDodgeRate": 0.24,
          "interruptBlitz": true
        }
      },
      {
        "name": "纸牌飞镖·猎魔银弹",
        "type": "主动招式",
        "tags": [
          "物理",
          "异能/术式"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T1",
        "staCost": 15,
        "cd": 2,
        "desc": "硬质纸牌封锁走位接左轮猎魔银弹穿透，造成 1.54 倍穿防伤害",
        "evidence": "前期凭借纸牌与猎魔子弹多次以弱胜强击杀高一序列敌人",
        "effect": {
          "kind": "damage",
          "mult": 1.54,
          "ignoreDefL": 0.2,
          "critBonus": 0.18
        }
      }
    ]
  },
  {
    "id": "taro_sakamoto_fat",
    "name": "坂本太郎（日常发福期）",
    "work": "坂本日常（SAKAMOTO DAYS）",
    "tier": "T2",
    "isHuman": true,
    "tierEvidence": "传奇退休杀手日常发福态（VSBW 9-B，可单手拦停大巴、弹飞子弹、将任意日用品化作致命兵器）",
    "dcNote": "圆珠笔、橡皮筋、货架商品皆为武器，近战反应与防弹反击极强",
    "setName": "坂本商店·全能店长",
    "stats": {
      "atk": 7.22,
      "def": 6.95,
      "hp": 132,
      "spd": 3.45,
      "sta": 88,
      "tec": 94,
      "hax": 28,
      "res": 76
    },
    "basicAttackTags": [
      "物理"
    ],
    "traits": [
      {
        "name": "硬糖弹弹·杀手直觉",
        "type": "常驻被动",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T2",
        "staCost": 0,
        "cd": 0,
        "desc": "用硬糖弹飞子弹并以肥胖身躯卸力，提供 16% 闪避与 14% 减伤",
        "evidence": "VSBW 记录发福期坂本单手拦停失控大巴并用糖果弹开手枪子弹",
        "effect": {
          "kind": "dodge",
          "dodgeBonus": 0.11,
          "dmgReducePct": 0.1
        }
      },
      {
        "name": "万物兵器·神速店长连打",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T2",
        "staCost": 16,
        "cd": 2,
        "desc": "随手抓起身边杂物连环轰击要害，造成 1.58 倍高暴击伤害",
        "evidence": "以圆珠笔与购物袋轻松碾压多名赏金杀手",
        "effect": {
          "kind": "damage",
          "mult": 1.5,
          "ignoreDefL": 0.15,
          "critBonus": 0.18
        }
      }
    ]
  },
  {
    "id": "laios_touden",
    "name": "莱欧斯·托登",
    "work": "迷宫饭",
    "tier": "T1",
    "isHuman": true,
    "tierEvidence": "资深迷宫重装剑士（9-B 爆墙级，与人型/大型魔物正面角力并拥有魔物剑“剑助”辅助）",
    "dcNote": "剑盾近战硬刚配合“魔物生态学”精准打击弱点",
    "setName": "魔物美食狂战士",
    "stats": {
      "atk": 3.55,
      "def": 3.68,
      "hp": 122,
      "spd": 1.95,
      "sta": 88,
      "tec": 76,
      "hax": 38,
      "res": 78
    },
    "basicAttackTags": [
      "物理"
    ],
    "traits": [
      {
        "name": "重装盾格挡·魔物生态学",
        "type": "常驻被动",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T1",
        "staCost": 0,
        "cd": 0,
        "desc": "全身板甲与圆盾硬抗扑击并识破生物弱点，提供 18% 减伤与精神抗性",
        "evidence": "多次顶住炎龙、狮鹫与梦魇的袭击并冷静分析对方生理构造",
        "effect": {
          "kind": "shield",
          "dmgReducePct": 0.18,
          "resistTags": [
            "精神/灵魂"
          ],
          "defBonusL": 0.12
        }
      },
      {
        "name": "剑助·弱点解剖重斩",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T1",
        "staCost": 16,
        "cd": 2,
        "desc": "大喊恐吓或直劈关节弱点，造成 1.58 倍穿防重击",
        "evidence": "独自斩杀盔甲怪与牵制强敌，关键时刻爆发力惊人",
        "effect": {
          "kind": "damage",
          "mult": 1.58,
          "ignoreDefL": 0.2,
          "critBonus": 0.18
        }
      }
    ]
  },
  {
    "id": "billy_kid_zzz",
    "name": "比利·奇德",
    "work": "绝区零",
    "tier": "T2",
    "isHuman": false,
    "tierEvidence": "旧文明战术智能构造体（9-B 爆墙级常规枪手，高速滑铲绕射与双枪弹幕压制）",
    "dcNote": "改装双枪无限连射、机械抗性与全屏星徽光辉洗地",
    "setName": "狡兔屋·星徽骑士",
    "stats": {
      "atk": 5.1,
      "def": 4.95,
      "hp": 120,
      "spd": 2.85,
      "sta": 86,
      "tec": 86,
      "hax": 35,
      "res": 74
    },
    "basicAttackTags": [
      "物理"
    ],
    "traits": [
      {
        "name": "蹲姿滑铲·智能构造体",
        "type": "常驻被动",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T2",
        "staCost": 0,
        "cd": 0,
        "desc": "构造体躯壳免疫常规精神毒素且机动极高，提供 18% 闪避与 10% 减伤",
        "evidence": "在空洞混战中凭借高速滑铲边躲边射压制以太怪物群",
        "effect": {
          "kind": "dodge",
          "dodgeBonus": 0.18,
          "dmgReducePct": 0.1,
          "resistTags": [
            "精神/灵魂"
          ]
        }
      },
      {
        "name": "终结技·星徽光辉散射",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "范围洗地",
        "powerTier": "T2",
        "staCost": 16,
        "cd": 2,
        "desc": "全方位旋转双枪倾斜大口径弹幕，造成 1.58 倍高暴击范围伤害",
        "evidence": "狡兔屋主力火力输出，弹幕瞬间清场小型以骸",
        "effect": {
          "kind": "damage",
          "mult": 1.58,
          "ignoreDefL": 0.16,
          "critBonus": 0.22
        }
      }
    ]
  },
  {
    "id": "okarun_turbo",
    "name": "厄卡伦（高速婆婆形态）",
    "work": "胆大党（DAN DA DAN）",
    "tier": "T2",
    "isHuman": true,
    "tierEvidence": "高速婆婆灵力附体形态（VSBW 9-A ~ 8-C 小楼~大楼级，百公里时速“全力全开”极速冲撞）",
    "dcNote": "极高突进速度与诅咒爪牙连击，爆发极高但耐力消耗大",
    "setName": "高速婆婆·全力全开",
    "stats": {
      "atk": 7.15,
      "def": 6.55,
      "hp": 112,
      "spd": 3.65,
      "sta": 78,
      "tec": 82,
      "hax": 58,
      "res": 72
    },
    "basicAttackTags": [
      "物理",
      "异能/术式"
    ],
    "traits": [
      {
        "name": "高速婆婆步法",
        "type": "常驻被动",
        "tags": [
          "物理",
          "异能/术式"
        ],
        "attackForm": "无",
        "powerTier": "T2",
        "staCost": 0,
        "cd": 0,
        "desc": "高速移动产生残影极难命中，提供 18% 闪避与 10% 减伤",
        "evidence": "多次在高速移动中规避邪视与外星人激光追击",
        "effect": {
          "kind": "dodge",
          "dodgeBonus": 0.18,
          "dmgReducePct": 0.1
        }
      },
      {
        "name": "本气全开·百公里撞击",
        "type": "主动招式",
        "tags": [
          "物理",
          "异能/术式"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T2",
        "staCost": 18,
        "cd": 2,
        "desc": "一瞬间加速到极致轰撞敌方躯干，造成 1.62 倍高穿防爆发",
        "evidence": "VSBW 测算厄卡伦全力撞击邪视与巨型外星人达 9-A~8-C 级",
        "effect": {
          "kind": "damage",
          "mult": 1.62,
          "ignoreDefL": 0.22,
          "critBonus": 0.18
        }
      }
    ]
  },
  {
    "id": "v_cyberpunk_2077",
    "name": "V（赛博朋克2077·斯安威斯坦流）",
    "work": "赛博朋克2077",
    "tier": "T2",
    "isHuman": false,
    "tierEvidence": "夜之城传奇佣兵毕业配置（VSBW High 8-C 大楼级，可正面对抗亚当·重锤，军用科技“远地点”斯安威斯坦极速反应）",
    "dcNote": "时间膨胀级义体加速配合螳螂刀/黑客短路穿甲",
    "setName": "夜之城活传奇·远地点",
    "stats": {
      "atk": 7.2,
      "def": 6.7,
      "hp": 120,
      "spd": 3.7,
      "sta": 86,
      "tec": 90,
      "hax": 62,
      "res": 74
    },
    "basicAttackTags": [
      "物理",
      "能量/气"
    ],
    "traits": [
      {
        "name": "斯安威斯坦·时间膨胀",
        "type": "常驻被动",
        "tags": [
          "物理",
          "时空"
        ],
        "attackForm": "无",
        "powerTier": "T2",
        "staCost": 0,
        "cd": 0,
        "desc": "开启军用级神经加速使世界进入慢动作，提供 18% 闪避与 12% 减伤",
        "evidence": "VSBW 评级可在极速下格挡 7 马赫弹道并正面拼赢亚当·重锤",
        "effect": {
          "kind": "dodge",
          "dodgeBonus": 0.14,
          "dmgReducePct": 0.1
        }
      },
      {
        "name": "黑客义体过载·螳螂刀连斩",
        "type": "主动招式",
        "tags": [
          "物理",
          "异能/术式"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T2",
        "staCost": 16,
        "cd": 2,
        "desc": "先以义体过载干扰防御再用热能螳螂刀高速连斩，造成 1.56 倍穿防伤害",
        "evidence": "在荒坂塔单人杀穿精英特种部队与重装机甲",
        "effect": {
          "kind": "damage",
          "mult": 1.56,
          "ignoreDefL": 0.22,
          "critBonus": 0.18
        }
      }
    ]
  },
  {
    "id": "togo_shiba",
    "name": "柴登吾",
    "work": "神乐钵（Kagurabachi）",
    "tier": "T3",
    "isHuman": true,
    "tierEvidence": "毗灼/神乐钵顶配玄力术师（VSBW 2026 年定级 8-B 街区级），核心术式“瞬移”实现高频空间置换与重力级冲击掌",
    "dcNote": "空间瞬移奇袭、高空坠落打击与强体术近战压制",
    "setName": "自由瞬移玄力师",
    "stats": {
      "atk": 9.65,
      "def": 9.4,
      "hp": 122,
      "spd": 3.8,
      "sta": 88,
      "tec": 90,
      "hax": 74,
      "res": 78
    },
    "basicAttackTags": [
      "物理",
      "时空"
    ],
    "traits": [
      {
        "name": "空间瞬移·节奏掌控",
        "type": "常驻被动",
        "tags": [
          "时空",
          "异能/术式"
        ],
        "attackForm": "无",
        "powerTier": "T3",
        "staCost": 0,
        "cd": 0,
        "desc": "随时将自身与触及目标瞬移至高空或死角，获得 20% 闪避与 12% 减伤",
        "evidence": "单人瞬移连续戏耍多名涟家精锐与十刃级护卫",
        "effect": {
          "kind": "dodge",
          "dodgeBonus": 0.14,
          "dmgReducePct": 0.09,
          "resistTags": [
            "时空"
          ]
        }
      },
      {
        "name": "高空瞬移砸地·玄力冲击掌",
        "type": "主动招式",
        "tags": [
          "物理",
          "时空"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T3",
        "staCost": 18,
        "cd": 2,
        "desc": "抓握目标瞬移至数百米高空再自由落体轰击，造成 1.60 倍高穿防伤害",
        "evidence": "标志性审讯与实战连招，瞬间瓦解敌方护身玄力",
        "effect": {
          "kind": "damage",
          "mult": 1.6,
          "ignoreDefL": 0.24,
          "critBonus": 0.16
        }
      }
    ]
  },
  {
    "id": "renji_abarai_wangba",
    "name": "阿散井恋次（尸魂界篇·汪吧版）",
    "work": "死神（Bleach）",
    "tier": "T4",
    "isHuman": false,
    "tierEvidence": "按汪吧近年“三街”严判口径（剥离灵压盒子，仅认肉眼破坏表现），尸魂界篇六番队副队长始解蛇尾丸落位 T4（8-B 街区级）",
    "dcNote": "蛇尾丸多段伸缩斩击与狒骨大炮中距离灵压冲击",
    "setName": "咆哮吧蛇尾丸（汪吧版）",
    "stats": {
      "atk": 10.78,
      "def": 10.72,
      "hp": 136,
      "spd": 4,
      "sta": 88,
      "tec": 84,
      "hax": 56,
      "res": 76
    },
    "basicAttackTags": [
      "物理",
      "能量/气"
    ],
    "traits": [
      {
        "name": "死神灵压·瞬步架挡",
        "type": "常驻被动",
        "tags": [
          "能量/气",
          "精神/灵魂"
        ],
        "attackForm": "无",
        "powerTier": "T4",
        "staCost": 0,
        "cd": 0,
        "desc": "死神灵子躯壳配合瞬步机动，提供 14% 减伤、10% 闪避与灵魂抗性",
        "evidence": "尸魂界篇正面硬抗一护斩月并展现出顽强副队长级耐力",
        "effect": {
          "kind": "dodge",
          "dmgReducePct": 0.14,
          "dodgeBonus": 0.1,
          "resistTags": [
            "精神/灵魂",
            "能量/气"
          ]
        }
      },
      {
        "name": "蛇尾丸·狒牙绝咬",
        "type": "主动招式",
        "tags": [
          "物理",
          "能量/气"
        ],
        "attackForm": "范围洗地",
        "powerTier": "T4",
        "staCost": 18,
        "cd": 2,
        "desc": "多段蛇腹刀刃全方位包抄合围爆裂，造成 1.62 倍高穿防伤害",
        "evidence": "尸魂界篇主力爆发技，大范围斩碎建筑群",
        "effect": {
          "kind": "damage",
          "mult": 1.72,
          "ignoreDefL": 0.22,
          "critBonus": 0.16
        }
      }
    ]
  },
  {
    "id": "nobita_nobi_wangba_t0",
    "name": "野比大雄（满配道具流·汪吧T0）",
    "work": "哆啦A梦",
    "tier": "T0",
    "isHuman": true,
    "tierEvidence": "汪吧T0彩蛋角色：本体仅为 10-B 普通小学生，但携带着如果电话亭/恶魔护照/独裁者按钮等22世纪因果律级道具，形成低梯面板与降维机制的极致反差",
    "dcNote": "本体近战白板，靠神枪手快枪反应与因果道具打穿防护",
    "setName": "四次元因果律彩蛋",
    "stats": {
      "atk": 1.56,
      "def": 1.5,
      "hp": 68,
      "spd": 0.9,
      "sta": 95,
      "tec": 95,
      "hax": 99,
      "res": 92
    },
    "basicAttackTags": [
      "物理",
      "因果/概念"
    ],
    "traits": [
      {
        "name": "如果电话亭·因果改写",
        "type": "常驻被动",
        "tags": [
          "因果/概念"
        ],
        "attackForm": "无",
        "powerTier": "T10",
        "staCost": 8,
        "cd": 1,
        "desc": "借助22世纪因果律道具改写不利展开，将非宇宙级敌方的攻击强制归零并反击",
        "evidence": "如果电话亭与恶魔护照等道具在原作中具备改写世界规则与绝对强制力",
        "effect": {
          "kind": "zero_return",
          "counterMult": 1.6
        }
      },
      {
        "name": "神枪手快枪·0.1秒预判",
        "type": "常驻被动",
        "tags": [
          "因果/概念",
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T10",
        "staCost": 0,
        "cd": 0,
        "desc": "宇宙级射击直觉配合因果道具预警，无视速度差触发 75% 预判闪避并打断连击",
        "evidence": "大雄 0.1 秒拔枪神射天赋与未来道具规避机制结合",
        "effect": {
          "kind": "precognition",
          "preDodgeRate": 0.75,
          "interruptBlitz": true
        }
      },
      {
        "name": "替身人偶·恶魔护照免死",
        "type": "常驻被动",
        "tags": [
          "因果/概念"
        ],
        "attackForm": "无",
        "powerTier": "T10",
        "staCost": 0,
        "cd": 0,
        "desc": "触发四次元保命道具，最多 2 次满血复活并获得额外闪避",
        "evidence": "22世纪保命道具组合提供多次容错与因果级豁免",
        "effect": {
          "kind": "revive",
          "uses": 2,
          "healRatio": 1,
          "grantEvade": true
        }
      },
      {
        "name": "独裁者按钮·因果抹消",
        "type": "主动招式",
        "tags": [
          "因果/概念"
        ],
        "attackForm": "无",
        "powerTier": "T10",
        "staCost": 15,
        "cd": 3,
        "desc": "按下按钮直接从因果层面抹除目标（对宇宙级以上存在受高位格压制）",
        "evidence": "独裁者按钮可将指定目标的存在彻底抹消",
        "effect": {
          "kind": "instant_kill",
          "chargeRounds": 0,
          "requireHuman": false,
          "haxScale": 1.25
        }
      },
      {
        "name": "空气炮·四次元穿防连射",
        "type": "主动招式",
        "tags": [
          "因果/概念",
          "能量/气"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T10",
        "staCost": 12,
        "cd": 2,
        "desc": "0.1秒神速拔枪配合降维道具冲击，造成 2.2 倍高穿防伤害",
        "evidence": "大雄宇宙级射击天赋搭配空气炮、冲击枪与概念级道具",
        "effect": {
          "kind": "damage",
          "mult": 2.2,
          "ignoreDefL": 1.5,
          "critBonus": 0.3
        }
      }
    ]
  },
  {
    "id": "haruhi_suzumiya_wangba_t0",
    "name": "凉宫春日（无自觉常态·汪吧T0）",
    "work": "凉宫春日的忧郁",
    "tier": "T0",
    "isHuman": true,
    "tierEvidence": "汪吧T0彩蛋角色：VSBW 定级常态肉身为 10-B 普通女高中生，但潜意识携带 2-C 多元宇宙级创世/闭锁空间改写权限",
    "dcNote": "平时仅用普通体术交手，情绪波动时潜意识触发闭锁空间规则挤压",
    "setName": "SOS团长神格彩蛋",
    "stats": {
      "atk": 1.63,
      "def": 1.6,
      "hp": 74,
      "spd": 0.88,
      "sta": 95,
      "tec": 86,
      "hax": 99,
      "res": 88
    },
    "basicAttackTags": [
      "物理",
      "因果/概念"
    ],
    "traits": [
      {
        "name": "神格法则·闭锁因果归零",
        "type": "常驻被动",
        "tags": [
          "因果/概念"
        ],
        "attackForm": "无",
        "powerTier": "T10",
        "staCost": 8,
        "cd": 1,
        "desc": "潜意识拒绝不利于自己的展开，将非宇宙级敌方进攻强制归零并反击",
        "evidence": "VSBW 词条明确标注其 10-B 常态身板下潜藏 2-C 多元宇宙级现实改写权限",
        "effect": {
          "kind": "zero_return",
          "counterMult": 1.6
        }
      },
      {
        "name": "无自觉创世护佑",
        "type": "常驻被动",
        "tags": [
          "因果/概念",
          "时空"
        ],
        "attackForm": "无",
        "powerTier": "T10",
        "staCost": 0,
        "cd": 0,
        "desc": "神格潜意识自动隔绝异常伤害，等效防御 +1.2 对数且减伤 55%",
        "evidence": "闭锁空间神格权限对低维伤害的天然排斥",
        "effect": {
          "kind": "shield",
          "defBonusL": 0.8,
          "dmgReducePct": 0.35
        }
      },
      {
        "name": "闭锁空间·神人领域",
        "type": "领域结界",
        "tags": [
          "因果/概念",
          "时空"
        ],
        "attackForm": "范围洗地",
        "powerTier": "T10",
        "staCost": 18,
        "cd": 4,
        "desc": "展开闭锁空间 3 回合，强制眩晕敌方 2 回合且攻击对数 +1.5",
        "evidence": "情绪波动时创造闭锁空间并召唤蓝色巨人神人破坏重构周围因果",
        "effect": {
          "kind": "domain",
          "duration": 3,
          "stunRounds": 2,
          "atkBonusL": 1.5
        }
      },
      {
        "name": "世界重启冲动",
        "type": "常驻被动",
        "tags": [
          "因果/概念"
        ],
        "attackForm": "无",
        "powerTier": "T10",
        "staCost": 0,
        "cd": 0,
        "desc": "濒死时潜意识直接重置时间线与世界状态，最多 2 次满血复活",
        "evidence": "拥有随时抹除旧世界并重塑新世界的神格权能",
        "effect": {
          "kind": "revive",
          "uses": 2,
          "healRatio": 1,
          "grantEvade": true
        }
      },
      {
        "name": "团长敕令·神人压制",
        "type": "主动招式",
        "tags": [
          "因果/概念"
        ],
        "attackForm": "范围洗地",
        "powerTier": "T10",
        "staCost": 12,
        "cd": 2,
        "desc": "引动闭锁空间神人虚影挤压敌方，造成 2.4 倍高穿防伤害",
        "evidence": "烦躁时产生蓝色巨人神人破坏封闭空间并重塑周围因果",
        "effect": {
          "kind": "damage",
          "mult": 2.4,
          "ignoreDefL": 1.6,
          "critBonus": 0.25
        }
      }
    ]
  },
  {
    "id": "kaguya_shinomiya",
    "name": "四宫辉夜",
    "work": "辉夜大小姐想让我告白",
    "tier": "T0",
    "isHuman": true,
    "tierEvidence": "普通女高中生体质（10-B ~ 10-A），接受四宫财阀精英弓道与合气道训练，擅长心理博弈与精密算计",
    "dcNote": "无超自然破坏力，靠弓道精准射击与合气道借力打力周旋",
    "setName": "秀知院冰之副会长",
    "stats": {
      "atk": 1.66,
      "def": 1.62,
      "hp": 78,
      "spd": 0.88,
      "sta": 64,
      "tec": 86,
      "hax": 56,
      "res": 80
    },
    "basicAttackTags": [
      "物理"
    ],
    "traits": [
      {
        "name": "四宫家合气·冷静算计",
        "type": "常驻被动",
        "tags": [
          "物理",
          "精神/灵魂"
        ],
        "attackForm": "无",
        "powerTier": "T0",
        "staCost": 0,
        "cd": 0,
        "desc": "精英体术架挡配合心理压制，减伤 5%、闪避 +3% 并抵抗精神干扰",
        "evidence": "四宫本家培养的防身术与高强度情绪控制能力",
        "effect": {
          "kind": "shield",
          "dmgReducePct": 0.05,
          "dodgeBonus": 0.03,
          "resistTags": [
            "精神/灵魂"
          ],
          "defBonusL": 0.12
        }
      },
      {
        "name": "全国级弓道绝矢",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T0",
        "staCost": 14,
        "cd": 3,
        "desc": "拉满和弓精准狙击要害，造成 1.12 倍高暴击伤害",
        "evidence": "弓道部王牌，面对高压局面仍能稳定正中靶心",
        "effect": {
          "kind": "damage",
          "mult": 1.08,
          "ignoreDefL": 0.04,
          "critBonus": 0.1
        }
      }
    ]
  },
  {
    "id": "john_constantine_wangba_t0",
    "name": "约翰·康斯坦丁（DC·汪吧T0）",
    "work": "DC漫画（地狱神探）",
    "tier": "T1",
    "isHuman": true,
    "tierEvidence": "汪吧T0彩蛋角色：VSBW 现行词条定级肉身为 10-B ~ 9-C，但凭共时性波动与愿望火柴等仪式可达 Low 1-C ~ 1-C（高维无限盒子压级到低量级）",
    "dcNote": "肉搏仅普通成年男性水准，全靠共时性幸运与魔神契约反杀高维存在",
    "setName": "地狱神探因果彩蛋",
    "stats": {
      "atk": 3.65,
      "def": 3.4,
      "hp": 118,
      "spd": 2.15,
      "sta": 95,
      "tec": 88,
      "hax": 99,
      "res": 96
    },
    "basicAttackTags": [
      "物理",
      "异能/术式",
      "因果/概念"
    ],
    "traits": [
      {
        "name": "共时性波动（Synchronicity）",
        "type": "常驻被动",
        "tags": [
          "因果/概念"
        ],
        "attackForm": "无",
        "powerTier": "T10",
        "staCost": 0,
        "cd": 0,
        "desc": "宇宙级幸运因果流永远站在自己一侧，无视速度差触发 80% 预判闪避并打断连击",
        "evidence": "VSBW 经典词条，屡次靠共时性逃生并反算地狱三巨头",
        "effect": {
          "kind": "precognition",
          "preDodgeRate": 0.8,
          "interruptBlitz": true
        }
      },
      {
        "name": "地狱三巨头·因果反算归零",
        "type": "常驻被动",
        "tags": [
          "因果/概念",
          "精神/灵魂"
        ],
        "attackForm": "无",
        "powerTier": "T10",
        "staCost": 8,
        "cd": 1,
        "desc": "通过多重魔神契约反算敌方行动，将非宇宙级进攻强制归零并反击",
        "evidence": "以区区凡人之躯靠契约漏洞连续反杀高维魔神",
        "effect": {
          "kind": "zero_return",
          "counterMult": 1.6
        }
      },
      {
        "name": "反魔结界·高维术式抹消",
        "type": "常驻被动",
        "tags": [
          "因果/概念"
        ],
        "attackForm": "无",
        "powerTier": "T10",
        "staCost": 0,
        "cd": 0,
        "desc": "免疫并抹消一切非宇宙级的能量、异能、时空与精神类攻击或防护",
        "evidence": "精通 DC 宇宙最顶级的封印与反制黑魔法",
        "effect": {
          "kind": "nullify",
          "nullifyTags": [
            "能量/气",
            "异能/术式",
            "时空",
            "精神/灵魂"
          ]
        }
      },
      {
        "name": "灵魂质押·欺诈复活",
        "type": "常驻被动",
        "tags": [
          "因果/概念",
          "精神/灵魂"
        ],
        "attackForm": "无",
        "powerTier": "T10",
        "staCost": 0,
        "cd": 0,
        "desc": "靠把灵魂同时卖给多位地狱领主卡死死亡判定，最多 2 次满血复活",
        "evidence": "经典名场面：地狱三巨头因争夺灵魂所有权不敢让其真正死去",
        "effect": {
          "kind": "revive",
          "uses": 2,
          "healRatio": 1,
          "grantEvade": true
        }
      },
      {
        "name": "愿望火柴·魔神欺诈契约",
        "type": "主动招式",
        "tags": [
          "因果/概念",
          "精神/灵魂"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T10",
        "staCost": 14,
        "cd": 2,
        "desc": "点燃愿望火柴引动高维契约咒术，造成 2.3 倍高穿防伤害",
        "evidence": "凭愿望火柴与高阶黑魔法多次正面压制乃至威胁神魔级存在",
        "effect": {
          "kind": "damage",
          "mult": 2.3,
          "ignoreDefL": 1.6,
          "critBonus": 0.3
        }
      }
    ]
  },
  {
    "id": "chen_haonan",
    "name": "陈浩南",
    "work": "古惑仔（港漫原著）",
    "tier": "T1",
    "isHuman": true,
    "tierEvidence": "经典港漫街头格斗巅峰人体（9-C），铜锣湾扛把子，长期刀战与街头搏杀练就极强抗击打与凶狠砍杀力",
    "dcNote": "港漫写实街头战力，依赖拳脚狠劲与开山刀贴身拼命",
    "setName": "铜锣湾扛把子",
    "stats": {
      "atk": 3.38,
      "def": 3.32,
      "hp": 120,
      "spd": 2.05,
      "sta": 84,
      "tec": 74,
      "hax": 32,
      "res": 76
    },
    "basicAttackTags": [
      "物理"
    ],
    "traits": [
      {
        "name": "洪兴龙头血战韧性",
        "type": "常驻被动",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T1",
        "staCost": 0,
        "cd": 0,
        "desc": "街头百战积累的抗痛与临战经验，减伤 8% 并提升闪避 5%",
        "evidence": "多次在重伤与寡不敌众的江湖厮杀中硬扛砍伤反杀",
        "effect": {
          "kind": "shield",
          "dmgReducePct": 0.08,
          "dodgeBonus": 0.05,
          "defBonusL": 0.12
        }
      },
      {
        "name": "开山刀·绝命连斩",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T1",
        "staCost": 16,
        "cd": 2,
        "desc": "贴身欺近挥出狠辣连斩，造成 1.32 倍伤害并附带暴击压制",
        "evidence": "港漫后期单挑多路帮派好手的看家近战绝技",
        "effect": {
          "kind": "damage",
          "mult": 1.36,
          "ignoreDefL": 0.1,
          "critBonus": 0.14
        }
      }
    ]
  },
  {
    "id": "ada_wong",
    "name": "艾达·王",
    "work": "生化危机",
    "tier": "T1",
    "isHuman": true,
    "tierEvidence": "顶级生化特工（VSBW 9-C），体术敏捷与战术枪械精通，长期在生化危机现场单兵穿梭并压制变异体",
    "dcNote": "标准人体极限特工配置，擅长爪钩枪立体机动与精准点射",
    "setName": "暗影绯红特工",
    "stats": {
      "atk": 3.65,
      "def": 3.4,
      "hp": 114,
      "spd": 2.45,
      "sta": 80,
      "tec": 88,
      "hax": 42,
      "res": 78
    },
    "basicAttackTags": [
      "物理"
    ],
    "traits": [
      {
        "name": "爪钩枪立体机动",
        "type": "常驻被动",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T1",
        "staCost": 0,
        "cd": 0,
        "desc": "凭借爪钩枪高速变向与特工身法，获得 11% 闪避与 5% 减伤",
        "evidence": "在多部正传中以爪钩枪瞬间脱离包围并反制大型B.O.W.",
        "effect": {
          "kind": "dodge",
          "dodgeBonus": 0.11,
          "dmgReducePct": 0.05
        }
      },
      {
        "name": "战术弩箭·黑尾点射",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T1",
        "staCost": 16,
        "cd": 2,
        "desc": "瞄准弱点连续点射与爆破弩箭打击，造成 1.30 倍穿防伤害",
        "evidence": "特工标配高精度武器组，擅长以巧破力",
        "effect": {
          "kind": "damage",
          "mult": 1.3,
          "ignoreDefL": 0.1,
          "critBonus": 0.14
        }
      }
    ]
  },
  {
    "id": "tooru_wou_wangba_t0",
    "name": "透龙（Wonder of U）",
    "work": "JOJO的奇妙冒险 第八部",
    "tier": "T2",
    "isHuman": false,
    "tierEvidence": "NGA与汪吧公认“砸坑破坏力强爆砖/爆墙（T2），机制虽强但受限于本体身板与被动触发条件，归入常规 T2 机制角色（VSBW 规则条目另计）",
    "dcNote": "替身正面肉搏较弱，一旦敌方产生追击/攻击意图即触发穿甲级灾厄",
    "setName": "奇迹于你·灾厄法则",
    "stats": {
      "atk": 5.4,
      "def": 5.2,
      "hp": 108,
      "spd": 2.4,
      "sta": 82,
      "tec": 84,
      "hax": 99,
      "res": 88
    },
    "basicAttackTags": [
      "物理",
      "因果/概念"
    ],
    "traits": [
      {
        "name": "灾厄（Wonder of U·追踪即反噬）",
        "type": "常驻被动",
        "tags": [
          "因果/概念"
        ],
        "attackForm": "无",
        "powerTier": "T4",
        "staCost": 8,
        "cd": 1,
        "desc": "对透龙产生攻击意图即触发因果灾厄：将来袭攻击归零并以 1.4 倍伤害反噬攻击者",
        "evidence": "JOJO 第八部：追踪 Wonder of U 的人都会遭遇雨滴穿身、坠物等致命灾厄",
        "effect": {
          "kind": "zero_return",
          "counterMult": 1.4
        }
      },
      {
        "name": "灾厄之理（自动防反因果）",
        "type": "常驻被动",
        "tags": [
          "因果/概念"
        ],
        "attackForm": "无",
        "powerTier": "T4",
        "staCost": 0,
        "cd": 0,
        "desc": "对任何产生追击/攻击意图的目标降下灾厄偏移，获得预知、10% 闪避与 8% 减伤",
        "evidence": "奇迹于你（Wonder of U）把“追击”判定为因果灾厄触发条件，日常雨滴也能击穿人体",
        "effect": {
          "kind": "precognition",
          "dodgeBonus": 0.12,
          "dmgReducePct": 0.12,
          "precognition": true,
          "resistTags": [
            "因果/概念"
          ],
          "preDodgeRate": 0.45,
          "interruptBlitz": true
        }
      },
      {
        "name": "因果灾厄·致命穿刺",
        "type": "主动招式",
        "tags": [
          "因果/概念",
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T2",
        "staCost": 17,
        "cd": 2,
        "desc": "将环境物体动能转化为无视常规护甲的灾厄碰撞，造成 1.38 倍穿防伤害",
        "evidence": "撞击桌角、飞溅树叶与雨滴在灾厄加持下均能瞬间重创替身使者",
        "effect": {
          "kind": "damage",
          "mult": 1.48,
          "ignoreDefL": 0.25,
          "critBonus": 0.15
        }
      }
    ]
  },
  {
    "id": "liaoyuan_huo",
    "name": "燎原火（赵云）",
    "work": "火凤燎原（港漫）",
    "tier": "T2",
    "isHuman": true,
    "tierEvidence": "港漫巅峰刺客与猛将（9-B 爆墙级），天生痛觉屏蔽与残兵首领技艺，万军之中直取上将首级并硬撼吕布级别怪物",
    "dcNote": "极高耐痛换血与短兵/长枪穿刺爆发，肉体破坏稳居爆墙级",
    "setName": "残兵之首·无痛战神",
    "stats": {
      "atk": 4.85,
      "def": 4.7,
      "hp": 128,
      "spd": 2.75,
      "sta": 86,
      "tec": 88,
      "hax": 38,
      "res": 84
    },
    "basicAttackTags": [
      "物理"
    ],
    "traits": [
      {
        "name": "天生无痛觉·残兵死战",
        "type": "常驻被动",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T2",
        "staCost": 0,
        "cd": 0,
        "desc": "没有痛觉限制且身法诡谲，获得 10% 减伤、8% 闪避与异常精神抗性",
        "evidence": "多次以自残换伤战术突破名将防线，长坂坡七进七出极限续航",
        "effect": {
          "kind": "shield",
          "dmgReducePct": 0.1,
          "dodgeBonus": 0.08,
          "resistTags": [
            "精神/灵魂"
          ],
          "defBonusL": 0.12
        }
      },
      {
        "name": "黑暗兵法·龙胆穿心枪",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T2",
        "staCost": 17,
        "cd": 2,
        "desc": "暗器佯攻接长枪全力突刺，造成 1.48 倍高暴击穿防伤害",
        "evidence": "火凤燎原中融合刺客暗杀与战场枪法的绝杀连段",
        "effect": {
          "kind": "damage",
          "mult": 1.4,
          "ignoreDefL": 0.12,
          "critBonus": 0.14
        }
      }
    ]
  },
  {
    "id": "dio_black_panther_wangba_t0",
    "name": "迪奥（黑豹列传·惊世生命体·汪吧T0）",
    "work": "黑豹列传（港漫）",
    "tier": "T3",
    "isHuman": false,
    "tierEvidence": "汪吧T0核心港漫彩蛋：常规肉搏与破坏力停在爆楼（T3 8-C），但作为“时间之子/惊世生命体”诞生即可倒转地球百年时间，后期更掌管多元宇宙无限时空流向",
    "dcNote": "日常拳脚为港漫爆楼水准，时间倒流与高维时空干扰使其在低梯成为绝对机制彩蛋",
    "setName": "时间之子·惊世生命体",
    "stats": {
      "atk": 9.55,
      "def": 9.35,
      "hp": 148,
      "spd": 4.25,
      "sta": 98,
      "tec": 92,
      "hax": 99,
      "res": 95
    },
    "basicAttackTags": [
      "物理",
      "时空"
    ],
    "traits": [
      {
        "name": "时间之子·绝对时停",
        "type": "主动招式",
        "tags": [
          "时空",
          "因果/概念"
        ],
        "attackForm": "无",
        "powerTier": "T10",
        "staCost": 16,
        "cd": 3,
        "desc": "冻结高维时间流，使非宇宙级目标陷入 2 回合时间静止",
        "evidence": "掌管多元宇宙无限时空流向的时间之子权能",
        "effect": {
          "kind": "time_stop",
          "duration": 2
        }
      },
      {
        "name": "倒转百年·因果归零",
        "type": "常驻被动",
        "tags": [
          "时空",
          "因果/概念"
        ],
        "attackForm": "无",
        "powerTier": "T10",
        "staCost": 8,
        "cd": 1,
        "desc": "倒转时间流向将敌方进攻强制抹回出手前并发动反击",
        "evidence": "出生时附带力量即可倒转地球百年时间",
        "effect": {
          "kind": "zero_return",
          "counterMult": 1.6
        }
      },
      {
        "name": "惊世生命体·时间护体",
        "type": "常驻被动",
        "tags": [
          "时空"
        ],
        "attackForm": "无",
        "powerTier": "T10",
        "staCost": 0,
        "cd": 0,
        "desc": "自主操控局部时间流速抵消伤害，等效防御 +1.4 对数且减伤 55%",
        "evidence": "惊世生命体时间力场对常规物理与能量攻势的绝对迟滞",
        "effect": {
          "kind": "shield",
          "defBonusL": 1.4,
          "dmgReducePct": 0.55
        }
      },
      {
        "name": "真神系不死性前兆",
        "type": "常驻被动",
        "tags": [
          "时空",
          "因果/概念"
        ],
        "attackForm": "无",
        "powerTier": "T10",
        "staCost": 0,
        "cd": 0,
        "desc": "依托多元时空锚点再生，最多 2 次满血复活并附带闪避加成",
        "evidence": "时间之子具备超越常规生死界限的时空再生力",
        "effect": {
          "kind": "revive",
          "uses": 2,
          "healRatio": 1,
          "grantEvade": true
        }
      },
      {
        "name": "惊世时空挤压碎击",
        "type": "主动招式",
        "tags": [
          "时空",
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T10",
        "staCost": 14,
        "cd": 2,
        "desc": "冻结局部时间节点后轰出穿甲重击，造成 2.3 倍高穿防伤害",
        "evidence": "汪吧“爆楼T0”代表性反差：低破坏画风下藏着跨量级时间规则压制",
        "effect": {
          "kind": "damage",
          "mult": 2.3,
          "ignoreDefL": 1.5,
          "critBonus": 0.25
        }
      }
    ]
  },
  {
    "id": "bu_jingyun_early",
    "name": "步惊云（天下会前期）",
    "work": "风云（港漫）",
    "tier": "T3",
    "isHuman": true,
    "tierEvidence": "港漫《风云》前期爆屋~爆楼级（9-A ~ 8-C），移植麒麟臂后劲力暴涨，排云掌可隔空轰塌天下会殿宇石柱",
    "dcNote": "近中距离掌风震碎建筑，配麒麟臂刚猛硬撼",
    "setName": "不哭死神·排云掌",
    "stats": {
      "atk": 8.55,
      "def": 8.45,
      "hp": 130,
      "spd": 3.4,
      "sta": 88,
      "tec": 86,
      "hax": 44,
      "res": 78
    },
    "basicAttackTags": [
      "物理",
      "能量/气"
    ],
    "traits": [
      {
        "name": "麒麟臂霸体气劲",
        "type": "常驻被动",
        "tags": [
          "物理",
          "能量/气"
        ],
        "attackForm": "无",
        "powerTier": "T3",
        "staCost": 0,
        "cd": 0,
        "desc": "火麒麟血脉手臂提供极强力量与护体气劲，减伤 12% 并提升 6% 闪避",
        "evidence": "移植于岳麒麟臂后力量、耐力与排云掌威力倍增",
        "effect": {
          "kind": "shield",
          "dmgReducePct": 0.12,
          "dodgeBonus": 0.06,
          "resistTags": [
            "能量/气"
          ],
          "defBonusL": 0.12
        }
      },
      {
        "name": "排云掌·翻云覆雨",
        "type": "主动招式",
        "tags": [
          "能量/气",
          "物理"
        ],
        "attackForm": "范围洗地",
        "powerTier": "T3",
        "staCost": 18,
        "cd": 2,
        "desc": "刚猛无俦的掌劲连环爆破，造成 1.56 倍穿防伤害",
        "evidence": "天下会前期力战群雄与各路武林宿老的代表绝学",
        "effect": {
          "kind": "damage",
          "mult": 1.56,
          "ignoreDefL": 0.18,
          "critBonus": 0.14
        }
      }
    ]
  },
  {
    "id": "superman_dceu_wangba",
    "name": "超人·亨利卡维尔（DCEU·汪吧版）",
    "work": "DC扩展宇宙（DCEU）",
    "tier": "T4",
    "isHuman": false,
    "tierEvidence": "按汪吧 2025–2026 严判口径（不认报纸移板块与母盒叠盒，只认《钢铁之躯》拆楼砸街表现及《BVS》吃核弹濒死），定位 T4 爆街级（对比 VSBW High 5-A ~ Low 4-C）",
    "dcNote": "极高机动冲撞与热视线切穿街区建筑，但惧怕高当量核爆与氪石削弱",
    "setName": "钢铁之躯（汪吧版）",
    "stats": {
      "atk": 11.45,
      "def": 11.38,
      "hp": 175,
      "spd": 4.65,
      "sta": 95,
      "tec": 84,
      "hax": 46,
      "res": 88
    },
    "basicAttackTags": [
      "物理"
    ],
    "traits": [
      {
        "name": "黄太阳氪星铁躯",
        "type": "常驻被动",
        "tags": [
          "物理",
          "能量/气"
        ],
        "attackForm": "无",
        "powerTier": "T4",
        "staCost": 0,
        "cd": 0,
        "desc": "常规枪炮坦克完全无法破防的氪星肉身与高速飞行机动，减伤 15%、闪避 +8%",
        "evidence": "《正义联盟》硬抗荒原狼斧劈并单手压制神奇女侠与海王，但仍受大当量核爆重创",
        "effect": {
          "kind": "shield",
          "dmgReducePct": 0.24,
          "dodgeBonus": 0.07,
          "resistTags": [
            "物理",
            "能量/气"
          ],
          "defBonusL": 0.3
        }
      },
      {
        "name": "超音速冲撞·热视线贯穿",
        "type": "主动招式",
        "tags": [
          "能量/气",
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T4",
        "staCost": 18,
        "cd": 2,
        "desc": "超音速突进配合高能热视线贯穿轰击，造成 1.76 倍穿防伤害并附带 25% 暴击加成",
        "evidence": "大都会决战中与佐德将军撞穿多座摩天大楼并引爆街区级冲击波",
        "effect": {
          "kind": "damage",
          "mult": 1.76,
          "ignoreDefL": 0.28,
          "critBonus": 0.25
        }
      },
      {
        "name": "超音速高空飞行机动",
        "type": "常驻被动",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T4",
        "staCost": 0,
        "cd": 0,
        "desc": "超音速自由飞行与高空立体变向规避，闪避率 +22%",
        "evidence": "《钢铁之躯》与《正义联盟》中超音速贴地飞行与高空突防机动",
        "effect": {
          "kind": "dodge",
          "dodgeBonus": 0.22
        }
      }
    ]
  },
  {
    "id": "xiong_ba",
    "name": "雄霸（天下会巅峰）",
    "work": "风云（港漫）",
    "tier": "T3",
    "isHuman": true,
    "tierEvidence": "港漫《风云》第一部霸主，三元归一前已能以三分归元气摧毁大片山林与城寨街区（8-B 爆街级）",
    "dcNote": "集天霜拳、排云掌、风神腿于一身，三分归元气兼具封印与范围轰爆",
    "setName": "三分归元·天下会霸主",
    "stats": {
      "atk": 9.65,
      "def": 9.55,
      "hp": 130,
      "spd": 3.15,
      "sta": 88,
      "tec": 88,
      "hax": 64,
      "res": 82
    },
    "basicAttackTags": [
      "物理",
      "能量/气"
    ],
    "traits": [
      {
        "name": "三分神指·霸气护体",
        "type": "常驻被动",
        "tags": [
          "能量/气"
        ],
        "attackForm": "无",
        "powerTier": "T3",
        "staCost": 0,
        "cd": 0,
        "desc": "寒霜、云劲、神风三气交融护体，减伤 14%、闪避 +8% 并抗元素气劲",
        "evidence": "天下会一役独战风云师徒合击仍稳占上风",
        "effect": {
          "kind": "shield",
          "dmgReducePct": 0.14,
          "dodgeBonus": 0.08,
          "resistTags": [
            "能量/气"
          ],
          "defBonusL": 0.12
        }
      },
      {
        "name": "三分归元气",
        "type": "主动招式",
        "tags": [
          "能量/气",
          "物理"
        ],
        "attackForm": "范围洗地",
        "powerTier": "T3",
        "staCost": 19,
        "cd": 2,
        "desc": "三绝合一化作毁灭气球吞噬轰爆敌方，造成 1.66 倍穿防伤害",
        "evidence": "港漫经典标志性大招，足以轰平整片庄园建筑群",
        "effect": {
          "kind": "damage",
          "mult": 1.66,
          "ignoreDefL": 0.2,
          "critBonus": 0.14
        }
      }
    ]
  },
  {
    "id": "king_bradley",
    "name": "金·布拉德雷（大总统）",
    "work": "钢之炼金术师",
    "tier": "T3",
    "isHuman": false,
    "tierEvidence": "VSBW 现行定级 8-B 爆街级，人造人拉斯，拥有预知级动态视力“最强之眼”，高速双刀斩断坦克炮弹与建筑",
    "dcNote": "虽无大规模范围洗地技，但靠最强之眼绝对先手与超高频斩击压制同梯",
    "setName": "最强之眼·愤怒大总统",
    "stats": {
      "atk": 9.15,
      "def": 8.65,
      "hp": 118,
      "spd": 4.15,
      "sta": 84,
      "tec": 96,
      "hax": 72,
      "res": 82
    },
    "basicAttackTags": [
      "物理"
    ],
    "traits": [
      {
        "name": "最强之眼（Ultimate Eye）",
        "type": "常驻被动",
        "tags": [
          "因果/概念",
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T4",
        "staCost": 0,
        "cd": 0,
        "desc": "瞬间看穿敌方一切破绽与攻击轨迹，获得预知、15% 闪避与 10% 减伤",
        "evidence": "单刀正面突入战车炮火阵地并凭视觉预判避开所有死角攻击",
        "effect": {
          "kind": "precognition",
          "dodgeBonus": 0.15,
          "dmgReducePct": 0.1,
          "precognition": true,
          "preDodgeRate": 0.23,
          "interruptBlitz": true
        }
      },
      {
        "name": "军刀极速乱舞",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T4",
        "staCost": 17,
        "cd": 2,
        "desc": "贴身以超音速连斩精准切入防线死角，造成 1.60 倍高暴击穿防伤害",
        "evidence": "屡次凭纯剑术瞬间斩碎贤者之石武装与炼金装甲",
        "effect": {
          "kind": "damage",
          "mult": 1.6,
          "ignoreDefL": 0.22,
          "critBonus": 0.18
        }
      }
    ]
  },
  {
    "id": "kindaichi_hajime",
    "name": "金田一一",
    "work": "金田一少年之事件簿",
    "tier": "T0",
    "isHuman": true,
    "tierEvidence": "10-B 普通高中生体质，IQ 180 顶尖推理侦探，擅长识破密室机关与利用现场工具反制",
    "dcNote": "无战斗力加成，依赖高洞察与先手布陷阱取胜",
    "setName": "以爷爷的名义",
    "stats": {
      "atk": 1.56,
      "def": 1.55,
      "hp": 72,
      "spd": 0.85,
      "sta": 64,
      "tec": 38,
      "hax": 56,
      "res": 80
    },
    "basicAttackTags": [
      "物理"
    ],
    "traits": [
      {
        "name": "名侦探直觉·机关识破",
        "type": "常驻被动",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T0",
        "staCost": 0,
        "cd": 0,
        "desc": "迅速看穿敌方动作规律与伪装破绽，获得预知与 5% 减伤",
        "evidence": "屡次在孤岛密室与连环凶案中先一步识破凶手陷阱",
        "effect": {
          "kind": "precognition",
          "dmgReducePct": 0.05,
          "dodgeBonus": 0.03,
          "precognition": true,
          "preDodgeRate": 0.18,
          "interruptBlitz": true
        }
      },
      {
        "name": "真相揭露·现场反制",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T0",
        "staCost": 14,
        "cd": 3,
        "desc": "利用环境机关反制敌方攻势，造成 1.08 倍穿防伤害",
        "evidence": "面对凶手灭口时常借用现场道具完成反杀",
        "effect": {
          "kind": "damage",
          "mult": 1.08,
          "ignoreDefL": 0.04,
          "critBonus": 0.08
        }
      }
    ]
  },
  {
    "id": "komikado_kensuke",
    "name": "古美门研介",
    "work": "胜者即是正义（Legal High）",
    "tier": "T0",
    "isHuman": true,
    "tierEvidence": "10-B 普通成年律师，体能平庸但嘴炮攻势与心理抗压极高，擅长乱敌心智后趁机偷袭",
    "dcNote": "纯嘴炮与狡猾偷袭流，依靠极高精神抗性与奇袭破局",
    "setName": "毒舌不败律师",
    "stats": {
      "atk": 1.59,
      "def": 1.58,
      "hp": 76,
      "spd": 0.86,
      "sta": 68,
      "tec": 34,
      "hax": 54,
      "res": 88
    },
    "basicAttackTags": [
      "物理"
    ],
    "traits": [
      {
        "name": "毒舌嘴炮·心理防线",
        "type": "常驻被动",
        "tags": [
          "精神/灵魂"
        ],
        "attackForm": "无",
        "powerTier": "T0",
        "staCost": 0,
        "cd": 0,
        "desc": "以超高速言语轰炸打乱敌方节奏，减伤 6% 并强抗精神/因果干扰",
        "evidence": "在法庭与日常对抗中几乎免疫任何道德绑架与心理施压",
        "effect": {
          "kind": "shield",
          "dmgReducePct": 0.06,
          "dodgeBonus": 0.03,
          "resistTags": [
            "精神/灵魂"
          ],
          "defBonusL": 0.12
        }
      },
      {
        "name": "狡猾奇袭·不讲武德",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T0",
        "staCost": 14,
        "cd": 3,
        "desc": "趁敌方被激怒分神时突然出手，造成 1.08 倍高暴击伤害",
        "evidence": "遇险时毫不犹豫使用偷袭与逃跑战术保命",
        "effect": {
          "kind": "damage",
          "mult": 1.08,
          "ignoreDefL": 0.02,
          "critBonus": 0.1
        }
      }
    ]
  },
  {
    "id": "zhuge_liang_rotk",
    "name": "诸葛亮（三国演义）",
    "work": "三国演义",
    "tier": "T0",
    "isHuman": true,
    "tierEvidence": "10-B 古代谋士体质，空城计心理威慑与连弩机关器械精通，代表冷兵器智斗天花板",
    "dcNote": "本体文弱，依靠诸葛连弩器械伤害与先手布阵控场",
    "setName": "卧龙奇谋·诸葛连弩",
    "stats": {
      "atk": 1.68,
      "def": 1.66,
      "hp": 82,
      "spd": 0.84,
      "sta": 62,
      "tec": 42,
      "hax": 60,
      "res": 86
    },
    "basicAttackTags": [
      "物理"
    ],
    "traits": [
      {
        "name": "空城计·八阵洞察",
        "type": "常驻被动",
        "tags": [
          "精神/灵魂"
        ],
        "attackForm": "无",
        "powerTier": "T0",
        "staCost": 0,
        "cd": 0,
        "desc": "沉着布防诱敌迟疑，获得预知、5% 减伤与精神抗性",
        "evidence": "西城抚琴退司马十五万大军，心理博弈极强",
        "effect": {
          "kind": "precognition",
          "dmgReducePct": 0.05,
          "dodgeBonus": 0.03,
          "precognition": true,
          "resistTags": [
            "精神/灵魂"
          ],
          "preDodgeRate": 0.18,
          "interruptBlitz": true
        }
      },
      {
        "name": "元戎诸葛连弩",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T0",
        "staCost": 14,
        "cd": 3,
        "desc": "一弩十矢连发精准覆盖，造成 1.08 倍穿防伤害",
        "evidence": "改良损益连弩可一弩十矢俱发，有效杀伤披甲精锐",
        "effect": {
          "kind": "damage",
          "mult": 1.08,
          "ignoreDefL": 0.05,
          "critBonus": 0.08
        }
      }
    ]
  },
  {
    "id": "li_xunhuan",
    "name": "李寻欢（小李飞刀）",
    "work": "多情剑客无情剑（古龙武侠）",
    "tier": "T1",
    "isHuman": true,
    "tierEvidence": "古龙武侠精神图腾（9-C 人类极限），内力与体格并非高武毁城流，但“小李飞刀例无虚发”出手必中要害",
    "dcNote": "肺病缠身但轻功与出手速度极快，一击破防定胜负",
    "setName": "小李飞刀·例无虚发",
    "stats": {
      "atk": 3.72,
      "def": 3.25,
      "hp": 106,
      "spd": 2.45,
      "sta": 76,
      "tec": 90,
      "hax": 58,
      "res": 82
    },
    "basicAttackTags": [
      "物理"
    ],
    "traits": [
      {
        "name": "惊鸿一瞥·江湖敏锐",
        "type": "常驻被动",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T1",
        "staCost": 0,
        "cd": 0,
        "desc": "凭超凡眼力与轻功身法抢占先机，获得预知、8% 闪避与 5% 减伤",
        "evidence": "百晓生兵器谱第三，数次在重伤虚弱状态下避开绝顶刺杀",
        "effect": {
          "kind": "precognition",
          "dodgeBonus": 0.08,
          "dmgReducePct": 0.05,
          "precognition": true,
          "preDodgeRate": 0.18,
          "interruptBlitz": true
        }
      },
      {
        "name": "小李飞刀·例无虚发",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T1",
        "staCost": 17,
        "cd": 2,
        "desc": "三寸七分柳叶飞刀直贯咽喉要害，造成 1.38 倍高暴击穿防伤害",
        "evidence": "无人看清出手轨迹，专破护体硬功与上官金虹子母龙凤环",
        "effect": {
          "kind": "damage",
          "mult": 1.32,
          "ignoreDefL": 0.14,
          "critBonus": 0.16
        }
      }
    ]
  },
  {
    "id": "miyamoto_musashi_vagabond",
    "name": "宫本武藏（浪客行）",
    "work": "浪客行",
    "tier": "T1",
    "isHuman": true,
    "tierEvidence": "写实剑豪巅峰（VSBW 9-C），二天一流双刀剑术配合“无”之境界，在生死一线间斩杀七十名吉冈门徒",
    "dcNote": "纯写实冷兵器剑道极限，擅长格挡卸力与反击必杀斩",
    "setName": "二天一流·天下无双",
    "stats": {
      "atk": 3.68,
      "def": 3.45,
      "hp": 118,
      "spd": 2.3,
      "sta": 86,
      "tec": 92,
      "hax": 38,
      "res": 84
    },
    "basicAttackTags": [
      "物理"
    ],
    "traits": [
      {
        "name": "空明心境·双刀架挡",
        "type": "常驻被动",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T1",
        "staCost": 0,
        "cd": 0,
        "desc": "刀意圆融感知敌方杀气，减伤 8% 并提供 7% 闪避",
        "evidence": "一乘寺下松独战吉冈七十人，重伤中依然保持极高格挡精度",
        "effect": {
          "kind": "shield",
          "dmgReducePct": 0.08,
          "dodgeBonus": 0.07,
          "defBonusL": 0.12
        }
      },
      {
        "name": "二天一流·十字绝斩",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T1",
        "staCost": 16,
        "cd": 2,
        "desc": "长短太刀交错劈砍弱点，造成 1.34 倍高暴击伤害",
        "evidence": "融合柳生与宝藏院枪术理解后的巅峰一斩",
        "effect": {
          "kind": "damage",
          "mult": 1.34,
          "ignoreDefL": 0.12,
          "critBonus": 0.15
        }
      }
    ]
  },
  {
    "id": "soul_phantom_blade_zero",
    "name": "魂（影之刃零）",
    "work": "影之刃零（Phantom Blade Zero）",
    "tier": "T2",
    "isHuman": true,
    "tierEvidence": "2026年10月发售功夫朋克新作主角，身负66日寿限与“组织”绝技，30种主武配25种影武高速连斩，清剿杀气人偶与武林魔头（9-B 爆墙级）",
    "dcNote": "极快冷兵器切换、精准弹反与影武突袭破防",
    "setName": "功夫朋克·六十六日孤魂",
    "stats": {
      "atk": 5,
      "def": 4.75,
      "hp": 124,
      "spd": 2.95,
      "sta": 88,
      "tec": 92,
      "hax": 46,
      "res": 82
    },
    "basicAttackTags": [
      "物理"
    ],
    "traits": [
      {
        "name": "杀意弹反·鬼步闪身",
        "type": "常驻被动",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T2",
        "staCost": 0,
        "cd": 0,
        "desc": "高速贴身格挡重击并鬼步绕背，获得 11% 闪避与 9% 减伤",
        "evidence": "实机面对大型机关人偶与魔渊强攻时可连续完美格挡卸力",
        "effect": {
          "kind": "dodge",
          "dodgeBonus": 0.11,
          "dmgReducePct": 0.09
        }
      },
      {
        "name": "影武切换·绝杀处决",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T2",
        "staCost": 17,
        "cd": 2,
        "desc": "双刃主武衔接影武重锤/链刃破防处决，造成 1.46 倍穿防伤害",
        "evidence": "官网与实机展示的招牌多武器无缝连招与处决机制",
        "effect": {
          "kind": "damage",
          "mult": 1.46,
          "ignoreDefL": 0.16,
          "critBonus": 0.15
        }
      }
    ]
  },
  {
    "id": "xiao_feng",
    "name": "萧峰（乔峰）",
    "work": "天龙八部（金庸武侠）",
    "tier": "T2",
    "isHuman": true,
    "tierEvidence": "NGA/汪吧2026共识确认的金庸常规实战顶点（9-B 爆墙级），降龙十八掌震裂厚墙石壁、聚贤庄以一敌百越战越勇",
    "dcNote": "超强实战临场反应与厚重内力掌劲硬撼",
    "setName": "北乔峰·降龙十八掌",
    "stats": {
      "atk": 6.1,
      "def": 5.85,
      "hp": 132,
      "spd": 2.8,
      "sta": 90,
      "tec": 88,
      "hax": 38,
      "res": 84
    },
    "basicAttackTags": [
      "物理",
      "能量/气"
    ],
    "traits": [
      {
        "name": "越战越勇·擒龙控场",
        "type": "常驻被动",
        "tags": [
          "物理",
          "能量/气"
        ],
        "attackForm": "无",
        "powerTier": "T2",
        "staCost": 0,
        "cd": 0,
        "desc": "遇强则强的战神气势配合隔空控兵擒龙功，减伤 11%、闪避 +7%",
        "evidence": "少室山独战慕容复、游坦之、丁春秋三大高手毫不落下风",
        "effect": {
          "kind": "shield",
          "dmgReducePct": 0.11,
          "dodgeBonus": 0.07,
          "resistTags": [
            "能量/气"
          ],
          "defBonusL": 0.12
        }
      },
      {
        "name": "降龙十八掌·亢龙有悔",
        "type": "主动招式",
        "tags": [
          "能量/气",
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T2",
        "staCost": 18,
        "cd": 2,
        "desc": "集浑厚掌力蓄而后发，轰出 1.48 倍刚猛穿防重击",
        "evidence": "一掌震死阿朱与震碎坚石，金庸体系公认实战威力第一流",
        "effect": {
          "kind": "damage",
          "mult": 1.62,
          "ignoreDefL": 0.14,
          "critBonus": 0.14
        }
      }
    ]
  },
  {
    "id": "dongfang_bubai",
    "name": "东方不败",
    "work": "笑傲江湖（金庸武侠）",
    "tier": "T2",
    "isHuman": true,
    "tierEvidence": "金庸体系极速武学代表（9-B 爆墙级），黑木崖以一根绣花针同时压制令狐冲、任我行、向问天三大高手",
    "dcNote": "压倒性出招与身法速度，高频绣花针刺穿敌方防御死角",
    "setName": "日出东方·葵花宝典",
    "stats": {
      "atk": 5.9,
      "def": 5.2,
      "hp": 112,
      "spd": 3.3,
      "sta": 84,
      "tec": 92,
      "hax": 44,
      "res": 80
    },
    "basicAttackTags": [
      "物理"
    ],
    "traits": [
      {
        "name": "葵花鬼魅极速身法",
        "type": "常驻被动",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T2",
        "staCost": 0,
        "cd": 0,
        "desc": "快到留下残影的高速移动，获得 14% 闪避与 6% 减伤",
        "evidence": "独战令狐冲独孤九剑仍因速度太快而反手压制对方",
        "effect": {
          "kind": "dodge",
          "dodgeBonus": 0.14,
          "dmgReducePct": 0.06
        }
      },
      {
        "name": "绣花针·连环穿刺",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T2",
        "staCost": 16,
        "cd": 2,
        "desc": "内力灌注绣花针疾刺要害，造成 1.44 倍高暴击穿防伤害",
        "evidence": "绣花针击飞长剑并瞬间重创任我行与上官云",
        "effect": {
          "kind": "damage",
          "mult": 1.58,
          "ignoreDefL": 0.16,
          "critBonus": 0.16
        }
      }
    ]
  },
  {
    "id": "shi_potian",
    "name": "石破天（太玄经）",
    "work": "侠客行（金庸武侠）",
    "tier": "T3",
    "isHuman": true,
    "tierEvidence": "NGA/汪吧公认跨入金庸“中武门槛”的代表（9-A ~ 8-C 爆屋/爆楼），太玄经大成时掌劲轰塌侠客岛巨型石壁山洞，兼备极强自动护体神功",
    "dcNote": "浑厚无匹的太玄内力与罗汉伏魔神功自动反震护体",
    "setName": "侠客岛·太玄神功",
    "stats": {
      "atk": 9.15,
      "def": 9.05,
      "hp": 138,
      "spd": 3.65,
      "sta": 94,
      "tec": 84,
      "hax": 48,
      "res": 88
    },
    "basicAttackTags": [
      "物理",
      "能量/气"
    ],
    "traits": [
      {
        "name": "罗汉伏魔·无心护体",
        "type": "常驻被动",
        "tags": [
          "能量/气",
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T3",
        "staCost": 0,
        "cd": 0,
        "desc": "冰火两极内力圆融护体且无招胜有招，减伤 15% 并抗元素/精神侵蚀",
        "evidence": "少林与侠客岛双绝神功叠加，硬抗龙木二岛主合击毫发无损",
        "effect": {
          "kind": "shield",
          "dmgReducePct": 0.15,
          "dodgeBonus": 0.06,
          "resistTags": [
            "能量/气",
            "精神/灵魂"
          ],
          "defBonusL": 0.12
        }
      },
      {
        "name": "太玄经·十步杀一人",
        "type": "主动招式",
        "tags": [
          "能量/气",
          "物理"
        ],
        "attackForm": "范围洗地",
        "powerTier": "T3",
        "staCost": 18,
        "cd": 2,
        "desc": "太玄神功劲力倾泻而出，造成 1.56 倍穿防震荡伤害",
        "evidence": "石壁崩塌成碎石，被 NGA 普遍列为金庸武侠天花板级破坏力",
        "effect": {
          "kind": "damage",
          "mult": 1.65,
          "ignoreDefL": 0.18,
          "critBonus": 0.14
        }
      }
    ]
  },
  {
    "id": "saodi_seng",
    "name": "扫地僧",
    "work": "天龙八部（金庸武侠）",
    "tier": "T2",
    "isHuman": true,
    "tierEvidence": "金庸公认顶尖境界代表（9-A 爆屋级门槛），三尺气墙硬接萧峰降龙十八掌与慕容复斗转星移，举手投足秒杀一流高手",
    "dcNote": "以三尺气墙绝对护体和深不可测的少林绝学见长",
    "setName": "藏经阁·三尺气墙",
    "stats": {
      "atk": 6.25,
      "def": 6.4,
      "hp": 134,
      "spd": 2.75,
      "sta": 90,
      "tec": 92,
      "hax": 56,
      "res": 90
    },
    "basicAttackTags": [
      "能量/气",
      "物理"
    ],
    "traits": [
      {
        "name": "三尺先天无形气墙",
        "type": "常驻被动",
        "tags": [
          "能量/气"
        ],
        "attackForm": "无",
        "powerTier": "T3",
        "staCost": 0,
        "cd": 0,
        "desc": "身前三尺自动凝结极高密度护体罡气，减伤 16%、闪避 +6% 并抗气劲冲击",
        "evidence": "萧远山、慕容博在其面前毫无还手之力，气墙弹开顶尖外功偷袭",
        "effect": {
          "kind": "shield",
          "dmgReducePct": 0.16,
          "dodgeBonus": 0.06,
          "resistTags": [
            "能量/气",
            "精神/灵魂"
          ],
          "defBonusL": 0.12
        }
      },
      {
        "name": "少林无相·佛法降魔掌",
        "type": "主动招式",
        "tags": [
          "能量/气",
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T3",
        "staCost": 18,
        "cd": 2,
        "desc": "举重若轻一掌破防震碎经脉，造成 1.54 倍穿防伤害",
        "evidence": "一掌便令萧远山、慕容博假死化解多年戾气",
        "effect": {
          "kind": "damage",
          "mult": 1.54,
          "ignoreDefL": 0.2,
          "critBonus": 0.12
        }
      }
    ]
  },
  {
    "id": "guan_qi",
    "name": "关七（迷天七圣主）",
    "work": "说英雄谁是英雄（温瑞安武侠）",
    "tier": "T3",
    "isHuman": true,
    "tierEvidence": "高武武侠代表（8-C 爆楼级），习得“破体无形剑气”与“先天无相神功”，一人硬撼京城诸大宗师并斩塌建筑群",
    "dcNote": "兼具瞬间摹仿对手武学的天赋与大范围无形剑气齐射",
    "setName": "破体无形·先天剑气",
    "stats": {
      "atk": 9.05,
      "def": 8.85,
      "hp": 136,
      "spd": 3.5,
      "sta": 88,
      "tec": 90,
      "hax": 64,
      "res": 82
    },
    "basicAttackTags": [
      "能量/气",
      "物理"
    ],
    "traits": [
      {
        "name": "先天无相·临敌摹仿",
        "type": "常驻被动",
        "tags": [
          "能量/气"
        ],
        "attackForm": "无",
        "powerTier": "T3",
        "staCost": 0,
        "cd": 0,
        "desc": "一眼看穿并摹仿敌方招式护体，减伤 11%、闪避 +9%",
        "evidence": "交手间即可学会对手家传绝学并反手施展",
        "effect": {
          "kind": "shield",
          "dmgReducePct": 0.11,
          "dodgeBonus": 0.09,
          "resistTags": [
            "能量/气"
          ],
          "defBonusL": 0.12
        }
      },
      {
        "name": "破体无形剑气",
        "type": "主动招式",
        "tags": [
          "能量/气"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T3",
        "staCost": 18,
        "cd": 2,
        "desc": "全身毛孔迸发无形剑气穿甲齐射，造成 1.58 倍高穿防伤害",
        "evidence": "温瑞安武侠最霸道剑气绝学之一，无视寻常兵甲直透脏腑",
        "effect": {
          "kind": "damage",
          "mult": 1.58,
          "ignoreDefL": 0.22,
          "critBonus": 0.14
        }
      }
    ]
  },
  {
    "id": "altair_recreators_wangba_t0",
    "name": "阿尔泰尔·军姬（常规压级·汪吧T0）",
    "work": "Re:CREATORS",
    "tier": "T4",
    "isHuman": false,
    "tierEvidence": "汪吧T0收官彩蛋：常规东京街头交战与军刀齐射破坏力压在 T4 爆街级（早期 VSBW 8-C/8-A~7-C），但《森罗万象》完全体在 VSBW 高达 Low 1-C ~ 1-A 叙事级",
    "dcNote": "常规以千军万马军刀齐射配合森罗万象因果反转规则压制敌方",
    "setName": "森罗万象·压级彩蛋",
    "stats": {
      "atk": 11.24,
      "def": 11.1,
      "hp": 145,
      "spd": 4.35,
      "sta": 98,
      "tec": 95,
      "hax": 99,
      "res": 96
    },
    "basicAttackTags": [
      "物理",
      "能量/气",
      "因果/概念"
    ],
    "traits": [
      {
        "name": "森罗万象·第十四乐章（因果反转）",
        "type": "常驻被动",
        "tags": [
          "因果/概念"
        ],
        "attackForm": "无",
        "powerTier": "T10",
        "staCost": 8,
        "cd": 1,
        "desc": "反转一切非宇宙级敌方的进攻因果，将其动作强制归零并反击",
        "evidence": "森罗万象第十四乐章可将目标施加的因果与攻击逆转",
        "effect": {
          "kind": "zero_return",
          "counterMult": 1.65
        }
      },
      {
        "name": "森罗万象·第九乐章（存在抹消）",
        "type": "常驻被动",
        "tags": [
          "因果/概念"
        ],
        "attackForm": "无",
        "powerTier": "T10",
        "staCost": 0,
        "cd": 0,
        "desc": "抹消非宇宙级目标的超自然攻势、护盾与领域（能量/异能/时空/精神）",
        "evidence": "森罗万象第九乐章具备剥夺与抹消设定能力的叙事级权能",
        "effect": {
          "kind": "nullify",
          "nullifyTags": [
            "能量/气",
            "异能/术式",
            "时空",
            "精神/灵魂"
          ]
        }
      },
      {
        "name": "森罗万象·第二十三乐章（命运改写）",
        "type": "常驻被动",
        "tags": [
          "因果/概念"
        ],
        "attackForm": "无",
        "powerTier": "T10",
        "staCost": 0,
        "cd": 0,
        "desc": "改写自身受击命运，无视速度差触发 75% 预判闪避并打断连击",
        "evidence": "以叙事级设定权限规避所有不利的剧情走向",
        "effect": {
          "kind": "precognition",
          "preDodgeRate": 0.75,
          "interruptBlitz": true
        }
      },
      {
        "name": "森罗万象·世界重构",
        "type": "常驻被动",
        "tags": [
          "因果/概念"
        ],
        "attackForm": "无",
        "powerTier": "T10",
        "staCost": 0,
        "cd": 0,
        "desc": "叙事层不死性，濒死时重构自身存在，最多 2 次满血复活",
        "evidence": "只要被造物设定与森罗万象存在，即可跨越毁灭重新现界",
        "effect": {
          "kind": "revive",
          "uses": 2,
          "healRatio": 1,
          "grantEvade": true
        }
      },
      {
        "name": "森罗万象·万剑齐射抹除",
        "type": "主动招式",
        "tags": [
          "因果/概念",
          "物理"
        ],
        "attackForm": "范围洗地",
        "powerTier": "T10",
        "staCost": 14,
        "cd": 2,
        "desc": "召唤军刀洪流覆盖战场并附带存在削弱，造成 2.4 倍高穿防伤害",
        "evidence": "大鸟笼战役中凭军刀洪流与森罗万象乐章全面压制众被造物",
        "effect": {
          "kind": "damage",
          "mult": 2.4,
          "ignoreDefL": 1.6,
          "critBonus": 0.3
        }
      }
    ]
  },
  {
    "id": "ichigo_arrancar_wangba",
    "name": "黑崎一护（破面篇卍解·汪吧版）",
    "work": "死神（Bleach）",
    "tier": "T4",
    "isHuman": false,
    "tierEvidence": "按汪吧“三街”严判口径（剥离灵压叠盒，仅认街区级拆楼斩击表现），破面篇卍解天锁斩月落位 T4 爆街级",
    "dcNote": "天锁斩月超高速连斩配合黑色月牙天冲中距离爆街冲击",
    "setName": "天锁斩月（汪吧版）",
    "stats": {
      "atk": 11.26,
      "def": 11.1,
      "hp": 146,
      "spd": 4.48,
      "sta": 86,
      "tec": 86,
      "hax": 54,
      "res": 80
    },
    "basicAttackTags": [
      "物理",
      "能量/气"
    ],
    "traits": [
      {
        "name": "天锁斩月·超速虚化步法",
        "type": "常驻被动",
        "tags": [
          "能量/气",
          "精神/灵魂"
        ],
        "attackForm": "无",
        "powerTier": "T4",
        "staCost": 0,
        "cd": 0,
        "desc": "压缩灵压换取极致斩击速度，获得 14% 闪避与 11% 减伤",
        "evidence": "破面篇以超高速卍解剑压与葛力姆乔展开高速近战",
        "effect": {
          "kind": "dodge",
          "dodgeBonus": 0.14,
          "dmgReducePct": 0.11,
          "resistTags": [
            "精神/灵魂"
          ]
        }
      },
      {
        "name": "黑色月牙天冲",
        "type": "主动招式",
        "tags": [
          "能量/气",
          "物理"
        ],
        "attackForm": "范围洗地",
        "powerTier": "T4",
        "staCost": 18,
        "cd": 2,
        "desc": "高密度黑红灵压月牙斩出，造成 1.64 倍穿防爆发伤害",
        "evidence": "破面篇标志性高威慑爆发斩击，在虚夜宫激战中撕裂建筑",
        "effect": {
          "kind": "damage",
          "mult": 1.64,
          "ignoreDefL": 0.2,
          "critBonus": 0.15
        }
      }
    ]
  },
  {
    "id": "luffy_enies_lobby_wangba",
    "name": "蒙奇·D·路飞（司法岛二档·汪吧版）",
    "work": "航海王（One Piece）",
    "tier": "T4",
    "isHuman": false,
    "tierEvidence": "按汪吧 2025–2026 严判口径，水之都/司法岛二档三档路飞连拆司法塔与军舰属于 T4 爆街级（8-B）",
    "dcNote": "二档极速Jet连打结合三档巨人手臂爆破建筑群",
    "setName": "二档Jet·司法岛（汪吧版）",
    "stats": {
      "atk": 10.84,
      "def": 10.78,
      "hp": 148,
      "spd": 4.2,
      "sta": 88,
      "tec": 84,
      "hax": 46,
      "res": 82
    },
    "basicAttackTags": [
      "物理"
    ],
    "traits": [
      {
        "name": "橡胶体质·二档加速",
        "type": "常驻被动",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T4",
        "staCost": 0,
        "cd": 0,
        "desc": "橡胶抗钝击体格搭配二档蒸汽高速，减伤 14%、闪避 +10%",
        "evidence": "司法岛硬吃路奇六王铳与指枪仍站起反击",
        "effect": {
          "kind": "shield",
          "dmgReducePct": 0.14,
          "dodgeBonus": 0.1,
          "resistTags": [
            "物理"
          ],
          "defBonusL": 0.12
        }
      },
      {
        "name": "橡胶Jet机关枪",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T4",
        "staCost": 18,
        "cd": 2,
        "desc": "二档极致攻速暴雨般轰击防线，造成 1.62 倍高暴击穿防伤害",
        "evidence": "司法岛一役正面击穿铁块并轰垮司法塔塔楼",
        "effect": {
          "kind": "damage",
          "mult": 1.62,
          "ignoreDefL": 0.2,
          "critBonus": 0.16
        }
      }
    ]
  },
  {
    "id": "hongo_takeshi_ichigo",
    "name": "本乡猛（改造人间体·1号）",
    "work": "假面骑士（昭和初代）",
    "tier": "T1",
    "isHuman": true,
    "tierEvidence": "未变身状态下的昭和改造人躯体与 IQ600 战斗素养，常规表现处于街头至强人类上限（9-C）",
    "dcNote": "徒手柔道投技与改造人瞬发重拳，无大范围破坏",
    "setName": "风与自由的改造人",
    "basicAttackTags": [
      "物理"
    ],
    "stats": {
      "atk": 3.95,
      "def": 3.88,
      "hp": 136,
      "spd": 2.4,
      "sta": 84,
      "tec": 82,
      "hax": 18,
      "res": 58
    },
    "traits": [
      {
        "name": "IQ600 战术预判",
        "type": "常驻被动",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T1",
        "staCost": 0,
        "cd": 0,
        "desc": "凭借天才头脑与搏击经验提前读破攻击轨迹，触发 28% 预判闪避",
        "evidence": "设定 IQ600 且在未变身时多次凭借身手周旋修卡怪人",
        "effect": {
          "kind": "precognition",
          "preDodgeRate": 0.32,
          "interruptBlitz": false
        }
      },
      {
        "name": "风车格斗·过肩摔",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T1",
        "staCost": 12,
        "cd": 2,
        "desc": "以改造人爆发力施展近身重摔，造成 1.45 倍物理伤害",
        "evidence": "昭和初代标志性刚猛近身柔道技",
        "effect": {
          "kind": "damage",
          "mult": 1.45,
          "critBonus": 0.12
        }
      }
    ]
  },
  {
    "id": "kamen_rider_faiz",
    "name": "假面骑士 Faiz（基础形态）",
    "work": "假面骑士555",
    "tier": "T2",
    "isHuman": true,
    "tierEvidence": "光子血液流淌的常规骑士装甲，战斗破坏力与抗击打稳居爆墙级（9-B）",
    "dcNote": "深红电钻单体贯穿与光子剑近战斩击",
    "setName": "Smart Brain 机动战甲",
    "basicAttackTags": [
      "物理",
      "能量/气"
    ],
    "stats": {
      "atk": 6.65,
      "def": 6.4,
      "hp": 130,
      "spd": 2.9,
      "sta": 82,
      "tec": 76,
      "hax": 30,
      "res": 62
    },
    "traits": [
      {
        "name": "光子血液装甲",
        "type": "常驻被动",
        "tags": [
          "能量/气"
        ],
        "attackForm": "无",
        "powerTier": "T2",
        "staCost": 0,
        "cd": 0,
        "desc": "光子流循环防护，等效防御 +0.25 对数且减伤 12%",
        "evidence": "光子血液提供基础装甲强化与能量抗性",
        "effect": {
          "kind": "shield",
          "defBonusL": 0.25,
          "dmgReducePct": 0.14
        }
      },
      {
        "name": "深红电钻（Crimson Smash）",
        "type": "主动招式",
        "tags": [
          "能量/气",
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T2",
        "staCost": 18,
        "cd": 2,
        "desc": "锁定目标后发射光子锥贯穿踢击，造成 1.55 倍伤害并无视 0.22 对数防御",
        "evidence": "Exceed Charge 必杀飞踢，可从内而外贯穿奥菲以诺躯体",
        "effect": {
          "kind": "damage",
          "mult": 1.55,
          "ignoreDefL": 0.22,
          "critBonus": 0.15
        }
      }
    ]
  },
  {
    "id": "kamen_rider_kuuga_mighty",
    "name": "假面骑士空我（全能形态）",
    "work": "假面骑士空我",
    "tier": "T3",
    "isHuman": true,
    "tierEvidence": "未进入究极形态的常规全能/升华全能表现，核爆踢单发破坏力稳定处于爆楼级（9-A ~ 8-C）",
    "dcNote": "全能踢与封印能量注入，可炸毁整栋建筑",
    "setName": "古朗基克星·全能之力",
    "basicAttackTags": [
      "物理",
      "能量/气"
    ],
    "stats": {
      "atk": 9.05,
      "def": 8.95,
      "hp": 144,
      "spd": 3.45,
      "sta": 88,
      "tec": 80,
      "hax": 40,
      "res": 70
    },
    "traits": [
      {
        "name": "亚玛达姆再生护佑",
        "type": "常驻被动",
        "tags": [
          "异能/术式"
        ],
        "attackForm": "无",
        "powerTier": "T3",
        "staCost": 0,
        "cd": 0,
        "desc": "灵石亚玛达姆持续修复伤势，每回合回复 5% 生命并减伤 10%",
        "evidence": "灵石赋予变身者极高的伤势自愈与抗击打能力",
        "effect": {
          "kind": "regen",
          "healPct": 0.07,
          "dmgReducePct": 0.15
        }
      },
      {
        "name": "全能踢（Mighty Kick）",
        "type": "主动招式",
        "tags": [
          "物理",
          "能量/气"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T3",
        "staCost": 18,
        "cd": 2,
        "desc": "右足缠绕封印赤炎施展飞踢引爆，造成 1.6 倍伤害并无视 0.25 对数防御",
        "evidence": "命中古朗基后注入封印能量引发爆楼级高能爆炸",
        "effect": {
          "kind": "damage",
          "mult": 1.62,
          "ignoreDefL": 0.25,
          "critBonus": 0.15
        }
      }
    ]
  },
  {
    "id": "garo_kouga",
    "name": "黄金骑士·牙狼（冴岛钢牙）",
    "work": "牙狼〈GARO〉",
    "tier": "T3",
    "isHuman": true,
    "tierEvidence": "身着魔戒金属铠甲的顶级魔戒骑士，斩击与烈火魔导焰破坏力处于爆楼级（9-A ~ 8-C）",
    "dcNote": "牙狼剑重斩与烈火炎装高爆发斩击",
    "setName": "魔戒最高称号·黄金骑士",
    "basicAttackTags": [
      "物理",
      "能量/气"
    ],
    "stats": {
      "atk": 9.45,
      "def": 9.15,
      "hp": 140,
      "spd": 3.85,
      "sta": 82,
      "tec": 84,
      "hax": 45,
      "res": 72
    },
    "traits": [
      {
        "name": "魔戒金属铠甲",
        "type": "常驻被动",
        "tags": [
          "物理",
          "异能/术式"
        ],
        "attackForm": "无",
        "powerTier": "T3",
        "staCost": 0,
        "cd": 0,
        "desc": "魂钢锻造的黄金铠甲提供 14% 减伤并抵抗精神/灵魂侵蚀",
        "evidence": "能硬抗大型霍拉撞击并隔绝阴我魔气",
        "effect": {
          "kind": "shield",
          "defBonusL": 0.25,
          "dmgReducePct": 0.16,
          "resistTags": [
            "精神/灵魂"
          ]
        }
      },
      {
        "name": "烈火炎装·牙狼斩",
        "type": "主动招式",
        "tags": [
          "物理",
          "能量/气"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T3",
        "staCost": 16,
        "cd": 2,
        "desc": "魔导火缠绕牙狼剑发动高速烈焰斩击，造成 1.55 倍伤害与 18% 额外暴击",
        "evidence": "99.9秒铠甲极限时间内的招牌高烈度斩杀技",
        "effect": {
          "kind": "damage",
          "mult": 1.62,
          "ignoreDefL": 0.25,
          "critBonus": 0.18
        }
      }
    ]
  },
  {
    "id": "kamen_rider_w_cjx",
    "name": "假面骑士 W（疾风王牌极端）",
    "work": "假面骑士W",
    "tier": "T3",
    "isHuman": true,
    "tierEvidence": "VSBW 定级 8-B（爆街级），依靠地球图书馆即时检索实现情报压制，棱镜剑盾集束四记忆体必杀",
    "dcNote": "棱镜记忆体四重极限驱动与地球图书馆信息检索闪避",
    "setName": "两人一体的地球记忆体",
    "basicAttackTags": [
      "物理",
      "能量/气"
    ],
    "stats": {
      "atk": 9.55,
      "def": 9.45,
      "hp": 135,
      "spd": 3.65,
      "sta": 86,
      "tec": 88,
      "hax": 62,
      "res": 76
    },
    "traits": [
      {
        "name": "地球图书馆·极端检索",
        "type": "常驻被动",
        "tags": [
          "精神/灵魂",
          "异能/术式"
        ],
        "attackForm": "无",
        "powerTier": "T3",
        "staCost": 0,
        "cd": 0,
        "desc": "实时检索敌方数据与弱点，触发 32% 预判闪避且每回合技巧 +4",
        "evidence": "菲利普与翔太郎融合后无需离线即可随时调取地球记忆库解析对手",
        "effect": {
          "kind": "precognition",
          "preDodgeRate": 0.32,
          "interruptBlitz": false
        }
      },
      {
        "name": "棱镜破坏斩（Bicker Charge Break）",
        "type": "主动招式",
        "tags": [
          "能量/气",
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T3",
        "staCost": 20,
        "cd": 3,
        "desc": "注入四重盖亚记忆体极限能量斩出光刃，造成 1.65 倍伤害并无视 0.25 防御",
        "evidence": "集结 Cyclone/Heat/Luna/Joker 四重能量一击斩灭高阶掺杂体",
        "effect": {
          "kind": "damage",
          "mult": 1.65,
          "ignoreDefL": 0.25,
          "critBonus": 0.15
        }
      }
    ]
  },
  {
    "id": "james_bond_007",
    "name": "詹姆斯·邦德（007）",
    "work": "007系列",
    "tier": "T1",
    "isHuman": true,
    "tierEvidence": "MI6 顶级特工，巅峰人类体能、枪械精准度与近身格斗（9-C）",
    "dcNote": "沃尔特 PPK 精准射击与军情六处特工战术装备",
    "setName": "军情六处王牌特工",
    "basicAttackTags": [
      "物理"
    ],
    "stats": {
      "atk": 3.48,
      "def": 3.3,
      "hp": 112,
      "spd": 2.15,
      "sta": 82,
      "tec": 82,
      "hax": 20,
      "res": 58
    },
    "traits": [
      {
        "name": "特工临机应变",
        "type": "常驻被动",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T1",
        "staCost": 0,
        "cd": 0,
        "desc": "丰富特工实战经验带来 30% 预判闪避",
        "evidence": "在枪林弹雨与绝境刺杀中屡次精准脱险",
        "effect": {
          "kind": "precognition",
          "preDodgeRate": 0.3,
          "interruptBlitz": false
        }
      },
      {
        "name": "双零级精准点射",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T1",
        "staCost": 14,
        "cd": 2,
        "desc": "要害速射造成 1.48 倍伤害并附带 20% 额外暴击",
        "evidence": "以极高命中率精准击穿敌方防护要害",
        "effect": {
          "kind": "damage",
          "mult": 1.48,
          "ignoreDefL": 0.15,
          "critBonus": 0.2
        }
      }
    ]
  },
  {
    "id": "eren_yeager_odm",
    "name": "艾伦·耶格尔（立体机动常态）",
    "work": "进击的巨人",
    "tier": "T1",
    "isHuman": true,
    "tierEvidence": "未巨人化状态下的调查兵团精锐，依赖立体机动装置实现高速突袭与双刀斩击（9-C）",
    "dcNote": "超硬质刀片高速劈斩与立体机动三维绕后",
    "setName": "调查兵团立体机动",
    "basicAttackTags": [
      "物理"
    ],
    "stats": {
      "atk": 3.65,
      "def": 3.3,
      "hp": 116,
      "spd": 2.45,
      "sta": 84,
      "tec": 78,
      "hax": 15,
      "res": 55
    },
    "traits": [
      {
        "name": "立体机动高速规避",
        "type": "常驻被动",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T1",
        "staCost": 0,
        "cd": 0,
        "desc": "依托瓦斯喷射与钢索机动获得 26% 额外闪避",
        "evidence": "在建筑群与巨人围攻间灵活穿梭",
        "effect": {
          "kind": "dodge",
          "dodgeBonus": 0.26
        }
      },
      {
        "name": "超硬质双刀斩击",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T1",
        "staCost": 14,
        "cd": 2,
        "desc": "高速回旋斩击造成 1.52 倍物理伤害",
        "evidence": "以极高初速度劈开巨人后颈硬质肉体",
        "effect": {
          "kind": "damage",
          "mult": 1.52,
          "ignoreDefL": 0.12,
          "critBonus": 0.15
        }
      }
    ]
  },
  {
    "id": "black_widow_mcu",
    "name": "黑寡妇（娜塔莎·MCU）",
    "work": "漫威电影宇宙",
    "tier": "T1",
    "isHuman": true,
    "tierEvidence": "红房出身的顶尖特工与体术大师，常规表现稳居街头级上限（9-C）",
    "dcNote": "剪刀腿锁技与寡妇蛰高压电击",
    "setName": "红房首席特工",
    "basicAttackTags": [
      "物理",
      "能量/气"
    ],
    "stats": {
      "atk": 3.62,
      "def": 3.42,
      "hp": 114,
      "spd": 2.4,
      "sta": 84,
      "tec": 90,
      "hax": 22,
      "res": 60
    },
    "traits": [
      {
        "name": "红房体术直觉",
        "type": "常驻被动",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T1",
        "staCost": 0,
        "cd": 0,
        "desc": "近身搏斗经验丰富，触发 30% 预判闪避",
        "evidence": "多次徒手周旋并放倒体型远超常人的雇佣兵",
        "effect": {
          "kind": "precognition",
          "preDodgeRate": 0.3,
          "interruptBlitz": false
        }
      },
      {
        "name": "寡妇蛰·高压电击",
        "type": "主动招式",
        "tags": [
          "能量/气",
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T1",
        "staCost": 14,
        "cd": 2,
        "desc": "近距离释放高频电击并衔接摔技，造成 1.5 倍伤害",
        "evidence": "可瞬间麻痹重装护甲士兵与机械义肢",
        "effect": {
          "kind": "damage",
          "mult": 1.5,
          "ignoreDefL": 0.15,
          "critBonus": 0.18
        }
      }
    ]
  },
  {
    "id": "goro_majima",
    "name": "真岛吾朗",
    "work": "如龙",
    "tier": "T1",
    "isHuman": true,
    "tierEvidence": "“岛野的狂犬”，极速疯狗短刀流与无视疼痛的狂暴体能处于街头级顶端（9-C）",
    "dcNote": "鬼炎短刀高速连斩与狂犬突袭",
    "setName": "岛野的狂犬",
    "basicAttackTags": [
      "物理"
    ],
    "stats": {
      "atk": 3.95,
      "def": 3.7,
      "hp": 128,
      "spd": 2.6,
      "sta": 86,
      "tec": 88,
      "hax": 18,
      "res": 62
    },
    "traits": [
      {
        "name": "狂犬舞步",
        "type": "常驻被动",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T1",
        "staCost": 0,
        "cd": 0,
        "desc": "诡谲莫测的疯狗身法，获得 24% 额外闪避",
        "evidence": "极高机动的舞者流与狂犬步法令对手难以捕捉",
        "effect": {
          "kind": "dodge",
          "dodgeBonus": 0.24
        }
      },
      {
        "name": "鬼炎短刀·狂犬乱舞",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T1",
        "staCost": 15,
        "cd": 2,
        "desc": "疯狂突进连刺，造成 1.55 倍伤害与 20% 额外暴击",
        "evidence": "在东城会内战中正面硬撼桐生一马的招牌杀招",
        "effect": {
          "kind": "damage",
          "mult": 1.55,
          "ignoreDefL": 0.12,
          "critBonus": 0.2
        }
      }
    ]
  },
  {
    "id": "geralt_of_rivia",
    "name": "利维亚的杰洛特",
    "work": "巫师3：狂猎",
    "tier": "T2",
    "isHuman": true,
    "tierEvidence": "青草试炼突变猎魔人，超常反射神经与剑术搭配昆恩/伊格尼法印稳居爆墙级（9-B）",
    "dcNote": "双剑连斩配合法印护盾与火焰冲击",
    "setName": "白狼·狼学派大师",
    "basicAttackTags": [
      "物理",
      "异能/术式"
    ],
    "stats": {
      "atk": 4.95,
      "def": 4.85,
      "hp": 122,
      "spd": 2.7,
      "sta": 86,
      "tec": 84,
      "hax": 45,
      "res": 68
    },
    "traits": [
      {
        "name": "昆恩之印（Quen）",
        "type": "常驻被动",
        "tags": [
          "异能/术式"
        ],
        "attackForm": "无",
        "powerTier": "T2",
        "staCost": 0,
        "cd": 0,
        "desc": "周身环绕法印护盾，等效防御 +0.25 对数且减伤 16%",
        "evidence": "可硬抗大型怪物重击而不伤本体",
        "effect": {
          "kind": "shield",
          "defBonusL": 0.18,
          "dmgReducePct": 0.1
        }
      },
      {
        "name": "伊格尼·回旋剑舞",
        "type": "主动招式",
        "tags": [
          "物理",
          "异能/术式"
        ],
        "attackForm": "范围洗地",
        "powerTier": "T2",
        "staCost": 16,
        "cd": 2,
        "desc": "喷吐伊格尼烈焰接银剑连斩，造成 1.55 倍穿防伤害",
        "evidence": "猎魔人招牌人剑合一与法印协同杀招",
        "effect": {
          "kind": "damage",
          "mult": 1.55,
          "ignoreDefL": 0.2,
          "critBonus": 0.15
        }
      }
    ]
  },
  {
    "id": "david_martinez",
    "name": "大卫·马丁内斯（边缘行者）",
    "work": "赛博朋克：边缘行者",
    "tier": "T2",
    "isHuman": true,
    "tierEvidence": "搭载军用级斯安威斯坦的高速改造人，常规枪械与义体突袭处于爆墙高速档（9-B）",
    "dcNote": "斯安威斯坦时间加速超高速连击与手炮轰击",
    "setName": "军用级斯安威斯坦",
    "basicAttackTags": [
      "物理"
    ],
    "stats": {
      "atk": 6.25,
      "def": 5.75,
      "hp": 120,
      "spd": 3.35,
      "sta": 78,
      "tec": 74,
      "hax": 48,
      "res": 56
    },
    "traits": [
      {
        "name": "斯安威斯坦神经超频",
        "type": "常驻被动",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T2",
        "staCost": 0,
        "cd": 0,
        "desc": "极大压缩主观时间反应速度，触发 28% 额外闪避",
        "evidence": "在子弹飞行途中从容走位绕后",
        "effect": {
          "kind": "dodge",
          "dodgeBonus": 0.28
        }
      },
      {
        "name": "时缓连射突袭",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T2",
        "staCost": 16,
        "cd": 2,
        "desc": "在相对静止的瞬间倾泻火力与重拳，造成 1.58 倍穿防伤害",
        "evidence": "多次瞬秒荒坂安保小队与改造佣兵",
        "effect": {
          "kind": "damage",
          "mult": 1.58,
          "ignoreDefL": 0.2,
          "critBonus": 0.15
        }
      }
    ]
  },
  {
    "id": "yuji_itadori_early",
    "name": "虎杖悠仁（前期黑闪）",
    "work": "咒术回战",
    "tier": "T2",
    "isHuman": true,
    "tierEvidence": "天生超人类躯体配合咒力强化，前期体术与黑闪爆发力处于爆墙级（9-B）",
    "dcNote": "迳庭拳双重冲击与黑闪空间扭曲爆击",
    "setName": "天生怪力·黑闪",
    "basicAttackTags": [
      "物理",
      "能量/气"
    ],
    "stats": {
      "atk": 6.55,
      "def": 6.3,
      "hp": 140,
      "spd": 2.95,
      "sta": 86,
      "tec": 76,
      "hax": 32,
      "res": 66
    },
    "traits": [
      {
        "name": "超人躯体与咒力护体",
        "type": "常驻被动",
        "tags": [
          "物理",
          "能量/气"
        ],
        "attackForm": "无",
        "powerTier": "T2",
        "staCost": 0,
        "cd": 0,
        "desc": "抗击打极强，等效防御 +0.2 对数且减伤 14%",
        "evidence": "肉身硬接特级咒灵撞穿墙体仍能立即反击",
        "effect": {
          "kind": "shield",
          "defBonusL": 0.2,
          "dmgReducePct": 0.14
        }
      },
      {
        "name": "黑闪（Black Flash）",
        "type": "主动招式",
        "tags": [
          "物理",
          "能量/气"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T2",
        "staCost": 18,
        "cd": 3,
        "desc": "极小误差内同步咒力打击，造成 1.65 倍伤害并附带 25% 高暴击",
        "evidence": "交流战中连续四次触发黑闪轰碎特级咒灵花御臂甲",
        "effect": {
          "kind": "damage",
          "mult": 1.65,
          "ignoreDefL": 0.18,
          "critBonus": 0.25
        }
      }
    ]
  },
  {
    "id": "wolverine_fox",
    "name": "金刚狼（罗根·电影版）",
    "work": "X战警",
    "tier": "T2",
    "isHuman": true,
    "tierEvidence": "艾德曼合金骨骼与钢爪配合顶级自愈因子，常规破坏力与持久战力居于爆墙级（9-B）",
    "dcNote": "无坚不摧的艾德曼合金钢爪撕裂与肉体再生",
    "setName": "艾德曼合金钢爪",
    "basicAttackTags": [
      "物理"
    ],
    "stats": {
      "atk": 6.38,
      "def": 6,
      "hp": 150,
      "spd": 2.65,
      "sta": 88,
      "tec": 78,
      "hax": 35,
      "res": 68
    },
    "traits": [
      {
        "name": "超级自愈因子",
        "type": "常驻被动",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T2",
        "staCost": 0,
        "cd": 0,
        "desc": "每回合稳定再生 8% 生命值并减伤 14%",
        "evidence": "枪伤与斩击可在数秒内迅速愈合",
        "effect": {
          "kind": "regen",
          "healPct": 0.08,
          "dmgReducePct": 0.14
        }
      },
      {
        "name": "艾德曼交叉裂爪",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T2",
        "staCost": 15,
        "cd": 2,
        "desc": "以合金利爪切开重甲，造成 1.55 倍伤害并无视 0.25 对数防御",
        "evidence": "可轻易切开厚重钢板与哨兵机器外壳",
        "effect": {
          "kind": "damage",
          "mult": 1.55,
          "ignoreDefL": 0.25,
          "critBonus": 0.15
        }
      }
    ]
  },
  {
    "id": "emiya_shirou_ubw",
    "name": "卫宫士郎（投影魔术·UBW）",
    "work": "Fate/stay night",
    "tier": "T3",
    "isHuman": true,
    "tierEvidence": "投影复制英灵宝具与炽天覆七重圆环防御，破坏力处于爆楼级（9-A ~ 8-C）",
    "dcNote": "干将莫邪鹤翼三连与投影宝具爆破",
    "setName": "无限剑制·投影魔术",
    "basicAttackTags": [
      "物理",
      "异能/术式"
    ],
    "stats": {
      "atk": 9.35,
      "def": 8.7,
      "hp": 116,
      "spd": 3.6,
      "sta": 82,
      "tec": 84,
      "hax": 64,
      "res": 74
    },
    "traits": [
      {
        "name": "炽天覆七重圆环（Rho Aias）",
        "type": "常驻被动",
        "tags": [
          "异能/术式"
        ],
        "attackForm": "无",
        "powerTier": "T3",
        "staCost": 0,
        "cd": 0,
        "desc": "展开多层概念花瓣魔术护盾，等效防御 +0.3 对数且减伤 18%",
        "evidence": "投影七层花瓣屏障硬抗宝具级轰击",
        "effect": {
          "kind": "shield",
          "defBonusL": 0.3,
          "dmgReducePct": 0.18
        }
      },
      {
        "name": "鹤翼三连·伪螺旋剑",
        "type": "主动招式",
        "tags": [
          "异能/术式",
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T3",
        "staCost": 16,
        "cd": 2,
        "desc": "双刀连携并引爆幻想崩坏，造成 1.62 倍高穿防伤害",
        "evidence": "投影宝具并引爆其神秘度击碎从者防御",
        "effect": {
          "kind": "damage",
          "mult": 1.62,
          "ignoreDefL": 0.25,
          "critBonus": 0.16
        }
      }
    ]
  },
  {
    "id": "iron_man_mk3",
    "name": "钢铁侠（MK3 早期战甲·MCU）",
    "work": "漫威电影宇宙",
    "tier": "T3",
    "isHuman": true,
    "tierEvidence": "金钛合金 MK3 战甲具备硬抗坦克炮轰与超音速飞行的表现，处于爆楼级（8-C）",
    "dcNote": "掌心集束炮、反坦克微型导弹与胸口 Uni-Beam",
    "setName": "斯塔克工业 MK3",
    "basicAttackTags": [
      "物理",
      "能量/气"
    ],
    "stats": {
      "atk": 9.35,
      "def": 9.25,
      "hp": 148,
      "spd": 3.45,
      "sta": 86,
      "tec": 82,
      "hax": 30,
      "res": 70
    },
    "traits": [
      {
        "name": "金钛合金装甲",
        "type": "常驻被动",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T3",
        "staCost": 0,
        "cd": 0,
        "desc": "硬抗重火力轰击，等效防御 +0.25 对数且减伤 16%",
        "evidence": "被主战坦克炮正面击中坠地后毫发无损起身",
        "effect": {
          "kind": "shield",
          "defBonusL": 0.25,
          "dmgReducePct": 0.16
        }
      },
      {
        "name": "胸口集束光束（Uni-Beam）",
        "type": "主动招式",
        "tags": [
          "能量/气"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T3",
        "staCost": 18,
        "cd": 2,
        "desc": "方舟反应炉高能直击，造成 1.62 倍伤害并无视 0.24 防御",
        "evidence": "正面轰穿铁霸王重型机甲胸口",
        "effect": {
          "kind": "damage",
          "mult": 1.62,
          "ignoreDefL": 0.24,
          "critBonus": 0.14
        }
      }
    ]
  },
  {
    "id": "kusanagi_kyo",
    "name": "草薙京",
    "work": "拳皇",
    "tier": "T3",
    "isHuman": true,
    "tierEvidence": "草薙流古武术与赤炎操纵，大蛇薙火焰爆破破坏力处于爆楼级（8-C）",
    "dcNote": "荒咬连段与里百八式·大蛇薙全范围赤炎",
    "setName": "草薙流古武术·赤炎",
    "basicAttackTags": [
      "物理",
      "能量/气"
    ],
    "stats": {
      "atk": 8.9,
      "def": 8.7,
      "hp": 134,
      "spd": 3.6,
      "sta": 86,
      "tec": 84,
      "hax": 38,
      "res": 72
    },
    "traits": [
      {
        "name": "草薙赤炎护体",
        "type": "常驻被动",
        "tags": [
          "能量/气"
        ],
        "attackForm": "无",
        "powerTier": "T3",
        "staCost": 0,
        "cd": 0,
        "desc": "高热火焰气场减伤 14% 并赋予 18% 格挡闪避",
        "evidence": "三神器传承者对异常火焰与气功具备极高抗性",
        "effect": {
          "kind": "shield",
          "defBonusL": 0.2,
          "dmgReducePct": 0.14
        }
      },
      {
        "name": "里百八式·大蛇薙",
        "type": "主动招式",
        "tags": [
          "能量/气",
          "物理"
        ],
        "attackForm": "范围洗地",
        "powerTier": "T3",
        "staCost": 17,
        "cd": 2,
        "desc": "凝聚草薙之炎横扫前方，造成 1.65 倍穿防伤害",
        "evidence": "拳皇系列标志性超必杀，一击轰灭大蛇一族强敌",
        "effect": {
          "kind": "damage",
          "mult": 1.65,
          "ignoreDefL": 0.22,
          "critBonus": 0.18
        }
      }
    ]
  },
  {
    "id": "uchiha_sasuke_fv1",
    "name": "宇智波佐助（终结谷咒印二）",
    "work": "火影忍者",
    "tier": "T4",
    "isHuman": true,
    "tierEvidence": "第一部终结谷巅峰形态，三勾玉写轮眼预判配合黑翼咒印二与恸哭千鸟处于爆街级（8-B）",
    "dcNote": "咒印黑雷千鸟与尾兽一尾螺旋丸对轰",
    "setName": "三勾玉·咒印二",
    "basicAttackTags": [
      "物理",
      "能量/气"
    ],
    "stats": {
      "atk": 10.86,
      "def": 10.72,
      "hp": 140,
      "spd": 4.22,
      "sta": 84,
      "tec": 88,
      "hax": 68,
      "res": 76
    },
    "traits": [
      {
        "name": "三勾玉写轮眼动态洞察",
        "type": "常驻被动",
        "tags": [
          "异能/术式"
        ],
        "attackForm": "无",
        "powerTier": "T4",
        "staCost": 0,
        "cd": 0,
        "desc": "提前看破高速体术与突袭轨迹，触发 32% 预判闪避",
        "evidence": "终结谷中凭完全体三勾玉彻底跟上一尾鸣人的爆发速度",
        "effect": {
          "kind": "precognition",
          "preDodgeRate": 0.32,
          "interruptBlitz": false
        }
      },
      {
        "name": "恸哭千鸟（黑雷）",
        "type": "主动招式",
        "tags": [
          "能量/气",
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T4",
        "staCost": 20,
        "cd": 3,
        "desc": "咒印查克拉注入千鸟发动突刺，造成 1.7 倍穿防伤害",
        "evidence": "与一尾螺旋丸在终结谷瀑布碰撞出巨大黑球爆破",
        "effect": {
          "kind": "damage",
          "mult": 1.7,
          "ignoreDefL": 0.25,
          "critBonus": 0.18
        }
      }
    ]
  },
  {
    "id": "hitsugaya_toshiro_wangba",
    "name": "日番谷冬狮郎（破面篇卍解·汪吧版）",
    "work": "死神（Bleach）",
    "tier": "T4",
    "isHuman": false,
    "tierEvidence": "按汪吧严判口径，破面篇卍解冰轮丸实际冰封与破坏范围稳居爆街级（8-B）",
    "dcNote": "大红莲冰轮丸冰龙突刺与冰天百花葬",
    "setName": "冰雪系最强斩魄刀（汪吧版）",
    "basicAttackTags": [
      "能量/气",
      "物理"
    ],
    "stats": {
      "atk": 11.04,
      "def": 10.92,
      "hp": 126,
      "spd": 4.25,
      "sta": 86,
      "tec": 82,
      "hax": 64,
      "res": 74
    },
    "traits": [
      {
        "name": "大红莲冰甲",
        "type": "常驻被动",
        "tags": [
          "能量/气"
        ],
        "attackForm": "无",
        "powerTier": "T4",
        "staCost": 0,
        "cd": 0,
        "desc": "寒冰灵压护盾减伤 16% 且每回合回复 5% 生命（可由水汽再生）",
        "evidence": "只要周围存在水分即可不断重构冰翼与冰甲",
        "effect": {
          "kind": "regen",
          "healPct": 0.07,
          "dmgReducePct": 0.2
        }
      },
      {
        "name": "冰天百花葬",
        "type": "主动招式",
        "tags": [
          "能量/气",
          "异能/术式"
        ],
        "attackForm": "范围洗地",
        "powerTier": "T4",
        "staCost": 19,
        "cd": 3,
        "desc": "召唤漫天冰晶雪花冻结粉碎目标，造成 1.68 倍穿防伤害",
        "evidence": "在空座町上空铺开百米冰柱冻结十刃",
        "effect": {
          "kind": "damage",
          "mult": 1.68,
          "ignoreDefL": 0.24,
          "critBonus": 0.15
        }
      }
    ]
  },
  {
    "id": "medusa_rider",
    "name": "美杜莎（Rider·骑英之缰绳）",
    "work": "Fate/stay night",
    "tier": "T4",
    "isHuman": false,
    "tierEvidence": "驾驭幻想种天马发动 A+ 级对军宝具冲锋，破坏力处于爆街级（8-B）",
    "dcNote": "骑英之缰绳超高速神威冲撞与魔眼定身",
    "setName": "魔眼女神·骑英之缰绳",
    "basicAttackTags": [
      "物理",
      "异能/术式"
    ],
    "stats": {
      "atk": 10.82,
      "def": 10.65,
      "hp": 130,
      "spd": 4.4,
      "sta": 84,
      "tec": 84,
      "hax": 66,
      "res": 78
    },
    "traits": [
      {
        "name": "神速回避",
        "type": "常驻被动",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T4",
        "staCost": 0,
        "cd": 0,
        "desc": "高敏捷特化，额外获得 26% 闪避率",
        "evidence": "在摩天大楼壁面如履平地般高速纵跃",
        "effect": {
          "kind": "dodge",
          "dodgeBonus": 0.26
        }
      },
      {
        "name": "骑英之缰绳（Bellerophon）",
        "type": "主动招式",
        "tags": [
          "物理",
          "能量/气"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T4",
        "staCost": 20,
        "cd": 3,
        "desc": "唤出纯白飞马高速冲锋贯穿战场，造成 1.72 倍穿防伤害",
        "evidence": "一击粉碎整栋高层写字楼外立面并与 Excalibur 对轰",
        "effect": {
          "kind": "damage",
          "mult": 1.72,
          "ignoreDefL": 0.25,
          "critBonus": 0.16
        }
      }
    ]
  },
  {
    "id": "fushiguro_megumi_ten_shadows",
    "name": "伏黑惠（十影·嵌合暗翳庭）",
    "work": "咒术回战",
    "tier": "T3",
    "isHuman": true,
    "tierEvidence": "常规十种影法术搭配未完全领域嵌合暗翳庭，机动游击与式神协同处于爆楼级（9-A ~ 8-C）",
    "dcNote": "玉犬浑撕咬、满象水压冲击与影子潜行",
    "setName": "十种影法术·嵌合暗翳庭",
    "basicAttackTags": [
      "物理",
      "异能/术式"
    ],
    "stats": {
      "atk": 8.95,
      "def": 8.7,
      "hp": 112,
      "spd": 3.6,
      "sta": 82,
      "tec": 84,
      "hax": 62,
      "res": 70
    },
    "traits": [
      {
        "name": "影法术潜行回避",
        "type": "常驻被动",
        "tags": [
          "异能/术式"
        ],
        "attackForm": "无",
        "powerTier": "T3",
        "staCost": 0,
        "cd": 0,
        "desc": "沉入地面阴影规避伤害，获得 24% 额外闪避",
        "evidence": "多次利用影子储存咒具与潜伏偷袭",
        "effect": {
          "kind": "dodge",
          "dodgeBonus": 0.24
        }
      },
      {
        "name": "嵌合暗翳庭",
        "type": "领域结界",
        "tags": [
          "异能/术式"
        ],
        "attackForm": "范围洗地",
        "powerTier": "T3",
        "staCost": 22,
        "cd": 4,
        "desc": "展开不完全影子领域 2 回合，眩晕敌方 1 回合且攻击对数 +0.25",
        "evidence": "在封闭空间强行展开十影领域压制特级咒灵",
        "effect": {
          "kind": "domain",
          "duration": 2,
          "stunRounds": 1,
          "atkBonusL": 0.25
        }
      },
      {
        "name": "玉犬·浑·死角撕裂",
        "type": "主动招式",
        "tags": [
          "物理",
          "异能/术式"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T3",
        "staCost": 16,
        "cd": 2,
        "desc": "召唤玉犬·浑高速突袭，造成 1.6 倍穿防伤害",
        "evidence": "一爪撕裂特级咒灵花御手臂与雷吉肉身",
        "effect": {
          "kind": "damage",
          "mult": 1.6,
          "ignoreDefL": 0.22,
          "critBonus": 0.16
        }
      }
    ]
  },
  {
    "id": "zenin_maki_awakened",
    "name": "禅院真希（完全体·天与暴君）",
    "work": "咒术回战",
    "tier": "T4",
    "isHuman": true,
    "tierEvidence": "完全脱离咒力束缚的“天与咒缚”，五感与体术对标伏黑甚尔，稳居爆楼巅峰（8-C）",
    "dcNote": "释魂刀无视物理防御斩击与空气踏步高速",
    "setName": "零咒力·天与暴君",
    "basicAttackTags": [
      "物理"
    ],
    "stats": {
      "atk": 11,
      "def": 10.88,
      "hp": 150,
      "spd": 4.25,
      "sta": 90,
      "tec": 88,
      "hax": 55,
      "res": 88
    },
    "traits": [
      {
        "name": "空气面踏步洞察",
        "type": "常驻被动",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T3",
        "staCost": 0,
        "cd": 0,
        "desc": "捕捉空气密度变化提前预判，触发 36% 预判闪避",
        "evidence": "在樱岛结界中看穿三倍音速咒灵直哉轨迹",
        "effect": {
          "kind": "precognition",
          "preDodgeRate": 0.28,
          "interruptBlitz": false
        }
      },
      {
        "name": "释魂刀·灵魂直斩",
        "type": "主动招式",
        "tags": [
          "物理",
          "精神/灵魂"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T3",
        "staCost": 16,
        "cd": 2,
        "desc": "无视一切物质硬度直切灵魂，造成 1.65 倍伤害并无视 0.3 对数防御",
        "evidence": "复刻版释魂刀一击斩裂特级咒灵直哉",
        "effect": {
          "kind": "damage",
          "mult": 1.65,
          "ignoreDefL": 0.3,
          "critBonus": 0.18
        }
      }
    ]
  },
  {
    "id": "higuruma_hiromi",
    "name": "日车宽见（诛伏赐死）",
    "work": "咒术回战",
    "tier": "T3",
    "isHuman": true,
    "tierEvidence": "觉醒仅数月便掌握领域与反转术式的天才术师，本体体术爆楼级但处刑人之剑具备规则即死（8-C）",
    "dcNote": "领域没收术式与处刑人之剑一击必杀",
    "setName": "正义的天平·诛伏赐死",
    "basicAttackTags": [
      "物理",
      "异能/术式"
    ],
    "stats": {
      "atk": 8.75,
      "def": 8.6,
      "hp": 114,
      "spd": 3.35,
      "sta": 82,
      "tec": 86,
      "hax": 88,
      "res": 76
    },
    "traits": [
      {
        "name": "领域展开·诛伏赐死",
        "type": "领域结界",
        "tags": [
          "因果/概念",
          "异能/术式"
        ],
        "attackForm": "范围洗地",
        "powerTier": "T3",
        "staCost": 22,
        "cd": 4,
        "desc": "展开强制非暴力审判领域 2 回合，眩晕敌方 1 回合并压制攻势",
        "evidence": "强制将对手拉入法庭判定“没收”与“死刑”",
        "effect": {
          "kind": "domain",
          "duration": 2,
          "stunRounds": 1,
          "atkBonusL": 0.2
        }
      },
      {
        "name": "处刑人之剑",
        "type": "主动招式",
        "tags": [
          "因果/概念"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T4",
        "staCost": 24,
        "cd": 4,
        "desc": "蓄力 1 回合挥出死刑光剑，触发规则级一击必杀判定（受 RES 与位格压制）",
        "evidence": "被处刑人之剑划中者将毫无例外立刻死亡",
        "effect": {
          "kind": "instant_kill",
          "chargeRounds": 1,
          "requireHuman": false
        }
      },
      {
        "name": "审判法槌重击",
        "type": "主动招式",
        "tags": [
          "物理",
          "异能/术式"
        ],
        "attackForm": "无",
        "powerTier": "T3",
        "staCost": 14,
        "cd": 2,
        "desc": "变形巨槌砸击，造成 1.55 倍伤害",
        "evidence": "与宿傩和虎杖近战交锋的常规武器",
        "effect": {
          "kind": "damage",
          "mult": 1.55,
          "ignoreDefL": 0.18,
          "critBonus": 0.14
        }
      }
    ]
  },
  {
    "id": "choso_jjk",
    "name": "胀相（赤血操术）",
    "work": "咒术回战",
    "tier": "T3",
    "isHuman": false,
    "tierEvidence": "九相图长兄，超音速穿血具备极高穿透力且自带赤鳞跃动体术强化（9-A ~ 8-C）",
    "dcNote": "百敛·穿血超音速压缩血束与超新星爆裂",
    "setName": "九相图长兄·赤血操术",
    "basicAttackTags": [
      "物理",
      "异能/术式"
    ],
    "stats": {
      "atk": 9.05,
      "def": 8.85,
      "hp": 140,
      "spd": 3.65,
      "sta": 88,
      "tec": 80,
      "hax": 52,
      "res": 74
    },
    "traits": [
      {
        "name": "赤鳞跃动·血液再生",
        "type": "常驻被动",
        "tags": [
          "异能/术式"
        ],
        "attackForm": "无",
        "powerTier": "T3",
        "staCost": 0,
        "cd": 0,
        "desc": "咒力直接转化为血液修补伤势，每回合回复 6% 生命并减伤 12%",
        "evidence": "只要咒力充足就不会因失血过多而倒下",
        "effect": {
          "kind": "regen",
          "healPct": 0.06,
          "dmgReducePct": 0.12
        }
      },
      {
        "name": "百敛·穿血",
        "type": "主动招式",
        "tags": [
          "异能/术式",
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T3",
        "staCost": 17,
        "cd": 2,
        "desc": "超音速发射高压血束，造成 1.62 倍伤害并无视 0.28 对数防御",
        "evidence": "在涩谷站瞬间洞穿地铁墙壁并重创虎杖左臂",
        "effect": {
          "kind": "damage",
          "mult": 1.62,
          "ignoreDefL": 0.28,
          "critBonus": 0.15
        }
      }
    ]
  },
  {
    "id": "geto_suguru",
    "name": "夏油杰（百鬼夜行·极之番漩涡）",
    "work": "咒术回战",
    "tier": "T4",
    "isHuman": true,
    "tierEvidence": "四大特级咒术师之一，游云近战体术与咒灵操术·极之番漩涡稳居爆街级（8-B）",
    "dcNote": "千只咒灵压制与极之番·漩涡高能轰击",
    "setName": "四大特级·咒灵操术",
    "basicAttackTags": [
      "物理",
      "异能/术式"
    ],
    "stats": {
      "atk": 10.88,
      "def": 10.8,
      "hp": 130,
      "spd": 4.05,
      "sta": 88,
      "tec": 84,
      "hax": 68,
      "res": 78
    },
    "traits": [
      {
        "name": "咒灵护盾墙",
        "type": "常驻被动",
        "tags": [
          "异能/术式"
        ],
        "attackForm": "无",
        "powerTier": "T4",
        "staCost": 0,
        "cd": 0,
        "desc": "驱使低级咒灵集群挡刀，等效防御 +0.25 对数且减伤 16%",
        "evidence": "以大量咒灵构筑缓冲防线抵消对手突袭",
        "effect": {
          "kind": "shield",
          "defBonusL": 0.25,
          "dmgReducePct": 0.16
        }
      },
      {
        "name": "极之番·漩涡",
        "type": "主动招式",
        "tags": [
          "异能/术式",
          "能量/气"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T4",
        "staCost": 22,
        "cd": 2,
        "desc": "压缩数千只咒灵为一束毁灭漩涡轰出，造成 1.75 倍穿防伤害",
        "evidence": "百鬼夜行中与乙骨纯爱炮正面抗衡",
        "effect": {
          "kind": "damage",
          "mult": 1.75,
          "ignoreDefL": 0.24,
          "critBonus": 0.15
        }
      }
    ]
  },
  {
    "id": "tsukumo_yuki",
    "name": "九十九由基（星之怒常态）",
    "work": "咒术回战",
    "tier": "T4",
    "isHuman": true,
    "tierEvidence": "四大特级之一，星之怒赋予的假想质量轰击破坏力处于爆街级上限（8-B，不含黑洞自爆）",
    "dcNote": "高假想质量重拳砸穿特级咒灵与结界",
    "setName": "四大特级·星之怒",
    "basicAttackTags": [
      "物理",
      "异能/术式"
    ],
    "stats": {
      "atk": 11.22,
      "def": 10.92,
      "hp": 128,
      "spd": 4.15,
      "sta": 86,
      "tec": 84,
      "hax": 70,
      "res": 78
    },
    "traits": [
      {
        "name": "凰轮协同与反转术式",
        "type": "常驻被动",
        "tags": [
          "异能/术式"
        ],
        "attackForm": "无",
        "powerTier": "T4",
        "staCost": 0,
        "cd": 0,
        "desc": "反转术式回血 6% 并减伤 14%",
        "evidence": "重伤下仍可凭借反转术式修复躯干继续进攻",
        "effect": {
          "kind": "regen",
          "healPct": 0.05,
          "dmgReducePct": 0.16
        }
      },
      {
        "name": "星之怒·假想质量重拳",
        "type": "主动招式",
        "tags": [
          "物理",
          "异能/术式"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T4",
        "staCost": 19,
        "cd": 2,
        "desc": "附着无视概念判定的压倒性质量重拳，造成 1.70 倍伤害并无视 0.3 对数防御",
        "evidence": "一拳轰碎特级咒灵象神并打断绢索双臂",
        "effect": {
          "kind": "damage",
          "mult": 1.72,
          "ignoreDefL": 0.28,
          "critBonus": 0.18
        }
      }
    ]
  },
  {
    "id": "mahito_jjk",
    "name": "真人（遍杀即灵体）",
    "work": "咒术回战",
    "tier": "T3",
    "isHuman": false,
    "tierEvidence": "人类恶意诞生的特级咒灵，遍杀即灵体形态硬抗黑闪并配合无为转变灵魂直伤处于爆街级（8-B）",
    "dcNote": "无为转变灵魂破坏与自闭圆顿裹必中领域",
    "setName": "四大天灾·无为转变",
    "basicAttackTags": [
      "物理",
      "精神/灵魂"
    ],
    "stats": {
      "atk": 9.8,
      "def": 9.75,
      "hp": 142,
      "spd": 3.6,
      "sta": 88,
      "tec": 82,
      "hax": 88,
      "res": 80
    },
    "traits": [
      {
        "name": "灵魂形状维持",
        "type": "常驻被动",
        "tags": [
          "精神/灵魂"
        ],
        "attackForm": "无",
        "powerTier": "T3",
        "staCost": 0,
        "cd": 0,
        "desc": "非灵魂攻击难以造成实质伤害，每回合恢复 7% 生命并减伤 18%",
        "evidence": "只要保持灵魂形状即可免疫大部分常规物理斩击",
        "effect": {
          "kind": "regen",
          "healPct": 0.05,
          "dmgReducePct": 0.12
        }
      },
      {
        "name": "领域展开·自闭圆顿裹",
        "type": "领域结界",
        "tags": [
          "精神/灵魂",
          "异能/术式"
        ],
        "attackForm": "范围洗地",
        "powerTier": "T3",
        "staCost": 24,
        "cd": 4,
        "desc": "展开灵魂必中领域 2 回合，眩晕敌方 1 回合并强化输出",
        "evidence": "将对手直接纳入掌心灵魂操控范围",
        "effect": {
          "kind": "domain",
          "duration": 2,
          "stunRounds": 1,
          "atkBonusL": 0.18
        }
      },
      {
        "name": "遍杀即灵体·黑闪斩",
        "type": "主动招式",
        "tags": [
          "物理",
          "精神/灵魂"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T3",
        "staCost": 18,
        "cd": 2,
        "desc": "骨刃高速突刺并侵蚀灵魂，造成 1.68 倍穿防伤害",
        "evidence": "遍杀即灵体形态大幅强化韧性与近身破坏力",
        "effect": {
          "kind": "damage",
          "mult": 1.68,
          "ignoreDefL": 0.25,
          "critBonus": 0.16
        }
      }
    ]
  },
  {
    "id": "hanami_jjk",
    "name": "花御",
    "work": "咒术回战",
    "tier": "T3",
    "isHuman": false,
    "tierEvidence": "四大天灾中防御最顶尖的森林特级咒灵，硬吃黑闪连击与大量物理轰击（8-B）",
    "dcNote": "巨大咒木贯穿与吸能供花领域",
    "setName": "四大天灾·森林咒灵",
    "basicAttackTags": [
      "物理",
      "异能/术式"
    ],
    "stats": {
      "atk": 9.6,
      "def": 9.85,
      "hp": 155,
      "spd": 3.2,
      "sta": 90,
      "tec": 76,
      "hax": 62,
      "res": 80
    },
    "traits": [
      {
        "name": "咒灵重甲与再生",
        "type": "常驻被动",
        "tags": [
          "异能/术式"
        ],
        "attackForm": "无",
        "powerTier": "T3",
        "staCost": 0,
        "cd": 0,
        "desc": "极高躯体硬度与生命吸收，等效防御 +0.3 对数且减伤 20%",
        "evidence": "在交流战中硬扛虎杖四连黑闪加东堂游云连击",
        "effect": {
          "kind": "shield",
          "defBonusL": 0.22,
          "dmgReducePct": 0.14
        }
      },
      {
        "name": "供花·巨木穿刺",
        "type": "主动招式",
        "tags": [
          "异能/术式",
          "物理"
        ],
        "attackForm": "范围洗地",
        "powerTier": "T3",
        "staCost": 18,
        "cd": 2,
        "desc": "从地面喷涌巨型咒木并释放太阳花射线，造成 1.65 倍穿防伤害",
        "evidence": "覆盖整片森林战场的大范围高出力咒术",
        "effect": {
          "kind": "damage",
          "mult": 1.7,
          "ignoreDefL": 0.26,
          "critBonus": 0.14
        }
      }
    ]
  },
  {
    "id": "dagon_jjk",
    "name": "陀艮",
    "work": "咒术回战",
    "tier": "T3",
    "isHuman": false,
    "tierEvidence": "四大天灾海洋特级咒灵，展开海岛领域后可召唤无限式神群压制多名一级咒术师（8-B）",
    "dcNote": "荡蕴平线领域必中式神鱼群撕咬",
    "setName": "四大天灾·深海咒灵",
    "basicAttackTags": [
      "物理",
      "异能/术式"
    ],
    "stats": {
      "atk": 9.65,
      "def": 9.6,
      "hp": 156,
      "spd": 3.4,
      "sta": 88,
      "tec": 78,
      "hax": 70,
      "res": 78
    },
    "traits": [
      {
        "name": "特级咒灵水幕护体",
        "type": "常驻被动",
        "tags": [
          "异能/术式"
        ],
        "attackForm": "无",
        "powerTier": "T3",
        "staCost": 0,
        "cd": 0,
        "desc": "厚重水膜与咒灵韧性提供 16% 减伤与 +0.25 防御",
        "evidence": "涩谷车站硬抗七海十划咒法与禅院直毘人高速连击",
        "effect": {
          "kind": "shield",
          "defBonusL": 0.18,
          "dmgReducePct": 0.12
        }
      },
      {
        "name": "领域展开·荡蕴平线",
        "type": "领域结界",
        "tags": [
          "异能/术式"
        ],
        "attackForm": "范围洗地",
        "powerTier": "T3",
        "staCost": 24,
        "cd": 4,
        "desc": "展开海岛领域 3 回合，眩晕敌方 1 回合并持续增益输出",
        "evidence": "领域内死累累涌军以必中形式无限出现",
        "effect": {
          "kind": "domain",
          "duration": 3,
          "stunRounds": 1,
          "atkBonusL": 0.18
        }
      },
      {
        "name": "死累累涌军",
        "type": "主动招式",
        "tags": [
          "异能/术式",
          "物理"
        ],
        "attackForm": "范围洗地",
        "powerTier": "T3",
        "staCost": 18,
        "cd": 2,
        "desc": "释放大量深海凶鱼式神围攻，造成 1.65 倍穿防伤害",
        "evidence": "瞬间重创七海建人与禅院直毘人",
        "effect": {
          "kind": "damage",
          "mult": 1.65,
          "ignoreDefL": 0.22,
          "critBonus": 0.15
        }
      }
    ]
  },
  {
    "id": "kashimo_hajime",
    "name": "鹿紫云一（幻兽琥珀）",
    "work": "咒术回战",
    "tier": "T4",
    "isHuman": true,
    "tierEvidence": "江户时代最强“雷神”，开启幻兽琥珀后肉体电气化，具备闪电级速度与必中落雷（8-B）",
    "dcNote": "无需领域的必中电荷落雷与电磁波轰击",
    "setName": "江户最强·幻兽琥珀",
    "basicAttackTags": [
      "物理",
      "能量/气"
    ],
    "stats": {
      "atk": 11.18,
      "def": 10.82,
      "hp": 134,
      "spd": 4.5,
      "sta": 82,
      "tec": 86,
      "hax": 74,
      "res": 76
    },
    "traits": [
      {
        "name": "幻兽琥珀·闪电反应",
        "type": "常驻被动",
        "tags": [
          "能量/气"
        ],
        "attackForm": "无",
        "powerTier": "T4",
        "staCost": 0,
        "cd": 0,
        "desc": "大脑电信号极速化，获得 28% 额外闪避",
        "evidence": "开启幻兽琥珀后敏捷与反应超越常规咒术师极限",
        "effect": {
          "kind": "dodge",
          "dodgeBonus": 0.22
        }
      },
      {
        "name": "必中电荷落雷",
        "type": "主动招式",
        "tags": [
          "能量/气"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T4",
        "staCost": 18,
        "cd": 2,
        "desc": "引爆预先附着的电荷释放必中落雷，造成 1.72 倍高穿防伤害",
        "evidence": "无需领域展开即可直接轰碎秤金次与宿傩躯干",
        "effect": {
          "kind": "damage",
          "mult": 1.72,
          "ignoreDefL": 0.28,
          "critBonus": 0.2
        }
      }
    ]
  },
  {
    "id": "hakari_kinji",
    "name": "秤金次（坐杀博徒）",
    "work": "咒术回战",
    "tier": "T4",
    "isHuman": true,
    "tierEvidence": "坐杀博徒中奖后进入 4 分 11 秒无限咒力全自动反转术式状态，在爆街级拥有顶级续航（8-B）",
    "dcNote": "无限咒力重拳连打与全自动反转术式不死流",
    "setName": "坐杀博徒·不死狂战士",
    "basicAttackTags": [
      "物理",
      "能量/气"
    ],
    "stats": {
      "atk": 10.92,
      "def": 10.95,
      "hp": 132,
      "spd": 4.15,
      "sta": 98,
      "tec": 80,
      "hax": 72,
      "res": 82
    },
    "traits": [
      {
        "name": "4分11秒·全自动反转术式",
        "type": "常驻被动",
        "tags": [
          "能量/气",
          "异能/术式"
        ],
        "attackForm": "无",
        "powerTier": "T4",
        "staCost": 0,
        "cd": 0,
        "desc": "无限溢出咒力自动高速再生，每回合回复 12% 生命并减伤 16%",
        "evidence": "在鹿紫云落雷爆头与毒气中瞬间满血再生",
        "effect": {
          "kind": "regen",
          "healPct": 0.11,
          "dmgReducePct": 0.18
        }
      },
      {
        "name": "坐杀博徒·大奖连打",
        "type": "主动招式",
        "tags": [
          "物理",
          "能量/气"
        ],
        "attackForm": "无",
        "powerTier": "T4",
        "staCost": 16,
        "cd": 2,
        "desc": "以无限粗糙咒力轰出重拳，造成 1.65 倍伤害",
        "evidence": "凭借不消耗体力的无限咒力持续压垮对手",
        "effect": {
          "kind": "damage",
          "mult": 1.55,
          "ignoreDefL": 0.15,
          "critBonus": 0.15
        }
      }
    ]
  },
  {
    "id": "kenjaku_jjk",
    "name": "绢索（夏油杰身体）",
    "work": "咒术回战",
    "tier": "T4",
    "isHuman": true,
    "tierEvidence": "存活千年的结界术顶点，兼具开放式领域·胎藏遍野、反重力机构与咒灵操术（8-B）",
    "dcNote": "开放式重力碾压领域与反重力防反",
    "setName": "千年黑幕·结界术顶点",
    "basicAttackTags": [
      "物理",
      "异能/术式"
    ],
    "stats": {
      "atk": 11.15,
      "def": 11.05,
      "hp": 130,
      "spd": 4.15,
      "sta": 90,
      "tec": 92,
      "hax": 82,
      "res": 84
    },
    "traits": [
      {
        "name": "反重力机构护体",
        "type": "常驻被动",
        "tags": [
          "异能/术式"
        ],
        "attackForm": "无",
        "powerTier": "T4",
        "staCost": 0,
        "cd": 0,
        "desc": "重力场偏转近身袭击，等效防御 +0.25 对数且减伤 18%",
        "evidence": "在九十九由基与胀相围攻下瞬间化解偷袭",
        "effect": {
          "kind": "shield",
          "defBonusL": 0.2,
          "dmgReducePct": 0.12
        }
      },
      {
        "name": "开放式领域·胎藏遍野",
        "type": "领域结界",
        "tags": [
          "异能/术式"
        ],
        "attackForm": "范围洗地",
        "powerTier": "T4",
        "staCost": 24,
        "cd": 4,
        "desc": "展开无外壳开放式领域 2 回合，眩晕敌方 1 回合并大幅提升压制力",
        "evidence": "一击重力碾压重创九十九由基并击破简易领域",
        "effect": {
          "kind": "domain",
          "duration": 2,
          "stunRounds": 1,
          "atkBonusL": 0.2
        }
      },
      {
        "name": "极之番·漩涡萃取",
        "type": "主动招式",
        "tags": [
          "异能/术式",
          "能量/气"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T4",
        "staCost": 18,
        "cd": 2,
        "desc": "释放高浓度压缩咒灵炮，造成 1.68 倍穿防伤害",
        "evidence": "涩谷事变收尾以小型漩涡精准击穿三轮霞与地形",
        "effect": {
          "kind": "damage",
          "mult": 1.62,
          "ignoreDefL": 0.22,
          "critBonus": 0.16
        }
      }
    ]
  },
  {
    "id": "dabura_modulo_early",
    "name": "达布拉·卡拉巴（MODULO 初期）",
    "work": "咒术回战≡MODULO",
    "tier": "T4",
    "isHuman": false,
    "tierEvidence": "西穆里亚最强战士初期形态（未掌握反转术式与领域前），光柱拆楼与重击实力居于爆街级（8-B）",
    "dcNote": "高能光柱贯穿十几栋建筑与纯体术碾压",
    "setName": "西穆里亚最强·初期形态",
    "basicAttackTags": [
      "物理",
      "能量/气"
    ],
    "stats": {
      "atk": 11.3,
      "def": 11.12,
      "hp": 144,
      "spd": 4.5,
      "sta": 88,
      "tec": 84,
      "hax": 64,
      "res": 80
    },
    "traits": [
      {
        "name": "西穆里亚强韧肉身",
        "type": "常驻被动",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T4",
        "staCost": 0,
        "cd": 0,
        "desc": "硬接魔虚罗重踢穿街而无大碍，等效防御 +0.25 对数且减伤 16%",
        "evidence": "在东京战场正面硬吃魔虚罗攻击并打碎退魔之剑",
        "effect": {
          "kind": "shield",
          "defBonusL": 0.28,
          "dmgReducePct": 0.18
        }
      },
      {
        "name": "光束贯穿轰击",
        "type": "主动招式",
        "tags": [
          "能量/气"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T4",
        "staCost": 19,
        "cd": 2,
        "desc": "发射高能光柱轰碎建筑与目标躯体，造成 1.72 倍穿防伤害",
        "evidence": "初战即以光柱炸毁魔虚罗上半身与十几栋大楼",
        "effect": {
          "kind": "damage",
          "mult": 1.72,
          "ignoreDefL": 0.28,
          "critBonus": 0.16
        }
      }
    ]
  },
  {
    "id": "yuji_itadori_shinjuku",
    "name": "虎杖悠仁（新宿决战觉醒）",
    "work": "咒术回战",
    "tier": "T4",
    "isHuman": true,
    "tierEvidence": "新宿决战黑闪连续觉醒版，掌握御厨子“解”、赤血操术、反转术式与必中对灵魂领域（8-B）",
    "dcNote": "连续黑闪叠加灵魂解与血刃近身压制",
    "setName": "新宿觉醒·双术式虎杖",
    "basicAttackTags": [
      "物理",
      "精神/灵魂"
    ],
    "stats": {
      "atk": 11.02,
      "def": 10.95,
      "hp": 154,
      "spd": 4.1,
      "sta": 92,
      "tec": 84,
      "hax": 74,
      "res": 82
    },
    "traits": [
      {
        "name": "九相图体质·反转术式",
        "type": "常驻被动",
        "tags": [
          "异能/术式"
        ],
        "attackForm": "无",
        "powerTier": "T4",
        "staCost": 0,
        "cd": 0,
        "desc": "极高反转术式效率，每回合回复 8% 生命并减伤 14%",
        "evidence": "新宿决战多次被宿傩斩碎躯干后迅速接回再战",
        "effect": {
          "kind": "regen",
          "healPct": 0.1,
          "dmgReducePct": 0.14
        }
      },
      {
        "name": "黑闪连发·对灵魂解",
        "type": "主动招式",
        "tags": [
          "物理",
          "精神/灵魂"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T4",
        "staCost": 18,
        "cd": 2,
        "desc": "黑闪爆发衔接灵魂边界斩击，造成 1.7 倍伤害并附带 25% 额外暴击",
        "evidence": "单挑连轰八发黑闪将宿傩逼入绝境并展开必中领域",
        "effect": {
          "kind": "damage",
          "mult": 1.72,
          "ignoreDefL": 0.28,
          "critBonus": 0.2
        }
      }
    ]
  },
  {
    "id": "yorozu_jjk",
    "name": "万（真球·虫铠）",
    "work": "咒术回战",
    "tier": "T4",
    "isHuman": true,
    "tierEvidence": "平安时代实力派术师，构筑虫铠提供高速高防，领域「三重疾苦」配真球具备无限压强必中伤害（8-B）",
    "dcNote": "虫铠高速肉搏与领域必中真球湮灭",
    "setName": "构筑术式·真球虫铠",
    "basicAttackTags": [
      "物理",
      "异能/术式"
    ],
    "stats": {
      "atk": 11.12,
      "def": 11.02,
      "hp": 122,
      "spd": 4.3,
      "sta": 88,
      "tec": 86,
      "hax": 82,
      "res": 80
    },
    "traits": [
      {
        "name": "构筑虫铠",
        "type": "常驻被动",
        "tags": [
          "物理",
          "异能/术式"
        ],
        "attackForm": "无",
        "powerTier": "T4",
        "staCost": 0,
        "cd": 0,
        "desc": "液态金属生物虫铠覆盖全身，等效防御 +0.25 对数且减伤 16%",
        "evidence": "与宿傩操控的十影式神正面对拼速度与力量不落下风",
        "effect": {
          "kind": "shield",
          "defBonusL": 0.25,
          "dmgReducePct": 0.16
        }
      },
      {
        "name": "领域展开·三重疾苦",
        "type": "领域结界",
        "tags": [
          "异能/术式",
          "因果/概念"
        ],
        "attackForm": "范围洗地",
        "powerTier": "T4",
        "staCost": 22,
        "cd": 4,
        "desc": "展开必中领域 2 回合，眩晕敌方 1 回合并强化真球必中压制",
        "evidence": "强行赋予真球无限压强必中效果，直接抹杀常规再生",
        "effect": {
          "kind": "domain",
          "duration": 2,
          "stunRounds": 1,
          "atkBonusL": 0.28
        }
      },
      {
        "name": "真球湮灭",
        "type": "主动招式",
        "tags": [
          "异能/术式",
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T4",
        "staCost": 18,
        "cd": 2,
        "desc": "构筑零接触面积的完美球体压碎目标，造成 1.68 倍高穿防伤害",
        "evidence": "理论上具备无限压强，触及目标即可将其碾碎",
        "effect": {
          "kind": "damage",
          "mult": 1.68,
          "ignoreDefL": 0.31,
          "critBonus": 0.2
        }
      }
    ]
  },
  {
    "id": "fushiguro_megumi_suicide",
    "name": "伏黑惠（布瑠部·自爆魔虚罗流）",
    "work": "咒术回战",
    "tier": "T3",
    "isHuman": true,
    "tierEvidence": "绝境下强行开启八握剑异戒神将魔虚罗调伏仪式，以同归于尽级战力拉对手入局（8-B）",
    "dcNote": "绝境强制召唤魔虚罗并化身一换一炸弹",
    "setName": "布瑠部由良由良·绝境调伏",
    "basicAttackTags": [
      "物理",
      "异能/术式"
    ],
    "stats": {
      "atk": 9.2,
      "def": 9,
      "hp": 110,
      "spd": 3.3,
      "sta": 86,
      "tec": 82,
      "hax": 78,
      "res": 76
    },
    "traits": [
      {
        "name": "调伏仪式·魔虚罗降临",
        "type": "变身形态",
        "tags": [
          "异能/术式",
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T4",
        "staCost": 16,
        "cd": 3,
        "desc": "第 2 回合或血量低于 80% 强制唤出魔虚罗替战，攻防 +0.55 对数、速度 +0.4 持续 3 回合",
        "evidence": "涉谷绝境中即使濒死也要强拉重面春太进入魔虚罗调伏仪式",
        "effect": {
          "kind": "transform",
          "atkDeltaL": 0.6,
          "defDeltaL": 0.5,
          "spdDeltaV": 0.35,
          "duration": 3,
          "triggerHpBelow": 1
        }
      },
      {
        "name": "绝境死战·退魔一击",
        "type": "主动招式",
        "tags": [
          "物理",
          "异能/术式"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T4",
        "staCost": 18,
        "cd": 2,
        "desc": "魔虚罗退魔之剑全力横扫，造成 1.7 倍穿防伤害",
        "evidence": "对咒灵与常规术师均具压倒性爆发力",
        "effect": {
          "kind": "damage",
          "mult": 1.72,
          "ignoreDefL": 0.25,
          "critBonus": 0.16
        }
      }
    ]
  },
  {
    "id": "kishibe_csm",
    "name": "岸边（公安最强猎人）",
    "work": "电锯人（公安对魔特异4课）",
    "tier": "T2",
    "isHuman": true,
    "tierEvidence": "公安对魔特异4课最强人类老兵，徒手与军刀压制常态电次与帕瓦，处于强人类巅峰（9-C）",
    "dcNote": "军刀要害格杀与老练格斗反制",
    "setName": "公安最强人类",
    "basicAttackTags": [
      "物理"
    ],
    "stats": {
      "atk": 7,
      "def": 6.75,
      "hp": 124,
      "spd": 3.15,
      "sta": 86,
      "tec": 90,
      "hax": 20,
      "res": 74
    },
    "traits": [
      {
        "name": "老兵搏杀直觉",
        "type": "常驻被动",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T1",
        "staCost": 0,
        "cd": 0,
        "desc": "数十年猎魔经验带来 34% 预判闪避",
        "evidence": "轻易看穿电次与帕瓦的突袭并瞬间反杀",
        "effect": {
          "kind": "precognition",
          "preDodgeRate": 0.34,
          "interruptBlitz": false
        }
      },
      {
        "name": "特异4课军刀斩杀",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T1",
        "staCost": 14,
        "cd": 2,
        "desc": "精准抹喉军刀连击，造成 1.52 倍伤害与 22% 额外暴击",
        "evidence": "在训练中零伤虐杀武器人电次与血之魔人帕瓦",
        "effect": {
          "kind": "damage",
          "mult": 1.52,
          "ignoreDefL": 0.14,
          "critBonus": 0.22
        }
      }
    ]
  },
  {
    "id": "denji_chainsaw_man",
    "name": "电次（常态电锯人）",
    "work": "电锯人（公安对魔特异4课）",
    "tier": "T3",
    "isHuman": false,
    "tierEvidence": "拉响胸口拉环的常态电锯武器人，依赖吸血再生与狂暴锯刃处于爆楼级（9-A ~ 8-C）",
    "dcNote": "双臂与头部高速电锯撕裂，饮血即无限再生",
    "setName": "武器人·电锯恶魔",
    "basicAttackTags": [
      "物理"
    ],
    "stats": {
      "atk": 8.6,
      "def": 8.3,
      "hp": 140,
      "spd": 3.45,
      "sta": 90,
      "tec": 74,
      "hax": 42,
      "res": 72
    },
    "traits": [
      {
        "name": "拉环饮血再生",
        "type": "常驻被动",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T3",
        "staCost": 0,
        "cd": 0,
        "desc": "武器人永动体质，每回合回复 8% 生命并减伤 14%",
        "evidence": "只要体内有血且拉响拉环即可从濒死重伤复活",
        "effect": {
          "kind": "regen",
          "healPct": 0.08,
          "dmgReducePct": 0.14
        }
      },
      {
        "name": "脑洞狂锯·乱刃绞杀",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T3",
        "staCost": 16,
        "cd": 2,
        "desc": "无视痛觉以电锯疯狂劈砍，造成 1.65 倍伤害并无视 0.25 对数防御",
        "evidence": "正面劈碎蝙蝠恶魔、武士刀与多只大型恶魔",
        "effect": {
          "kind": "damage",
          "mult": 1.65,
          "ignoreDefL": 0.25,
          "critBonus": 0.18
        }
      }
    ]
  },
  {
    "id": "quanxi_bow_hybrid",
    "name": "光熙（弓之武器人）",
    "work": "电锯人（公安对魔特异4课）",
    "tier": "T3",
    "isHuman": false,
    "tierEvidence": "人类历史上首位恶魔猎人兼弓之武器人，百货大楼一战瞬间斩杀数十人偶与魔人，处于爆街高速级（8-B）",
    "dcNote": "超高速拔刀瞬斩与箭矢齐射",
    "setName": "首位恶魔猎人·弓之武器人",
    "basicAttackTags": [
      "物理"
    ],
    "stats": {
      "atk": 9.85,
      "def": 9.45,
      "hp": 132,
      "spd": 4.1,
      "sta": 90,
      "tec": 92,
      "hax": 45,
      "res": 78
    },
    "traits": [
      {
        "name": "超音速闪身回避",
        "type": "常驻被动",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T3",
        "staCost": 0,
        "cd": 0,
        "desc": "极致体术速度带来 30% 额外闪避",
        "evidence": "在电次与吉田博文反应前瞬间穿过整条走廊",
        "effect": {
          "kind": "dodge",
          "dodgeBonus": 0.22
        }
      },
      {
        "name": "弩箭暴雨·瞬斩",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "范围洗地",
        "powerTier": "T3",
        "staCost": 18,
        "cd": 2,
        "desc": "解放弓之武器人形态齐射高穿箭雨并瞬身斩击，造成 1.68 倍伤害与 22% 暴击",
        "evidence": "一瞬斩断整条街区范围内的大量目标",
        "effect": {
          "kind": "damage",
          "mult": 1.55,
          "ignoreDefL": 0.2,
          "critBonus": 0.22
        }
      }
    ]
  },
  {
    "id": "reze_bomb_devil",
    "name": "蕾塞（炸弹恶魔）",
    "work": "电锯人（公安对魔特异4课）",
    "tier": "T3",
    "isHuman": false,
    "tierEvidence": "炸弹恶魔武器人，爆破威力覆盖多栋建筑并可利用爆炸反推高速空战，稳居爆街级（8-B）",
    "dcNote": "大范围连环爆破与局部肢体自爆再生",
    "setName": "武器人·炸弹恶魔",
    "basicAttackTags": [
      "物理",
      "能量/气"
    ],
    "stats": {
      "atk": 9.8,
      "def": 9.35,
      "hp": 132,
      "spd": 3.9,
      "sta": 88,
      "tec": 82,
      "hax": 48,
      "res": 74
    },
    "traits": [
      {
        "name": "爆破推进与武器人再生",
        "type": "常驻被动",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T3",
        "staCost": 0,
        "cd": 0,
        "desc": "高速爆炸机动减伤 12% 并每回合回复 7% 生命",
        "evidence": "拔下脖子拉环即可引爆全身并重新再生躯干",
        "effect": {
          "kind": "regen",
          "healPct": 0.07,
          "dmgReducePct": 0.12
        }
      },
      {
        "name": "连环爆轰·超新星",
        "type": "主动招式",
        "tags": [
          "能量/气",
          "物理"
        ],
        "attackForm": "范围洗地",
        "powerTier": "T3",
        "staCost": 18,
        "cd": 2,
        "desc": "引爆高密度连环炸药覆盖战场，造成 1.72 倍穿防伤害",
        "evidence": "在台风恶魔掩护下炸毁大片市区建筑与公安大楼",
        "effect": {
          "kind": "damage",
          "mult": 1.68,
          "ignoreDefL": 0.23,
          "critBonus": 0.16
        }
      }
    ]
  },
  {
    "id": "makima_control_devil",
    "name": "玛奇玛（支配恶魔）",
    "work": "电锯人（公安对魔特异4课）",
    "tier": "T4",
    "isHuman": false,
    "tierEvidence": "四骑士之一支配恶魔，常规体术与“Bang”声波炮处爆街级（8-B），核心强在国民替死契约与支配压制",
    "dcNote": "指枪“Bang”高穿透冲击与日本国民替死无限容错",
    "setName": "四骑士·支配恶魔",
    "basicAttackTags": [
      "物理",
      "因果/概念"
    ],
    "stats": {
      "atk": 11.18,
      "def": 10.35,
      "hp": 100,
      "spd": 4.15,
      "sta": 92,
      "tec": 90,
      "hax": 92,
      "res": 86
    },
    "traits": [
      {
        "name": "内阁总理大臣替死契约",
        "type": "常驻被动",
        "tags": [
          "因果/概念"
        ],
        "attackForm": "无",
        "powerTier": "T5",
        "staCost": 0,
        "cd": 0,
        "desc": "将自身受到的致命伤转移为随机日本国民的疾病/事故，最多 2 次满血复活",
        "evidence": "即使被枪弹或电锯击碎也能立即契约转移复活",
        "effect": {
          "kind": "revive",
          "uses": 2,
          "healRatio": 0.72,
          "grantEvade": false
        }
      },
      {
        "name": "支配锁链·绝对臣服",
        "type": "领域结界",
        "tags": [
          "因果/概念",
          "精神/灵魂"
        ],
        "attackForm": "范围洗地",
        "powerTier": "T4",
        "staCost": 22,
        "cd": 4,
        "desc": "对低于自身位格或判定胜出的目标展开支配领域 2 回合，眩晕敌方 1 回合",
        "evidence": "凭借支配权能强行操控恶魔与武器人军团",
        "effect": {
          "kind": "domain",
          "duration": 2,
          "stunRounds": 1,
          "atkBonusL": 0.2
        }
      },
      {
        "name": "指枪“Bang”",
        "type": "主动招式",
        "tags": [
          "物理",
          "异能/术式"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T4",
        "staCost": 18,
        "cd": 2,
        "desc": "无视护甲直接打出高密度冲击波，造成 1.68 倍伤害并无视 0.28 防御",
        "evidence": "一发指枪轰杀帕瓦并将黑锯波奇塔击飞至近地轨道",
        "effect": {
          "kind": "damage",
          "mult": 1.56,
          "ignoreDefL": 0.24,
          "critBonus": 0.16
        }
      }
    ]
  },
  {
    "id": "gun_devil_wangba",
    "name": "枪之恶魔（20%肉体·汪吧版）",
    "work": "电锯人（公安对魔特异4课）",
    "tier": "T2",
    "isHuman": false,
    "tierEvidence": "按汪吧极严低估梗口径：20% 肉体被按常规物理枪械拆解，缺乏神秘度与破防能力，甚至打不过二级咒灵（T2 爆墙级）",
    "dcNote": "无神秘度的常规物理弹雨，遇到超自然护甲与爆墙肉体即刮痧",
    "setName": "枪声恐惧·20%降临（汪吧版）",
    "basicAttackTags": [
      "物理"
    ],
    "stats": {
      "atk": 7.25,
      "def": 6.3,
      "hp": 120,
      "spd": 3.4,
      "sta": 78,
      "tec": 72,
      "hax": 25,
      "res": 55
    },
    "traits": [
      {
        "name": "高速飞行弹道",
        "type": "常驻被动",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T2",
        "staCost": 0,
        "cd": 0,
        "desc": "高速移动带来 14% 闪避",
        "evidence": "高速掠过空中规避部分反击",
        "effect": {
          "kind": "dodge",
          "dodgeBonus": 0.14
        }
      },
      {
        "name": "常规物理大扫射",
        "type": "主动招式",
        "tags": [
          "物理"
        ],
        "attackForm": "范围洗地",
        "powerTier": "T2",
        "staCost": 18,
        "cd": 3,
        "desc": "倾泻无破防属性的普通物理弹幕，造成 1.35 倍伤害",
        "evidence": "汪吧调侃“连二级咒灵防御都打不穿的普通子弹”",
        "effect": {
          "kind": "damage",
          "mult": 1.55,
          "ignoreDefL": 0.4,
          "critBonus": 0.08
        }
      }
    ]
  },
  {
    "id": "shirai_kuroko",
    "name": "白井黑子",
    "work": "某科学的超电磁炮",
    "tier": "T1",
    "isHuman": true,
    "tierEvidence": "学园都市 Level 4 空间移动能力者，肉身仅为受过风纪委员训练的女初中生（9-C），依赖空间传送钢针无视外甲",
    "dcNote": "11格空间移动瞬间绕后与钢针内部传送穿刺",
    "setName": "第177支部·空间移动",
    "basicAttackTags": [
      "物理",
      "时空"
    ],
    "stats": {
      "atk": 3.78,
      "def": 2.95,
      "hp": 94,
      "spd": 2.3,
      "sta": 82,
      "tec": 78,
      "hax": 68,
      "res": 64
    },
    "traits": [
      {
        "name": "瞬移规避",
        "type": "常驻被动",
        "tags": [
          "时空"
        ],
        "attackForm": "无",
        "powerTier": "T2",
        "staCost": 0,
        "cd": 0,
        "desc": "利用空间移动瞬间脱离攻击轨迹，获得 32% 额外闪避",
        "evidence": "在战斗中高频瞬移拉扯并规避常规射击",
        "effect": {
          "kind": "dodge",
          "dodgeBonus": 0.32
        }
      },
      {
        "name": "空间传送钢针",
        "type": "主动招式",
        "tags": [
          "时空",
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T2",
        "staCost": 14,
        "cd": 2,
        "desc": "将金属箭矢直接传送至目标防具内侧，造成 1.5 倍高穿防伤害",
        "evidence": "无视外部装甲直接固定目标或贯穿要害",
        "effect": {
          "kind": "damage",
          "mult": 1.5,
          "ignoreDefL": 0.55,
          "critBonus": 0.18
        }
      }
    ]
  },
  {
    "id": "accelerator_early",
    "name": "一方通行（前期矢量反射版）",
    "work": "魔法禁书目录",
    "tier": "T4",
    "isHuman": true,
    "tierEvidence": "学园都市第一位 Level 5（黑翼前常态压级至 V1 T4 上限，实际等离子与风压已触及 T5 爆城门槛）",
    "dcNote": "矢量操作逆转血液/风压轰炸与被动矢量反射",
    "setName": "学园都市第一位·矢量操作",
    "basicAttackTags": [
      "异能/术式"
    ],
    "stats": {
      "atk": 11.25,
      "def": 2.9,
      "hp": 96,
      "spd": 4.3,
      "sta": 88,
      "tec": 88,
      "hax": 96,
      "res": 84
    },
    "traits": [
      {
        "name": "矢量反射（不可侵上位）",
        "type": "常驻被动",
        "tags": [
          "异能/术式"
        ],
        "attackForm": "无",
        "powerTier": "T5",
        "staCost": 0,
        "cd": 0,
        "desc": "不可侵上位防御：无时空/概念突破且未超上限时，伤害强制归0并将 100% 伤害反射给攻击者",
        "evidence": "常驻矢量反射屏障，但可被幻想杀手等直接抹消",
        "effect": {
          "kind": "invincible",
          "bypassTags": [
            "时空",
            "因果/概念"
          ],
          "reflectRatio": 1
        }
      },
      {
        "name": "矢量操控·绝对护壁",
        "type": "常驻被动",
        "tags": [
          "异能/术式"
        ],
        "attackForm": "无",
        "powerTier": "T4",
        "staCost": 0,
        "cd": 0,
        "desc": "以矢量力场替代脆弱肉体承受冲击，提供 +8.20 等效防御与 25% 减伤；若矢量能力被抹消则裸露人类肉体",
        "evidence": "本体肉体强度极低，全靠矢量操控维持T4级防御",
        "effect": {
          "kind": "shield",
          "defBonusL": 8.2,
          "dmgReducePct": 0.25
        }
      },
      {
        "name": "高能等离子·矢量爆破",
        "type": "主动招式",
        "tags": [
          "能量/气",
          "异能/术式"
        ],
        "attackForm": "无",
        "powerTier": "T4",
        "staCost": 22,
        "cd": 2,
        "desc": "压缩大气形成高能等离子体轰击对手，造成 1.72 倍伤害并无视 0.28 DEF",
        "evidence": "前期一方通行招牌大范围高杀伤招式",
        "effect": {
          "kind": "damage",
          "mult": 1.72,
          "ignoreDefL": 0.28,
          "critBonus": 0.18
        }
      }
    ]
  },
  {
    "id": "mugino_shizuri",
    "name": "麦野沉利（原子崩坏）",
    "work": "某科学的超电磁炮",
    "tier": "T4",
    "isHuman": true,
    "tierEvidence": "学园都市第四位 Level 5，极高出力的电子射线“原子崩坏”具备对标超电磁炮的街区级破坏力（8-B）",
    "dcNote": "高穿透原子崩坏射线齐射与体晶爆发",
    "setName": "学园都市第四位·原子崩坏",
    "basicAttackTags": [
      "能量/气"
    ],
    "stats": {
      "atk": 10.95,
      "def": 10.35,
      "hp": 96,
      "spd": 3.8,
      "sta": 86,
      "tec": 80,
      "hax": 64,
      "res": 74
    },
    "traits": [
      {
        "name": "粒子护盾扩散",
        "type": "常驻被动",
        "tags": [
          "能量/气"
        ],
        "attackForm": "无",
        "powerTier": "T4",
        "staCost": 0,
        "cd": 0,
        "desc": "以电子射线构筑防御弹幕，等效防御 +0.25 对数且减伤 18%",
        "evidence": "用未定型电子束抵消来袭的物理与能量弹道",
        "effect": {
          "kind": "shield",
          "defBonusL": 0.45,
          "dmgReducePct": 0.22
        }
      },
      {
        "name": "原子崩坏（Meltdowner）",
        "type": "主动招式",
        "tags": [
          "能量/气"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T4",
        "staCost": 18,
        "cd": 2,
        "desc": "发射处于波粒二象性暧昧状态的死光束，造成 1.7 倍伤害并无视 0.3 对数防御",
        "evidence": "正面击穿御坂美琴铁砂防御并蒸发整排建筑结构",
        "effect": {
          "kind": "damage",
          "mult": 1.7,
          "ignoreDefL": 0.3,
          "critBonus": 0.18
        }
      }
    ]
  },
  {
    "id": "kanzaki_kaori",
    "name": "神裂火织（圣人·唯闪）",
    "work": "魔法禁书目录",
    "tier": "T4",
    "isHuman": true,
    "tierEvidence": "全球仅二十人的“圣人”之一，超高速体术、七闪钢丝阵与一闪斩断大天使躯体的“唯闪”稳居爆街级（8-B）",
    "dcNote": "七闪切割阵与唯闪超高速拔刀斩",
    "setName": "英国清教·圣人唯闪",
    "basicAttackTags": [
      "物理",
      "异能/术式"
    ],
    "stats": {
      "atk": 11.12,
      "def": 10.88,
      "hp": 138,
      "spd": 4.45,
      "sta": 88,
      "tec": 90,
      "hax": 62,
      "res": 82
    },
    "traits": [
      {
        "name": "圣人身体能力",
        "type": "常驻被动",
        "tags": [
          "物理"
        ],
        "attackForm": "无",
        "powerTier": "T4",
        "staCost": 0,
        "cd": 0,
        "desc": "圣人级超常反应与韧性，触发 30% 预判闪避",
        "evidence": "以肉身正面追击超音速移动目标并从容格挡",
        "effect": {
          "kind": "precognition",
          "preDodgeRate": 0.3,
          "interruptBlitz": false
        }
      },
      {
        "name": "七闪·唯闪",
        "type": "主动招式",
        "tags": [
          "物理",
          "异能/术式"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T4",
        "staCost": 19,
        "cd": 2,
        "desc": "七根钢丝封锁退路后挥出必杀拔刀斩，造成 1.72 倍伤害并无视 0.28 防御",
        "evidence": "正面一刀斩裂神之力大天使与重装魔法阵",
        "effect": {
          "kind": "damage",
          "mult": 1.72,
          "ignoreDefL": 0.28,
          "critBonus": 0.2
        }
      }
    ]
  },
  {
    "id": "sogiita_gunha",
    "name": "削板军霸（超厉害拳·根性）",
    "work": "某科学的超电磁炮",
    "tier": "T4",
    "isHuman": true,
    "tierEvidence": "学园都市第七位原石 Level 5，神秘“根性”使其硬接超电磁炮并打出音速两倍以上念动炮弹，居于爆街级（8-B）",
    "dcNote": "念动炮弹高爆发重拳与超强根性抗击打",
    "setName": "原石第七位·根性",
    "basicAttackTags": [
      "物理",
      "能量/气"
    ],
    "stats": {
      "atk": 10.88,
      "def": 10.85,
      "hp": 144,
      "spd": 4.15,
      "sta": 92,
      "tec": 74,
      "hax": 64,
      "res": 84
    },
    "traits": [
      {
        "name": "莫名其妙的根性",
        "type": "常驻被动",
        "tags": [
          "物理",
          "异能/术式"
        ],
        "attackForm": "无",
        "powerTier": "T4",
        "staCost": 0,
        "cd": 0,
        "desc": "强行靠气势抵消异常与伤势，每回合回复 8% 生命并减伤 18%",
        "evidence": "被御坂美琴超电磁炮直击后仅靠一声怒吼恢复如初",
        "effect": {
          "kind": "regen",
          "healPct": 0.08,
          "dmgReducePct": 0.18
        }
      },
      {
        "name": "超厉害拳（Amazing Punch）",
        "type": "主动招式",
        "tags": [
          "物理",
          "能量/气"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T4",
        "staCost": 18,
        "cd": 2,
        "desc": "伴随七彩烟雾轰出念动冲击波重拳，造成 1.7 倍穿防伤害",
        "evidence": "正面打爆超巨型结晶怪物与高速落雷",
        "effect": {
          "kind": "damage",
          "mult": 1.7,
          "ignoreDefL": 0.24,
          "critBonus": 0.18
        }
      }
    ]
  },
  {
    "id": "hp_harry_potter_t1",
    "name": "哈利·波特",
    "work": "哈利·波特",
    "tier": "T1",
    "isHuman": true,
    "tierEvidence": "霍格沃茨傲罗级巫师：肉身仅普通人类水准（DEF 2.8 脆皮），但魔杖拔枪快、缴械咒与呼神护卫具有强力对人/对灵体压制（9-C ~ 9-B）",
    "dcNote": "脆皮巫师身板，靠幻影显形规避与缴械咒封印对手核心技能",
    "setName": "哈利·波特魔法体系",
    "stats": {
      "atk": 3.85,
      "def": 3.15,
      "hp": 102,
      "spd": 2.25,
      "sta": 72,
      "tec": 76,
      "hax": 76,
      "res": 80
    },
    "traits": [
      {
        "name": "铁甲咒（Protego）与幻影显形",
        "type": "常驻被动",
        "tags": [
          "异能/术式"
        ],
        "effect": {
          "kind": "shield",
          "defBonusL": 0.35,
          "dmgReducePct": 0.2,
          "resistTags": [
            "异能/术式",
            "能量/气"
          ]
        },
        "staCost": 0,
        "cd": 0,
        "attackForm": "无",
        "powerTier": "T1"
      },
      {
        "name": "除你武器·神锋无影连击",
        "type": "主动招式",
        "tags": [
          "异能/术式"
        ],
        "effect": {
          "kind": "damage",
          "mult": 1.58,
          "ignoreDefL": 0.24,
          "critBonus": 0.16
        },
        "staCost": 16,
        "cd": 2,
        "attackForm": "聚能/穿透",
        "powerTier": "T1"
      }
    ]
  },
  {
    "id": "hp_voldemort_t2",
    "name": "伏地魔（汤姆·里德尔）",
    "work": "哈利·波特",
    "tier": "T2",
    "isHuman": true,
    "tierEvidence": "黑魔王（VSBW 8-C 下沿 / 9-A 魔法爆发，肉身仍为脆皮人类 DEF 4.6）：凭无声幻影显形、厉火咒与魂器复活支撑高上限，阿瓦达索命具备概念级即死威胁",
    "dcNote": "极度偏科玻璃大炮：低防肉身+魂器复活+厉火高穿甲+索命咒即死威慑",
    "setName": "哈利·波特魔法体系",
    "stats": {
      "atk": 6.25,
      "def": 5.05,
      "hp": 108,
      "spd": 2.7,
      "sta": 78,
      "tec": 86,
      "hax": 90,
      "res": 82
    },
    "traits": [
      {
        "name": "魂器不死之身",
        "type": "常驻被动",
        "tags": [
          "因果/概念",
          "精神/灵魂"
        ],
        "effect": {
          "kind": "revive",
          "uses": 1,
          "healRatio": 0.7,
          "grantEvade": false
        },
        "staCost": 0,
        "cd": 0,
        "attackForm": "无",
        "powerTier": "T2"
      },
      {
        "name": "阿瓦达索命（Avada Kedavra）",
        "type": "主动招式",
        "cooldown": 2,
        "tags": [
          "异能/术式",
          "因果/概念",
          "精神/灵魂"
        ],
        "effect": {
          "kind": "instant_kill",
          "haxScale": 1.08
        },
        "staCost": 24,
        "cd": 4,
        "attackForm": "无",
        "powerTier": "T2"
      },
      {
        "name": "厉火咒（Fiendfyre）",
        "type": "主动招式",
        "cooldown": 1,
        "tags": [
          "异能/术式",
          "能量/气"
        ],
        "effect": {
          "kind": "damage",
          "mult": 1.65,
          "ignoreDefL": 0.28,
          "antiHealRounds": 2
        },
        "staCost": 18,
        "cd": 2,
        "attackForm": "范围洗地",
        "powerTier": "T2"
      }
    ]
  },
  {
    "id": "hp_dumbledore_t3",
    "name": "阿不思·邓布利多",
    "work": "哈利·波特",
    "tier": "T3",
    "isHuman": true,
    "tierEvidence": "史上最伟大白巫师兼老魔杖持有者（魔法输出达 T3 爆楼级 8-C）：本体为高龄巫师（基础 DEF 6.8 偏低），全靠顶级铁甲咒护盾、高超变形术与烈焰风暴支撑正面战力",
    "dcNote": "脆皮高龄肉身+高额铁甲护盾+老魔杖高穿防烈焰爆发",
    "setName": "哈利·波特魔法体系",
    "stats": {
      "atk": 9.55,
      "def": 8.1,
      "hp": 96,
      "spd": 3.35,
      "sta": 78,
      "tec": 95,
      "hax": 90,
      "res": 88
    },
    "traits": [
      {
        "name": "老魔杖·顶级铁甲咒（Protego）",
        "type": "常驻被动",
        "tags": [
          "异能/术式"
        ],
        "effect": {
          "kind": "shield",
          "defBonusL": 0.9,
          "dmgReducePct": 0.25,
          "resistTags": [
            "异能/术式",
            "能量/气",
            "精神/灵魂"
          ]
        },
        "attackForm": "无",
        "powerTier": "T3"
      },
      {
        "name": "幽冥烈焰风暴（Firestorm）",
        "type": "主动招式",
        "cooldown": 1,
        "tags": [
          "异能/术式",
          "能量/气"
        ],
        "effect": {
          "kind": "damage",
          "mult": 1.68,
          "ignoreDefL": 0.28,
          "critBonus": 0.16
        },
        "attackForm": "范围洗地",
        "powerTier": "T3"
      }
    ]
  }
];
})(typeof window !== 'undefined' ? window : globalThis);
