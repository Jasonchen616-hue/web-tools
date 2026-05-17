/**
 * 全站统一静态数据源（file:// 友好，全局对象）
 * 各页脚本优先读取 window.SITE_DB，缺失时使用脚本内兜底。
 */
(function () {
  window.SITE_DB = {
    siteNav: [
      { id: "home", label: "首页", href: "index.html" },
      { id: "games", label: "游戏库", href: "games.html" },
      { id: "beginner", label: "新手攻略", href: "category.html" },
      { id: "adv", label: "进阶攻略", href: "search.html?type=进阶" },
      { id: "hotnav", label: "热门攻略", href: "search.html?type=热门" },
      { id: "catnav", label: "攻略分类", href: "category.html" },
    ],

    categories: [
      { id: "c1", name: "新手入门", icon: "🌱" },
      { id: "c2", name: "资源采集", icon: "⛏" },
      { id: "c3", name: "建造/家园", icon: "🏠" },
      { id: "c4", name: "武器装备", icon: "⚔" },
      { id: "c5", name: "Boss打法", icon: "👹" },
      { id: "c6", name: "地图探索", icon: "🗺" },
      { id: "c7", name: "联机玩法", icon: "🤝" },
      { id: "c8", name: "MOD推荐", icon: "🔧" },
    ],

    games: [
      { id: "g1", name: "饥荒", types: ["生存", "多人联机"], description: "手绘风生存冒险，四季与理智管理是核心节奏。", guideCount: 128, heat: "高", href: "game.html?id=g1", coverTone: 28, genre: "生存 / 冒险", cover: "", coverAlt: "饥荒封面", coverSource: "" },
      { id: "g2", name: "方舟：生存进化", types: ["生存", "开放世界", "多人联机"], description: "驯养恐龙与科技树并进的大型沙盒生存。", guideCount: 210, heat: "极高", href: "game.html?id=g2", coverTone: 168, genre: "生存 / 恐龙", cover: "", coverAlt: "方舟：生存进化封面", coverSource: "" },
      { id: "g3", name: "生存战争", types: ["沙盒", "生存"], description: "方块世界生存与电路，偏硬核单机体验。", guideCount: 56, heat: "中", href: "game.html?id=g3", coverTone: 200, genre: "沙盒 / 生存", cover: "", coverAlt: "生存战争封面", coverSource: "" },
      { id: "g4", name: "森林", types: ["恐怖生存", "生存", "多人联机"], description: "洞穴探索与剧情推进并重的第一人称生存。", guideCount: 94, heat: "高", href: "game.html?id=g4", coverTone: 132, genre: "恐怖 / 生存", cover: "", coverAlt: "森林封面", coverSource: "" },
      { id: "g5", name: "七日杀", types: ["恐怖生存", "生存", "开放世界", "多人联机"], description: "血月塔防与搜刮循环结合的僵尸生存。", guideCount: 167, heat: "高", href: "game.html?id=g5", coverTone: 0, genre: "僵尸 / 生存", cover: "", coverAlt: "七日杀封面", coverSource: "" },
      { id: "g6", name: "我的世界", types: ["沙盒", "开放世界", "多人联机"], description: "无限创造的方块宇宙，生电与冒险皆可深挖。", guideCount: 512, heat: "极高", href: "game.html?id=g6", coverTone: 96, genre: "沙盒 / 创造", cover: "", coverAlt: "我的世界封面", coverSource: "" },
      { id: "g7", name: "泰拉瑞亚", types: ["沙盒", "生存", "多人联机"], description: "2D 挖掘建造与 Boss 流程紧密结合。", guideCount: 189, heat: "高", href: "game.html?id=g7", coverTone: 265, genre: "沙盒 / 冒险", cover: "", coverAlt: "泰拉瑞亚封面", coverSource: "" },
      { id: "g8", name: "绿色地狱", types: ["生存", "开放世界"], description: "亚马逊雨林写实生存，伤口与营养管理压力大。", guideCount: 72, heat: "中", href: "game.html?id=g8", coverTone: 145, genre: "生存 / 写实", cover: "", coverAlt: "绿色地狱封面", coverSource: "" },
      { id: "g9", name: "英灵神殿", types: ["生存", "开放世界", "多人联机"], description: "维京题材探索建造，阶段 Boss 推进清晰。", guideCount: 134, heat: "高", href: "game.html?id=g9", coverTone: 38, genre: "生存 / 维京", cover: "", coverAlt: "英灵神殿封面", coverSource: "" },
      { id: "g10", name: "雾锁王国", types: ["生存", "开放世界", "多人联机"], description: "体素建造与职业搭配，瘴气区域风险与收益并存。", guideCount: 88, heat: "中高", href: "game.html?id=g10", coverTone: 210, genre: "生存 / 奇幻", cover: "", coverAlt: "雾锁王国封面", coverSource: "" },
      { id: "g11", name: "幻兽帕鲁", types: ["开放世界", "多人联机", "生存"], description: "帕鲁收集与基地自动化，战斗与经营兼顾。", guideCount: 156, heat: "极高", href: "game.html?id=g11", coverTone: 320, genre: "开放世界", cover: "", coverAlt: "幻兽帕鲁封面", coverSource: "" },
      { id: "g12", name: "星露谷物语", types: ["沙盒", "多人联机"], description: "农场经营与社交节日，节奏治愈可联机。", guideCount: 203, heat: "高", href: "game.html?id=g12", coverTone: 115, genre: "模拟 / 经营", cover: "", coverAlt: "星露谷物语封面", coverSource: "" },
      { id: "g13", name: "深海迷航", types: ["生存", "开放世界"], description: "水下探索与剧情驱动，载具与氧气管理是关键。", guideCount: 91, heat: "中高", href: "game.html?id=g13", coverTone: 195, genre: "生存 / 探索", cover: "", coverAlt: "深海迷航封面", coverSource: "" },
      { id: "g14", name: "僵尸毁灭工程", types: ["生存", "恐怖生存", "多人联机"], description: "等角肯塔基末世模拟，潜行与物资规划重于战斗。", guideCount: 76, heat: "中", href: "game.html?id=g14", coverTone: 85, genre: "生存 / 僵尸", cover: "", coverAlt: "僵尸毁灭工程封面", coverSource: "" },
    ],

    guides: [
      { id: "u01", title: "饥荒联机版：春季青蛙雨应对与基地排水思路", gameId: "g1", gameName: "饥荒", category: "建造/家园", categoryLabel: "建造 / 家园", summary: "从排水路线到陷阱区规划，降低春季事件对基地的影响。", difficulty: "普通", date: "2026-05-10", views: 8420, searchKind: "攻略", href: "article.html?id=u01", beginnerPick: false },
      { id: "u02", title: "方舟畸变：无名怪驯养与蓝区安全发育路线", gameId: "g2", gameName: "方舟：生存进化", category: "地图探索", categoryLabel: "地图探索", summary: "安全区发育与真菌木头循环（占位）。", difficulty: "普通", date: "2026-05-09", views: 12030, searchKind: "攻略", href: "article.html?id=u02", beginnerPick: false },
      { id: "u03", title: "森林之子：洞穴探索必备物品清单（含简易地图）", gameId: "g4", gameName: "森林", category: "新手入门", categoryLabel: "新手入门", summary: "洞穴分层与补给携带建议。", difficulty: "简单", date: "2026-05-08", views: 15600, searchKind: "新手", href: "article.html?id=u03", beginnerPick: true },
      { id: "u04", title: "七日杀 A21：前期搜刮优先级与技能点分配", gameId: "g5", gameName: "七日杀", category: "武器装备", categoryLabel: "武器装备", summary: "搜刮与战斗两条线的取舍。", difficulty: "普通", date: "2026-05-07", views: 9800, searchKind: "攻略", href: "article.html?id=u04", beginnerPick: false },
      { id: "u05", title: "我的世界 1.21：试炼密室战利品与附魔搭配", gameId: "g6", gameName: "我的世界", category: "Boss打法", categoryLabel: "Boss 打法", summary: "战利品房间与附魔搭配思路。", difficulty: "普通", date: "2026-05-06", views: 22400, searchKind: "攻略", href: "article.html?id=u05", beginnerPick: false },
      { id: "u06", title: "生存战争：电路入门——门控与简单陷阱", gameId: "g3", gameName: "生存战争", category: "建造/家园", categoryLabel: "建造 / 家园", summary: "基础线与非门组合示例。", difficulty: "普通", date: "2026-05-05", views: 4100, searchKind: "攻略", href: "article.html?id=u06", beginnerPick: false },
      { id: "u07", title: "我的世界：生电入门之刷铁机原理与搭建", gameId: "g6", gameName: "我的世界", category: "新手入门", categoryLabel: "新手入门", summary: "村庄机制与铁傀儡生成条件简述。", difficulty: "普通", date: "2026-05-09", views: 284000, searchKind: "热门", href: "article.html?id=u07", beginnerPick: false },
      { id: "u08", title: "方舟孤岛：霸王龙驯服点位与困龙房尺寸", gameId: "g2", gameName: "方舟：生存进化", category: "武器装备", categoryLabel: "武器装备", summary: "门框高度、斜坡卡位与麻醉弹药估算。", difficulty: "困难", date: "2026-05-08", views: 211000, searchKind: "热门", href: "article.html?id=u08", beginnerPick: false },
      { id: "u09", title: "饥荒：四季 Boss 刷新机制与走位要点", gameId: "g1", gameName: "饥荒", category: "Boss打法", categoryLabel: "Boss 打法", summary: "用时间轴理解 Boss 窗口期与走位节奏。", difficulty: "困难", date: "2026-05-07", views: 187000, searchKind: "热门", href: "article.html?id=u09", beginnerPick: false },
      { id: "u10", title: "森林：现代弓获取与潜行清洞路线", gameId: "g4", gameName: "森林", category: "地图探索", categoryLabel: "地图探索", summary: "洞穴分层与补给携带建议。", difficulty: "困难", date: "2026-05-06", views: 152000, searchKind: "热门", href: "article.html?id=u10", beginnerPick: false },
      { id: "u11", title: "七日杀：血月防御塔楼结构（含 Z 形坡道）", gameId: "g5", gameName: "七日杀", category: "建造/家园", categoryLabel: "建造 / 家园", summary: "Z 形坡道与射击孔布局（占位）。", difficulty: "困难", date: "2026-05-05", views: 129000, searchKind: "热门", href: "article.html?id=u11", beginnerPick: false },
      { id: "u12", title: "生存战争：矿物分布与深层挖矿安全守则", gameId: "g3", gameName: "生存战争", category: "资源采集", categoryLabel: "资源采集", summary: "深层挖矿氧气与支柱（占位）。", difficulty: "普通", date: "2026-05-04", views: 9300, searchKind: "攻略", href: "article.html?id=u12", beginnerPick: false },
      { id: "u13", title: "开局第一天应该做什么", gameId: "g1", gameName: "饥荒", category: "新手入门", categoryLabel: "新手入门", summary: "火把、食物与探图边界。", difficulty: "简单", date: "2026-05-03", views: 11200, searchKind: "新手", href: "article.html?id=u13", beginnerPick: true },
      { id: "u14", title: "新手常见错误：别在洞口建家", gameId: "g4", gameName: "森林", category: "新手入门", categoryLabel: "新手入门", summary: "洞口建家风险与替代选址。", difficulty: "简单", date: "2026-05-02", views: 8900, searchKind: "新手", href: "article.html?id=u14", beginnerPick: true },
      { id: "u15", title: "基础资源获取路线（木石食物）", gameId: "g2", gameName: "方舟：生存进化", category: "资源采集", categoryLabel: "资源采集", summary: "前期木石与浆果过渡。", difficulty: "简单", date: "2026-05-01", views: 7600, searchKind: "新手", href: "article.html?id=u15", beginnerPick: true },
      { id: "u16", title: "前期装备推荐：低成本高性价比", gameId: "g5", gameName: "七日杀", category: "武器装备", categoryLabel: "武器装备", summary: "近战与远程入门搭配。", difficulty: "简单", date: "2026-04-30", views: 6400, searchKind: "新手", href: "article.html?id=u16", beginnerPick: true },
      { id: "d01", title: "联机版开局第一天行动清单", gameId: "g1", gameName: "饥荒", category: "新手入门", categoryLabel: "新手入门", summary: "从收集燧石到临时火堆，列出天黑前必须完成的最小闭环。", difficulty: "简单", date: "2026-05-10", views: 12400, searchKind: "新手", href: "article.html?id=d01", beginnerPick: true },
      { id: "d02", title: "理智值机制与回理智食物一览", gameId: "g1", gameName: "饥荒", category: "新手入门", categoryLabel: "新手入门", summary: "影怪触发条件、帐篷使用时机，以及高性价比回理智料理。", difficulty: "简单", date: "2026-05-09", views: 9800, searchKind: "新手", href: "article.html?id=d02", beginnerPick: true },
      { id: "d03", title: "浆果丛与胡萝卜：过渡食物与留种策略", gameId: "g1", gameName: "饥荒", category: "资源采集", categoryLabel: "资源采集", summary: "避免采光绝收，规划移植区与施肥节奏（占位说明）。", difficulty: "简单", date: "2026-05-08", views: 7600, searchKind: "攻略", href: "article.html?id=d03", beginnerPick: true },
      { id: "d04", title: "牛群与牛角帽：冬季保暖核心装备", gameId: "g1", gameName: "饥荒", category: "武器装备", categoryLabel: "武器装备", summary: "剃刀、驯化度与迁徙风险，适合第一次过冬前准备。", difficulty: "普通", date: "2026-05-07", views: 15200, searchKind: "攻略", href: "article.html?id=d04", beginnerPick: true },
      { id: "d05", title: "金子与岩石区：科学二本的资源门槛", gameId: "g1", gameName: "饥荒", category: "资源采集", categoryLabel: "资源采集", summary: "探图标记矿区，镐子耐久与背包空间的平衡。", difficulty: "普通", date: "2026-05-06", views: 6400, searchKind: "攻略", href: "article.html?id=d05", beginnerPick: false },
      { id: "d06", title: "雪球机与避雷：基地防火最小配置", gameId: "g1", gameName: "饥荒", category: "建造/家园", categoryLabel: "建造 / 家园", summary: "夏季自燃机制简介与建筑间距建议（静态示例）。", difficulty: "普通", date: "2026-05-05", views: 8900, searchKind: "攻略", href: "article.html?id=d06", beginnerPick: false },
      { id: "d07", title: "猪人房与石墙：前期防御工事示例", gameId: "g1", gameName: "饥荒", category: "建造/家园", categoryLabel: "建造 / 家园", summary: "利用地形收窄入口，猎犬波次的基础应对。", difficulty: "普通", date: "2026-05-04", views: 7200, searchKind: "攻略", href: "article.html?id=d07", beginnerPick: false },
      { id: "d08", title: "蜂箱与养蜂帽：蜂蜜农场搭建要点", gameId: "g1", gameName: "饥荒", category: "资源采集", categoryLabel: "资源采集", summary: "春花距离、杀人蜂仇恨与夏季产蜜节奏。", difficulty: "困难", date: "2026-05-03", views: 5300, searchKind: "进阶", href: "article.html?id=d08", beginnerPick: false },
      { id: "d09", title: "巨鹿：走位节奏与木甲消耗估算", gameId: "g1", gameName: "饥荒", category: "Boss打法", categoryLabel: "Boss 打法", summary: "冬季 Boss 首次遭遇的装备检查表与战场选择。", difficulty: "困难", date: "2026-05-02", views: 20100, searchKind: "攻略", href: "article.html?id=d09", beginnerPick: false },
      { id: "d10", title: "龙蝇：卡位与排箫容错（联机）", gameId: "g1", gameName: "饥荒", category: "Boss打法", categoryLabel: "Boss 打法", summary: "团队分工、鳞片与宝石掉落规划（占位）。", difficulty: "困难", date: "2026-05-01", views: 16800, searchKind: "进阶", href: "article.html?id=d10", beginnerPick: false },
      { id: "d11", title: "地下洞穴一层：蘑菇灯与荧光果循环", gameId: "g1", gameName: "饥荒", category: "地图探索", categoryLabel: "地图探索", summary: "照明维持、兔人关系与蠕虫袭击预警。", difficulty: "困难", date: "2026-04-30", views: 11200, searchKind: "进阶", href: "article.html?id=d11", beginnerPick: false },
      { id: "d12", title: "远古档案馆与瓦格斯塔夫任务线概览", gameId: "g1", gameName: "饥荒", category: "地图探索", categoryLabel: "地图探索", summary: "地图标记与道具链，适合已通关地面的玩家（示例）。", difficulty: "困难", date: "2026-04-29", views: 9400, searchKind: "进阶", href: "article.html?id=d12", beginnerPick: false },
      { id: "d13", title: "武器矛与火腿棒：性价比与耐久对比", gameId: "g1", gameName: "饥荒", category: "武器装备", categoryLabel: "武器装备", summary: "战斗节奏下的 DPS 与材料成本粗算。", difficulty: "普通", date: "2026-04-28", views: 8100, searchKind: "攻略", href: "article.html?id=d13", beginnerPick: false },
      { id: "d14", title: "客户端常用 QoL MOD 清单（单机慎用）", gameId: "g1", gameName: "饥荒", category: "MOD推荐", categoryLabel: "MOD 推荐", summary: "仅作信息整理，联机请遵守服务器规则（占位）。", difficulty: "简单", date: "2026-04-27", views: 6200, searchKind: "攻略", href: "article.html?id=d14", beginnerPick: false },
      { id: "c01", title: "联机版第一天：火把与食物最小闭环", gameId: "g1", gameName: "饥荒", category: "新手入门", categoryLabel: "新手入门", summary: "天黑前必做事项与探图安全距离建议。", difficulty: "简单", date: "2026-05-12", views: 11200, searchKind: "新手", href: "article.html?id=c01", beginnerPick: true },
      { id: "c02", title: "理智与影怪：回理智料理优先级", gameId: "g1", gameName: "饥荒", category: "新手入门", categoryLabel: "新手入门", summary: "帐篷、料理与走位配合，降低翻车概率。", difficulty: "简单", date: "2026-05-11", views: 8900, searchKind: "新手", href: "article.html?id=c02", beginnerPick: true },
      { id: "c03", title: "浆果移植与施肥节奏（联机）", gameId: "g1", gameName: "饥荒", category: "资源采集", categoryLabel: "资源采集", summary: "过渡食物规划，避免采光绝收。", difficulty: "普通", date: "2026-05-10", views: 6700, searchKind: "攻略", href: "article.html?id=c03", beginnerPick: false },
      { id: "c04", title: "畸变蓝区：无名怪驯养入门", gameId: "g2", gameName: "方舟：生存进化", category: "资源采集", categoryLabel: "资源采集", summary: "安全区发育与真菌木头循环（占位）。", difficulty: "普通", date: "2026-05-09", views: 10200, searchKind: "攻略", href: "article.html?id=c04", beginnerPick: false },
      { id: "c05", title: "雪球机与避雷：夏季基地防火", gameId: "g1", gameName: "饥荒", category: "建造/家园", categoryLabel: "建造 / 家园", summary: "建筑间距与燃料储备检查表。", difficulty: "普通", date: "2026-05-08", views: 7800, searchKind: "攻略", href: "article.html?id=c05", beginnerPick: false },
      { id: "c06", title: "困龙房尺寸：霸王龙驯服点位", gameId: "g2", gameName: "方舟：生存进化", category: "建造/家园", categoryLabel: "建造 / 家园", summary: "门框高度与斜坡卡位要点。", difficulty: "困难", date: "2026-05-07", views: 18900, searchKind: "攻略", href: "article.html?id=c06", beginnerPick: false },
      { id: "c07", title: "火腿棒 vs 影刀：性价比粗算", gameId: "g1", gameName: "饥荒", category: "武器装备", categoryLabel: "武器装备", summary: "耐久与材料成本对比，按战斗节奏选型。", difficulty: "普通", date: "2026-05-06", views: 5400, searchKind: "攻略", href: "article.html?id=c07", beginnerPick: false },
      { id: "c08", title: "七日杀 A21：前期技能点分配", gameId: "g5", gameName: "七日杀", category: "武器装备", categoryLabel: "武器装备", summary: "搜刮与战斗两条线的取舍。", difficulty: "普通", date: "2026-05-05", views: 9600, searchKind: "攻略", href: "article.html?id=c08", beginnerPick: false },
      { id: "c09", title: "巨鹿走位：木甲消耗与战场选择", gameId: "g1", gameName: "饥荒", category: "Boss打法", categoryLabel: "Boss 打法", summary: "冬季首次 Boss 装备清单。", difficulty: "困难", date: "2026-05-04", views: 15800, searchKind: "攻略", href: "article.html?id=c09", beginnerPick: false },
      { id: "c10", title: "森林现代弓：潜行清洞路线", gameId: "g4", gameName: "森林", category: "Boss打法", categoryLabel: "Boss 打法", summary: "洞穴分层与补给携带建议。", difficulty: "困难", date: "2026-05-03", views: 12100, searchKind: "攻略", href: "article.html?id=c10", beginnerPick: false },
      { id: "c11", title: "洞穴一层：荧光果与蘑菇灯", gameId: "g1", gameName: "饥荒", category: "地图探索", categoryLabel: "地图探索", summary: "照明维持与兔人关系简述。", difficulty: "困难", date: "2026-05-02", views: 9300, searchKind: "进阶", href: "article.html?id=c11", beginnerPick: false },
      { id: "c12", title: "我的世界 1.21：试炼密室地图标记", gameId: "g6", gameName: "我的世界", category: "地图探索", categoryLabel: "地图探索", summary: "战利品房间与附魔搭配思路。", difficulty: "普通", date: "2026-05-01", views: 20100, searchKind: "攻略", href: "article.html?id=c12", beginnerPick: false },
      { id: "c13", title: "联机分工：主厨 / 主战斗 / 主科技", gameId: "g1", gameName: "饥荒", category: "联机玩法", categoryLabel: "联机玩法", summary: "减少重复劳动的静态示例分工表。", difficulty: "简单", date: "2026-04-30", views: 7200, searchKind: "攻略", href: "article.html?id=c13", beginnerPick: false },
      { id: "c14", title: "英灵神殿：三人小队开图节奏", gameId: "g9", gameName: "英灵神殿", category: "联机玩法", categoryLabel: "联机玩法", summary: "Boss 阶段与资源区轮换（占位）。", difficulty: "普通", date: "2026-04-29", views: 6400, searchKind: "攻略", href: "article.html?id=c14", beginnerPick: false },
      { id: "c15", title: "客户端 QoL MOD 清单（联机慎用）", gameId: "g1", gameName: "饥荒", category: "MOD推荐", categoryLabel: "MOD 推荐", summary: "信息整理，遵守服务器规则。", difficulty: "简单", date: "2026-04-28", views: 5100, searchKind: "攻略", href: "article.html?id=c15", beginnerPick: false },
      { id: "c16", title: "我的世界常用优化 MOD 占位列表", gameId: "g6", gameName: "我的世界", category: "MOD推荐", categoryLabel: "MOD 推荐", summary: "仅作索引，版本需自行核对。", difficulty: "简单", date: "2026-04-27", views: 14800, searchKind: "攻略", href: "article.html?id=c16", beginnerPick: false },
      { id: "c17", title: "绿色地狱：营养与伤口系统入门", gameId: "g8", gameName: "绿色地狱", category: "新手入门", categoryLabel: "新手入门", summary: "写实生存下的进食与包扎顺序。", difficulty: "普通", date: "2026-04-26", views: 4300, searchKind: "新手", href: "article.html?id=c17", beginnerPick: true },
      { id: "c18", title: "雾锁王国：瘴气区装备与药剂", gameId: "g10", gameName: "雾锁王国", category: "资源采集", categoryLabel: "资源采集", summary: "风险收益与返程路线规划。", difficulty: "困难", date: "2026-04-25", views: 5900, searchKind: "进阶", href: "article.html?id=c18", beginnerPick: false },
      { id: "s01", title: "游戏库：饥荒专题索引（占位）", gameId: "g1", gameName: "饥荒", category: "索引", categoryLabel: "索引", summary: "汇总该游戏下各分类攻略入口（静态）。", difficulty: "简单", date: "2026-04-28", views: 5600, searchKind: "游戏", href: "article.html?id=s01", beginnerPick: false },
      { id: "s02", title: "游戏库：方舟全地图 DLC 导航", gameId: "g2", gameName: "方舟：生存进化", category: "索引", categoryLabel: "索引", summary: "孤岛 / 焦土 / 畸变等地图跳转占位。", difficulty: "简单", date: "2026-04-27", views: 9200, searchKind: "游戏", href: "article.html?id=s02", beginnerPick: false },
      { id: "s03", title: "游戏库：我的世界版本与整合包说明", gameId: "g6", gameName: "我的世界", category: "索引", categoryLabel: "索引", summary: "Java 与基岩、常见整合包标签（占位）。", difficulty: "简单", date: "2026-04-26", views: 15400, searchKind: "游戏", href: "article.html?id=s03", beginnerPick: false },
      { id: "s04", title: "远古科技：从迷宫到建造护符", gameId: "g1", gameName: "饥荒", category: "进阶技巧", categoryLabel: "进阶技巧", summary: "二层洞穴节奏与装备门槛（静态示例）。", difficulty: "困难", date: "2026-05-01", views: 142000, searchKind: "进阶", href: "article.html?id=s04", beginnerPick: false },
      { id: "s05", title: "畸变岩龙蛋：偷蛋路线与空调孵化", gameId: "g2", gameName: "方舟：生存进化", category: "进阶技巧", categoryLabel: "进阶技巧", summary: "红区风险与低温舱链式搬运。", difficulty: "困难", date: "2026-04-30", views: 96500, searchKind: "进阶", href: "article.html?id=s05", beginnerPick: false },
      { id: "s06", title: "生电：世吞前置与空置域概念", gameId: "g6", gameName: "我的世界", category: "进阶技巧", categoryLabel: "进阶技巧", summary: "红石与区块更新入门向说明。", difficulty: "困难", date: "2026-04-29", views: 78000, searchKind: "进阶", href: "article.html?id=s06", beginnerPick: false },
      { id: "s07", title: "深海迷航：独眼巨人号模块顺序", gameId: "g13", gameName: "深海迷航", category: "进阶技巧", categoryLabel: "进阶技巧", summary: "深度与抗压模块解锁节奏。", difficulty: "困难", date: "2026-04-21", views: 17300, searchKind: "进阶", href: "article.html?id=s07", beginnerPick: false },
      { id: "s08", title: "僵尸毁灭工程：潜行与窗户翻越", gameId: "g14", gameName: "僵尸毁灭工程", category: "新手入门", categoryLabel: "新手入门", summary: "低战斗角色的街区移动技巧。", difficulty: "简单", date: "2026-04-20", views: 6200, searchKind: "新手", href: "article.html?id=s08", beginnerPick: true },
      { id: "s09", title: "泰拉瑞亚：肉山后三矿优先级", gameId: "g7", gameName: "泰拉瑞亚", category: "进阶技巧", categoryLabel: "进阶技巧", summary: "精金 / 钛金与神圣地扩张应对。", difficulty: "困难", date: "2026-04-19", views: 19800, searchKind: "进阶", href: "article.html?id=s09", beginnerPick: false },
      { id: "s10", title: "幻兽帕鲁：基地帕鲁分工示例", gameId: "g11", gameName: "幻兽帕鲁", category: "联机玩法", categoryLabel: "联机玩法", summary: "手工、种植、冷却链占位配置。", difficulty: "普通", date: "2026-04-22", views: 22600, searchKind: "攻略", href: "article.html?id=s10", beginnerPick: false },
    ],

    home: {
      hotGameIds: ["g1", "g2", "g3", "g4", "g5", "g6"],
      latestGuideIds: ["u01", "u02", "u03", "u04", "u05", "u06"],
      hotGuideRank: [
        { guideId: "u07", heat: "28.4万" },
        { guideId: "u08", heat: "21.1万" },
        { guideId: "u09", heat: "18.7万" },
        { guideId: "u10", heat: "15.2万" },
        { guideId: "u11", heat: "12.9万" },
        { guideId: "u12", heat: "9.3万" },
      ],
      beginner: [
        { guideId: "u13", tag: "流程" },
        { guideId: "u14", tag: "避坑" },
        { guideId: "u15", tag: "资源" },
        { guideId: "u16", tag: "装备" },
      ],
    },

    gameTopicPage: {
      gameId: "g1",
      heroDescription:
        "在永恒领域里管理饥饿、理智与四季节奏；联机分工与基地规划是长期生存的关键。本页为该游戏的攻略索引（静态示例）。",
      guideCountOverride: 186,
      heatOverride: "高",
      typesOverride: ["生存", "沙盒", "多人联机"],
      meta: {
        updatedAt: "2026-05-11",
        platforms: "Windows / macOS / Linux / Switch（占位）",
        multiplayer: "本地分屏 / 在线联机（占位）",
      },
      listGuideIds: ["d01", "d02", "d03", "d04", "d05", "d06", "d07", "d08", "d09", "d10", "d11", "d12", "d13", "d14"],
      readingOrder: [
        { title: "第一天：火把、食物与探图边界" },
        { title: "科学机器解锁顺序与工具优先级" },
        { title: "烹饪锅入门：回血料理与食材转化" },
        { title: "冬季保暖：暖石与牛帽获取流程" },
        { title: "基地选址：远离沼泽与密集蜘蛛巢" },
      ],
      hotRank: [
        { rank: 1, guideId: "u09", viewsLabel: "18.7万" },
        { rank: 2, guideId: "s04", viewsLabel: "14.2万" },
        { rank: 3, guideId: "d13", viewsLabel: "11.5万" },
        { rank: 4, guideId: "u01", viewsLabel: "9.8万" },
        { rank: 5, guideId: "d11", viewsLabel: "8.1万" },
      ],
    },

    categoryPage: {
      listGuideIds: ["c01", "c02", "c03", "c04", "c05", "c06", "c07", "c08", "c09", "c10", "c11", "c12", "c13", "c14", "c15", "c16", "c17", "c18"],
      sidebar: {
        hotCategories: [
          { cat: "新手入门", count: 28 },
          { cat: "Boss打法", count: 22 },
          { cat: "建造/家园", count: 19 },
          { cat: "地图探索", count: 16 },
          { cat: "武器装备", count: 14 },
        ],
        beginner: [{ title: "第一天生存检查清单" }, { title: "火把与理智：别在夜里硬扛" }, { title: "烹饪锅优先于高级武器" }],
        recent: [
          { title: "联机版春季青蛙雨排水思路", date: "2026-05-10" },
          { title: "方舟畸变蓝区发育路线", date: "2026-05-09" },
          { title: "试炼密室战利品与附魔", date: "2026-05-06" },
        ],
      },
    },
  };

  /** 接入 dont-starve-guides.js 内容包（须在该文件之前加载） */
  (function mergeDontStarvePack() {
    var db = window.SITE_DB;
    var pack = window.DONT_STARVE_PACK;
    if (!db || !pack) return;

    if (pack.game) {
      var hasGame = db.games.some(function (g) {
        return g.id === pack.game.id;
      });
      if (!hasGame) db.games.push(pack.game);
    }

    if (pack.guides && pack.guides.length) {
      var existingIds = {};
      db.guides.forEach(function (g) {
        existingIds[g.id] = true;
      });
      pack.guides.forEach(function (g) {
        if (!existingIds[g.id]) db.guides.push(g);
      });
    }

    var ids = pack.guideIds || (pack.guides || []).map(function (g) {
      return g.id;
    });
    if (ids.length && db.home) {
      if (db.home.hotGameIds.indexOf("dont-starve") === -1) {
        db.home.hotGameIds.unshift("dont-starve");
      }
      db.home.latestGuideIds = ids
        .slice(0, 4)
        .concat(
          db.home.latestGuideIds.filter(function (id) {
            return ids.indexOf(id) === -1;
          })
        )
        .slice(0, 8);
      var beg = db.home.beginner || [];
      var begIds = ids.filter(function (id, i) {
        var g = (pack.guides || []).find(function (x) {
          return x.id === id;
        });
        return g && g.beginnerPick;
      });
      if (begIds.length) {
        db.home.beginner = begIds.slice(0, 2).map(function (id, i) {
          return { guideId: id, tag: i === 0 ? "流程" : "避坑" };
        }).concat(
          beg.filter(function (row) {
            return begIds.indexOf(row.guideId) === -1;
          })
        ).slice(0, 4);
      }
    }

    if (ids.length && db.categoryPage && db.categoryPage.listGuideIds) {
      db.categoryPage.listGuideIds = ids.concat(
        db.categoryPage.listGuideIds.filter(function (id) {
          return ids.indexOf(id) === -1;
        })
      );
    }
  })();

  /** 补齐 games / guides 统一字段，保留原有键名供兼容 */
  (function normalizeSiteDb() {
    var db = window.SITE_DB;
    if (!db) return;
    if (db.games && db.games.length) {
      db.games = db.games.map(function (g) {
        var types = g.types || [];
        var desc =
          g.desc != null && String(g.desc).trim()
            ? String(g.desc).trim()
            : String(g.description || "").trim();
        var tags = Array.isArray(g.tags) && g.tags.length ? g.tags.slice() : types.slice();
        return Object.assign({}, g, {
          description: g.description != null && String(g.description).trim() ? g.description : desc,
          desc: desc,
          tags: tags,
          cover: g.cover != null ? g.cover : "",
        });
      });
    }
    if (db.guides && db.guides.length) {
      db.guides = db.guides.map(function (raw) {
        var g = Object.assign({}, raw);
        var type = (g.type && String(g.type).trim()) || (g.searchKind && String(g.searchKind).trim()) || "攻略";
        var tags = Array.isArray(g.tags) ? g.tags.slice() : [];
        if (!tags.length && g.difficulty) tags.push(g.difficulty);
        var cat = (g.category && String(g.category)) || "";
        var catLabel = (g.categoryLabel && String(g.categoryLabel).trim()) || cat;
        var content =
          g.content != null && String(g.content).trim() ? String(g.content).trim() : String(g.summary || "").trim();
        if (!content) content = "（静态示例：正文占位，接入数据源后可替换。）";
        g.type = type;
        g.searchKind = g.searchKind || type;
        g.tags = tags;
        g.content = content;
        g.category = cat;
        g.categoryLabel = catLabel;
        g.gameId = g.gameId != null ? String(g.gameId) : "";
        g.gameName = g.gameName != null ? String(g.gameName) : "";
        g.summary = g.summary != null ? String(g.summary) : "";
        g.views = typeof g.views === "number" ? g.views : parseInt(String(g.views), 10) || 0;
        g.date = g.date != null ? String(g.date) : "";
        g.title = g.title != null ? String(g.title) : "";
        g.id = g.id != null ? String(g.id) : "";
        return g;
      });
    }
  })();
})();
