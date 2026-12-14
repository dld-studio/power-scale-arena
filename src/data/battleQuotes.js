(function (global) {
  'use strict';

  const NS = (global.PowerScale = global.PowerScale || {});
  NS.QUOTES = {
  "normal_hit": [
    "{attacker}一记{skill}结结实实糊在{defender}脸上，{dmg}点伤害，血条开始说话了。",
    "{skill}撕裂空气命中{defender}，{attacker}这波不装了，实打实抠下{dmg}点血。",
    "别整那些花里胡哨的，{attacker}一发{skill}就是干，{defender}掉血{dmg}点。",
    "{attacker}抬手{skill}正中{defender}要害，{dmg}点伤害落袋，这就是硬实力。",
    "{defender}没防住！{attacker}的{skill}打了个满额，{dmg}点血就这么没了。",
    "拳拳到肉没得洗，{attacker}一招{skill}砸出{dmg}点伤害，{defender}破防了。",
    "{skill}稳稳命中，{attacker}手法拉满，{defender}老老实实吃下{dmg}点伤害。",
    "没有机制没有特效，{attacker}就靠一记{skill}，从{defender}身上啃下{dmg}点。",
    "{attacker}抓住破绽甩出{skill}，{defender}避无可避，{dmg}点伤害清清楚楚。",
    "这一下{attacker}没留手，{skill}精准命中{defender}，血条应声少了{dmg}点。"
  ],
  "scratch_1": [
    "{attacker}的{skill}刮过{defender}一身，叮！保底{dmg}点，刮痧师傅实锤。",
    "好家伙，{attacker}抡圆了放{skill}，{defender}就掉{dmg}滴，这是给对面挠痒呢？",
    "{skill}全中，伤害{dmg}点，{attacker}这波输出纯纯给{defender}做按摩。",
    "{defender}纹丝不动，{attacker}一记{skill}只磨出{dmg}点血，破防的是自己。",
    "叠了半天盒子，{attacker}的{skill}打{defender}身上就{dmg}点，砖飞都飞不动。",
    "{attacker}憋个大招收尾，{skill}就蹭了{dmg}点，{defender}：就这？",
    "{skill}糊上去跟挠痒似的，{defender}血条抖都没抖，{dmg}点意思一下。",
    "B格拉满的{attacker}，一发{skill}刮出{dmg}点，{defender}毫无察觉。",
    "{attacker}疯狂输出，{defender}岿然不动，{skill}结算{dmg}点，纯纯刮痧。",
    "这场面太熟悉了，{attacker}的{skill}刮{defender}就{dmg}点，坐牢的是自己。"
  ],
  "invincible_zero": [
    "{defender}展开【不可侵】，{attacker}的{skill}轰上去——{dmg}？不，是0。",
    "攻击无效！{attacker}一记{skill}撞上{defender}的绝对防御，伤害强制归零。",
    "别挣扎了，{defender}位格拉满，{attacker}的{skill}再猛也是{dmg}变0。",
    "{skill}呼啸而至，{defender}连衣角都没沾到，【不可侵】直接把伤害抹成0。",
    "{attacker}全力一击，{defender}纹丝不动，{skill}结算0点，这就叫量级压制。",
    "领域展开，万法不侵，{attacker}的{skill}打在{defender}身上跟打空气一样。",
    "{defender}：你的攻击很帅，但没用。{skill}归0，{attacker}当场破防。",
    "再高的数值也白搭，{defender}开了【不可侵】，{attacker}的{skill}直接归零。",
    "{skill}炸开的瞬间被{defender}一口吞掉，伤害0点，这就是位格差距。",
    "{attacker}信心满满甩出{skill}，结果{defender}毫发无伤，0点，尬住。"
  ],
  "crit_hit": [
    "技巧拉满！{attacker}一记{skill}暴击，{dmg}点伤害，{defender}直接傻眼。",
    "抓住了！{attacker}精准命中要害，{skill}暴击×1.5，{defender}血条蒸发。",
    "这一下是暴击！{attacker}的{skill}打出{dmg}点，{defender}：我血呢？",
    "{attacker}读招成功，{skill}狠狠咬中{defender}，暴击{dmg}点，教科书级别。",
    "手法怪登场！{attacker}一发{skill}暴击{dmg}点，{defender}还没反应过来。",
    "完美时机！{skill}触发1.5倍暴击，{attacker}从{defender}身上薅走{dmg}点。",
    "{defender}露出一丝破绽，{attacker}的{skill}立刻暴击，{dmg}点，逮住了。",
    "不是数值高，是手法狠，{attacker}一记{skill}暴击{dmg}点打穿{defender}。",
    "暴击！{skill}在{attacker}手里打出{dmg}点，{defender}这波是真的被读透了。",
    "{attacker}蓄力一击正中红心，{skill}暴击×1.5，{dmg}点伤害有点东西。"
  ],
  "overkill": [
    "【量级碾压·秒杀】！{attacker}一记{skill}落下，{defender}直接血条消失。",
    "根本不在一个宇宙！{attacker}抬手{skill}，{defender}连反应都没有就没了。",
    "纯纯量级碾压，{attacker}的{skill}只是挥挥手，{defender}当场灰飞烟灭。",
    "这叫什么？这叫降维打击！{skill}一出，{defender}连衣角都摸不到就没了。",
    "{defender}还在蓄力，{attacker}已经用{skill}把它秒了，位数差距就是这么残酷。",
    "别叠了，{attacker}一发{skill}直接秒杀，{defender}的盒子叠到天也没用。",
    "一击必杀！{skill}光芒闪过，{defender}血条空了，{attacker}连眼神都没变。",
    "量级碾压启动，{attacker}的{skill}根本不是攻击，是给{defender}判死刑。",
    "{attacker}动一根手指，{skill}落下，{defender}直接被秒，这就是绝对统治。",
    "力大砖飞的极致！{skill}轰出，{defender}连一合都没撑过，秒了，没得洗。"
  ],
  "speed_blitz": [
    "速度碾压！{attacker}一回合连打{hits}下，{defender}连影子都抓不到。",
    "太快了！{attacker}用{skill}连击{hits}次，{defender}根本摸不到衣角。",
    "残像都没了！{attacker}对着{defender}连糊{hits}下，快到解说都跟不上。",
    "{defender}还在原地，{attacker}已经用{skill}打完{hits}连，纯纯速度羞辱。",
    "一格时间打{hits}下，{attacker}的{skill}快成一道光，{defender}直接懵了。",
    "连打{hits}段！{attacker}速度拉满，{defender}连还手的机会都没有。",
    "{skill}接连命中{hits}次，{attacker}这是把{defender}当沙包了，太狠了。",
    "快到出残影，{attacker}一通{hits}连打，{defender}血条跟瀑布似的往下掉。",
    "速度位格碾压，{attacker}甩出{hits}段{skill}，{defender}：我人呢？",
    "{attacker}眨眼间连击{hits}下，{defender}连{skill}的影子都没看清就挨完打。"
  ],
  "dodge_miss": [
    "{defender}身形一晃，{attacker}的{skill}擦着衣角飞过，空了！",
    "太快了！{attacker}一记{skill}直取要害，{defender}侧身就躲，一丝没沾。",
    "{skill}呼啸而过，{defender}连头发都没动一下，{attacker}这波白给了。",
    "{defender}根本不接招，{attacker}的{skill}打了个寂寞，空气都尴尬了。",
    "慢了！{attacker}蓄了半天的{skill}，被{defender}一个走位轻松躲开。",
    "{skill}落空，{defender}早闪到十米开外，{attacker}对着空气陷入沉默。",
    "这速度差距，{attacker}的{skill}还没到，{defender}已经喝完茶回来了。",
    "{defender}脚底抹油，{attacker}一发{skill}结结实实打空，纯纯尬住。",
    "攻击再猛也得先摸到人，{skill}被{defender}轻描淡写闪开，白瞎了。",
    "{attacker}信心满满丢出{skill}，{defender}微微一笑就闪开，读得明明白白。"
  ],
  "nullify_break": [
    "{skill}启动！{attacker}一记{skill}抹消一切，{defender}的护盾碎成渣。",
    "再硬的防御也白搭，{attacker}的{skill}直接无视规则，打穿{defender}领域。",
    "位格压制！{skill}触碰到{defender}护盾的瞬间，整个领域被强行粉碎。",
    "{defender}的绝对防御呢？{attacker}一发{skill}抹得干干净净，当场破防。",
    "这就是天生的克星，{attacker}的{skill}专治各种不服，{defender}护盾秒碎。",
    "规则系能力对撞，{skill}赢麻了，{defender}苦心经营的领域一触即溃。",
    "别宣称无敌，{attacker}一记{skill}把{defender}的防线直接抹平，不讲道理。",
    "{skill}泛起微光，{defender}的护盾像纸一样被撕碎，{attacker}稳稳推进。",
    "{skill}发威，{defender}引以为傲的领域被{attacker}一击粉碎，太狠了。",
    "{attacker}抬手{skill}抹消异常，{defender}的所有防备瞬间归零，破防现场。"
  ],
  "tier_suppress": [
    "{attacker}的低位机制砸在{defender}身上，跟打棉花似的，直接被压制衰减。",
    "位格不够，机制再花也是白给，{skill}碰到{defender}就失效了。",
    "{attacker}掏出压箱底的{skill}，结果对{defender}毫无作用，量级差距摆在这。",
    "再精妙的机制也架不住量级碾压，{skill}打在{defender}身上直接哑火。",
    "{defender}站在高处看都不看一眼，{attacker}的{skill}连皮都没破就废了。",
    "这就是玄学对数值的绝望，{skill}被{defender}的量级硬生生压成{dmg}点。",
    "{attacker}以为找到破解法，谁料{skill}对{defender}完全无效，白忙活。",
    "低维机制撞上高维存在，{skill}连个水花都没溅起来，{defender}纹丝不动。",
    "{attacker}的{skill}再刁钻，也越不过{defender}的位格天堑，衰减到忽略不计。",
    "别迷信机制杀，{defender}量级往这一站，{attacker}的{skill}自动失效。"
  ]
};
})(typeof window !== 'undefined' ? window : globalThis);
