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
      "tec": 30,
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
      "atk": 1.9,
      "def": 1.9,
      "hp": 95,
      "spd": 0.9,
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
      "tec": 72,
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
        "powerTier": "T6",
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
          "tecPerRound": 4,
          "immuneMental": true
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
      "def": 1.6,
      "hp": 65,
      "spd": 0.8,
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
      "atk": 2.8,
      "def": 2.6,
      "hp": 110,
      "spd": 2.5,
      "sta": 78,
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
        "desc": "免疫并驱散敌方带有 [能量/气]、[异能/术式]、[时空] 标签的攻击、护盾与领域（对纯物理无效）",
        "evidence": "寄宿于右手的异能抹消之力，触碰即可将超自然现象归零",
        "effect": {
          "kind": "nullify",
          "nullifyTags": [
            "能量/气",
            "异能/术式",
            "时空"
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
        "desc": "长期与异能者搏杀练就的无意识肌肉规避，无视速度差触发 55% 预判闪避并打断敌方连击",
        "evidence": "可凭直觉提前规避超高速异能投射物",
        "effect": {
          "kind": "precognition",
          "preDodgeRate": 0.55,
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
      "atk": 3.6,
      "def": 3.1,
      "hp": 105,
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
      "atk": 3.4,
      "def": 3.2,
      "hp": 110,
      "spd": 2.7,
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
      "atk": 3.3,
      "def": 3.8,
      "hp": 150,
      "spd": 1.6,
      "sta": 80,
      "tec": 65,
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
          "healRatio": 0.45,
          "grantEvade": false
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
          "mult": 1.35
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
      "atk": 3.8,
      "def": 3.9,
      "hp": 120,
      "spd": 2.5,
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
          "tecPerRound": 6,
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
          "mult": 1.5,
          "spdDebuff": 0.3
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
      "atk": 4.1,
      "def": 4,
      "hp": 135,
      "spd": 2.2,
      "sta": 88,
      "tec": 86,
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
          "mult": 1.85,
          "critBonus": 0.25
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
      "atk": 5.2,
      "def": 5.4,
      "hp": 130,
      "spd": 1.9,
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
          "defBonusL": 0.6,
          "dmgReducePct": 0.35,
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
      "atk": 5.8,
      "def": 4.8,
      "hp": 105,
      "spd": 2.4,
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
      "atk": 5.5,
      "def": 6.4,
      "hp": 165,
      "spd": 1.1,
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
          "mult": 1.45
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
      "atk": 6.2,
      "def": 5.9,
      "hp": 115,
      "spd": 3,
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
          "preDodgeRate": 0.5,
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
          "spdDebuff": 0.45
        }
      }
    ]
  },
  {
    "id": "kujo_jotaro",
    "name": "空条承太郎",
    "work": "JOJO的奇妙冒险",
    "tier": "T2",
    "isHuman": true,
    "tierEvidence": "白金之星具备粉碎巨石与金刚石牙齿的爆墙顶峰近战 AP，并掌握 5 秒时停",
    "dcNote": "2 米射程内极高密度欧拉连打，本体较脆",
    "setName": "白金之星",
    "stats": {
      "atk": 7,
      "def": 5.8,
      "hp": 85,
      "spd": 3.5,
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
      "atk": 5.6,
      "def": 5.2,
      "hp": 95,
      "spd": 2.6,
      "sta": 80,
      "tec": 84,
      "hax": 86,
      "res": 72
    },
    "traits": [
      {
        "name": "DISC 抽取",
        "type": "主动招式",
        "tags": [
          "异能/术式",
          "精神/灵魂"
        ],
        "attackForm": "无",
        "powerTier": "T3",
        "staCost": 20,
        "cd": 3,
        "desc": "检定 HAX vs RES，将敌方 1 个主动招式抽成光盘封印 3 回合",
        "evidence": "将目标的替身能力与记忆实体化为光盘强行剥离",
        "effect": {
          "kind": "seal",
          "sealRounds": 3
        }
      },
      {
        "name": "溶解幻觉酸液",
        "type": "主动招式",
        "tags": [
          "异能/术式"
        ],
        "attackForm": "范围洗地",
        "powerTier": "T2",
        "staCost": 16,
        "cd": 3,
        "desc": "散布酸液造成 1.25 倍伤害并附加每回合 12 点持续毒伤",
        "evidence": "分泌白色粘液令目标陷入幻觉并缓慢溶解",
        "effect": {
          "kind": "damage",
          "mult": 1.25,
          "dotDamage": 12
        }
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
      "atk": 6.8,
      "def": 6.5,
      "hp": 130,
      "spd": 2.8,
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
          "defBonusL": 0.4,
          "dmgReducePct": 0.35,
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
      "atk": 9.2,
      "def": 9,
      "hp": 140,
      "spd": 3.4,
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
      "atk": 8.4,
      "def": 8,
      "hp": 105,
      "spd": 5.5,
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
        "cd": 4,
        "desc": "绕过大脑直接以电流驱动肌肉：速度 +0.8、攻击 +0.35，持续 3 回合",
        "evidence": "以近乎雷电的反应速度单方面连续压制尤匹",
        "effect": {
          "kind": "transform",
          "atkDeltaL": 0.35,
          "defDeltaL": 0.15,
          "spdDeltaV": 0.8,
          "duration": 3,
          "triggerHpBelow": 0.9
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
      "atk": 9.1,
      "def": 8.6,
      "hp": 180,
      "spd": 3.8,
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
      "atk": 9.3,
      "def": 4.2,
      "hp": 95,
      "spd": 2.9,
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
          "defBonusL": 4.2,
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
    "name": "乔鲁诺·乔巴拿（镇魂曲）",
    "work": "JOJO的奇妙冒险",
    "tier": "T3",
    "isHuman": true,
    "tierEvidence": "黄金体验镇魂曲具备爆楼级弹指破坏力，核心为将敌方攻击意志归零的因果律反制",
    "dcNote": "单体因果归零反制与生命能量射线",
    "setName": "黄金体验镇魂曲",
    "stats": {
      "atk": 8.6,
      "def": 8.2,
      "hp": 100,
      "spd": 3.4,
      "sta": 88,
      "tec": 86,
      "hax": 96,
      "res": 90
    },
    "traits": [
      {
        "name": "黄金体验镇魂曲·动作归零",
        "type": "常驻被动",
        "tags": [
          "因果/概念"
        ],
        "attackForm": "无",
        "powerTier": "T4",
        "staCost": 12,
        "cd": 2,
        "desc": "街区及以下敌方发动进攻时，将其本次行动强制归零并反击（受跨量级压制）",
        "evidence": "将对手的攻击意志与动作归于“零”的因果律反制",
        "effect": {
          "kind": "zero_return",
          "counterMult": 0.85
        }
      },
      {
        "name": "生命能量弹射",
        "type": "主动招式",
        "tags": [
          "异能/术式",
          "物理"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T3",
        "staCost": 16,
        "cd": 2,
        "desc": "指尖弹出碎石光束洞穿目标，造成 1.6 倍伤害并无视 0.3 防御",
        "evidence": "随手一弹便击穿敌手手掌并炸毁后方大型石柱",
        "effect": {
          "kind": "damage",
          "mult": 1.6,
          "ignoreDefL": 0.3
        }
      }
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
      "atk": 9.6,
      "def": 8.6,
      "hp": 110,
      "spd": 4.1,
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
    "tier": "T3",
    "isHuman": true,
    "tierEvidence": "零咒力天与咒缚肉体巅峰，纯物理力量与极速足以碾压特级咒灵，天逆鉾可强制解除术式",
    "dcNote": "纯物理爆发与特级咒具切换",
    "setName": "天与咒缚",
    "stats": {
      "atk": 9.4,
      "def": 9.1,
      "hp": 125,
      "spd": 4,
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
      "atk": 11.2,
      "def": 10.9,
      "hp": 125,
      "spd": 4.2,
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
        "desc": "无 [时空]/[因果/概念] 穿透、非领域必中且攻方未高出自身 1 个大级（ΔL < 1.0）时，伤害强制归 0 且不触发命中特效",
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
        "name": "术式反转·赫",
        "type": "主动招式",
        "tags": [
          "异能/术式",
          "能量/气"
        ],
        "attackForm": "聚能/穿透",
        "powerTier": "T4",
        "staCost": 16,
        "cd": 2,
        "desc": "高密度斥力冲击，造成 1.25 倍伤害，弥补茈冷却期的输出真空",
        "evidence": "反转术式驱动无下限释放高密度斥力弹轰飞目标",
        "effect": {
          "kind": "damage",
          "mult": 1.25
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
        "evidence": "六眼极低消耗常驻运转反转术式维持大脑与肉体巅峰状态",
        "effect": {
          "kind": "regen",
          "healPct": 0.1,
          "dmgReducePct": 0.15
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
      "atk": 11.2,
      "def": 11,
      "hp": 125,
      "spd": 4.1,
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
        "desc": "开放式必中领域持续 2 回合，攻击对数 +0.25，每回合造成 0.65 倍必中斩击，结束时引爆 1.35 倍范围斩击",
        "evidence": "半径 200 米内对一切有咒力与无咒力物体降下必中斩击雨",
        "effect": {
          "kind": "domain",
          "duration": 2,
          "stunRounds": 0,
          "guaranteedHit": true,
          "atkBonusL": 0.25,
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
        "desc": "连同空间一并斩断，造成 1.45 倍伤害并无视 0.2 对数防御（[时空]标签必穿不可侵）",
        "evidence": "扩展术式对象至空间本身，正面突破不可侵防线",
        "effect": {
          "kind": "damage",
          "mult": 1.45,
          "ignoreDefL": 0.2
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
          "healPct": 0.1,
          "dmgReducePct": 0.15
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
      "atk": 10.9,
      "def": 3,
      "hp": 95,
      "spd": 4.6,
      "sta": 88,
      "tec": 84,
      "hax": 78,
      "res": 76
    },
    "traits": [
      {
        "name": "电磁铁砂护盾",
        "type": "常驻被动",
        "tags": [
          "异能/术式",
          "能量/气"
        ],
        "attackForm": "无",
        "powerTier": "T4",
        "staCost": 0,
        "cd": 0,
        "desc": "操控电磁力与铁砂形成全向防护，等效防御对数 +7.7 并减免 30% 物理与能量伤害",
        "evidence": "常驻电磁屏障与铁砂防御可偏转高速炮击与金属武器",
        "effect": {
          "kind": "shield",
          "defBonusL": 7.7,
          "dmgReducePct": 0.3,
          "resistTags": [
            "物理",
            "能量/气"
          ]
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
        "staCost": 22,
        "cd": 2,
        "desc": "以 3 倍音速发射电磁硬币，造成 1.6 倍伤害并无视 0.3 防御",
        "evidence": "瞬间击穿厚重装甲与大型建筑墙体的招牌贯穿炮击",
        "effect": {
          "kind": "damage",
          "mult": 1.6,
          "ignoreDefL": 0.3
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
        "staCost": 24,
        "cd": 3,
        "desc": "引动云层十亿伏特落雷洗地，造成 1.9 倍范围伤害并有 35% 概率眩晕",
        "evidence": "直接召唤自然雷暴覆盖整片街区战场",
        "effect": {
          "kind": "damage",
          "mult": 1.9,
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
      "atk": 11.3,
      "def": 11,
      "hp": 130,
      "spd": 3.6,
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
      "atk": 11.1,
      "def": 10.7,
      "hp": 120,
      "spd": 3.8,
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
          "mult": 2.2,
          "antiHealRounds": 2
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
      "atk": 10.9,
      "def": 10.8,
      "hp": 90,
      "spd": 4,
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
  }
];
})(typeof window !== 'undefined' ? window : globalThis);
