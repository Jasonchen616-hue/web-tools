/**
 * 单个游戏攻略专题页 — 静态数据 + 分类筛选（不接后端）
 */
(function () {
  var ARTICLE_HREF = "article.html";
  var GAMES_HREF = "games.html";

  var FILTER_LABELS = [
    "全部",
    "新手入门",
    "资源采集",
    "建造/家园",
    "武器装备",
    "Boss打法",
    "地图探索",
    "联机玩法",
    "MOD推荐",
  ];

  function normGameCat(s) {
    return String(s || "").replace(/\s+/g, "");
  }

  var FALLBACK_GAME = {
    name: "饥荒",
    types: ["生存", "沙盒", "多人联机"],
    desc: "在永恒领域里管理饥饿、理智与四季节奏；联机分工与基地规划是长期生存的关键。本页为该游戏的攻略索引（静态示例）。",
    guideCount: 186,
    heat: "高",
    meta: {
      updatedAt: "2026-05-11",
      platforms: "Windows / macOS / Linux / Switch（占位）",
      multiplayer: "本地分屏 / 在线联机（占位）",
    },
    readingOrder: [
      { title: "第一天：火把、食物与探图边界" },
      { title: "科学机器解锁顺序与工具优先级" },
      { title: "烹饪锅入门：回血料理与食材转化" },
      { title: "冬季保暖：暖石与牛帽获取流程" },
      { title: "基地选址：远离沼泽与密集蜘蛛巢" },
    ],
    hotRank: [
      { rank: 1, title: "四季 Boss 刷新与走位要点", views: "18.7万" },
      { rank: 2, title: "远古科技路线：从迷宫到建造护符", views: "14.2万" },
      { rank: 3, title: "厨房与食材效率：饺子与肉丸场景", views: "11.5万" },
      { rank: 4, title: "春季青蛙雨：排水与陷阱区", views: "9.8万" },
      { rank: 5, title: "洞穴二层：照明与背包管理", views: "8.1万" },
    ],
  };

  var FALLBACK_GUIDES = [
    {
      title: "联机版开局第一天行动清单",
      summary: "从收集燧石到临时火堆，列出天黑前必须完成的最小闭环。",
      category: "新手入门",
      difficulty: "简单",
      beginnerPick: true,
      date: "2026-05-10",
      views: 12400,
    },
    {
      title: "理智值机制与回理智食物一览",
      summary: "影怪触发条件、帐篷使用时机，以及高性价比回理智料理。",
      category: "新手入门",
      difficulty: "简单",
      beginnerPick: true,
      date: "2026-05-09",
      views: 9800,
    },
    {
      title: "浆果丛与胡萝卜：过渡食物与留种策略",
      summary: "避免采光绝收，规划移植区与施肥节奏（占位说明）。",
      category: "资源采集",
      difficulty: "简单",
      beginnerPick: true,
      date: "2026-05-08",
      views: 7600,
    },
    {
      title: "牛群与牛角帽：冬季保暖核心装备",
      summary: "剃刀、驯化度与迁徙风险，适合第一次过冬前准备。",
      category: "武器装备",
      difficulty: "普通",
      beginnerPick: true,
      date: "2026-05-07",
      views: 15200,
    },
    {
      title: "金子与岩石区：科学二本的资源门槛",
      summary: "探图标记矿区，镐子耐久与背包空间的平衡。",
      category: "资源采集",
      difficulty: "普通",
      beginnerPick: false,
      date: "2026-05-06",
      views: 6400,
    },
    {
      title: "雪球机与避雷：基地防火最小配置",
      summary: "夏季自燃机制简介与建筑间距建议（静态示例）。",
      category: "建造/家园",
      difficulty: "普通",
      beginnerPick: false,
      date: "2026-05-05",
      views: 8900,
    },
    {
      title: "猪人房与石墙：前期防御工事示例",
      summary: "利用地形收窄入口，猎犬波次的基础应对。",
      category: "建造/家园",
      difficulty: "普通",
      beginnerPick: false,
      date: "2026-05-04",
      views: 7200,
    },
    {
      title: "蜂箱与养蜂帽：蜂蜜农场搭建要点",
      summary: "春花距离、杀人蜂仇恨与夏季产蜜节奏。",
      category: "资源采集",
      difficulty: "困难",
      beginnerPick: false,
      date: "2026-05-03",
      views: 5300,
    },
    {
      title: "巨鹿：走位节奏与木甲消耗估算",
      summary: "冬季 Boss 首次遭遇的装备检查表与战场选择。",
      category: "Boss打法",
      difficulty: "困难",
      beginnerPick: false,
      date: "2026-05-02",
      views: 20100,
    },
    {
      title: "龙蝇：卡位与排箫容错（联机）",
      summary: "团队分工、鳞片与宝石掉落规划（占位）。",
      category: "Boss打法",
      difficulty: "困难",
      beginnerPick: false,
      date: "2026-05-01",
      views: 16800,
    },
    {
      title: "地下洞穴一层：蘑菇灯与荧光果循环",
      summary: "照明维持、兔人关系与蠕虫袭击预警。",
      category: "地图探索",
      difficulty: "困难",
      beginnerPick: false,
      date: "2026-04-30",
      views: 11200,
    },
    {
      title: "远古档案馆与瓦格斯塔夫任务线概览",
      summary: "地图标记与道具链，适合已通关地面的玩家（示例）。",
      category: "地图探索",
      difficulty: "困难",
      beginnerPick: false,
      date: "2026-04-29",
      views: 9400,
    },
    {
      title: "武器矛与火腿棒：性价比与耐久对比",
      summary: "战斗节奏下的 DPS 与材料成本粗算。",
      category: "武器装备",
      difficulty: "普通",
      beginnerPick: false,
      date: "2026-04-28",
      views: 8100,
    },
    {
      title: "客户端常用 QoL MOD 清单（单机慎用）",
      summary: "仅作信息整理，联机请遵守服务器规则（占位）。",
      category: "MOD推荐",
      difficulty: "简单",
      beginnerPick: false,
      date: "2026-04-27",
      views: 6200,
    },
  ];

  var db = window.SITE_DB;
  var games = (db && db.games && db.games.slice()) || [];
  var topic = (db && db.gameTopicPage) || {};
  var guidesAll = (db && db.guides) || [];

  function readGameIdFromUrl() {
    try {
      return (new URLSearchParams(window.location.search).get("id") || "").trim();
    } catch (eUrl) {
      return "";
    }
  }

  function findGameById(id) {
    for (var gi = 0; gi < games.length; gi++) {
      if (games[gi].id === id) return games[gi];
    }
    return null;
  }

  var urlId = readGameIdFromUrl();
  var defaultId = topic.gameId || (games[0] && games[0].id) || "";
  var matchedByUrl = urlId ? findGameById(urlId) : null;
  var baseGame = matchedByUrl || (defaultId && findGameById(defaultId)) || games[0] || null;

  var pageNotice = "";
  if (games.length) {
    if (urlId && !matchedByUrl) {
      pageNotice = "游戏 ID 无效或不存在，已显示默认游戏专题。";
    } else if (!urlId) {
      pageNotice = "链接中未包含游戏 ID，已显示默认游戏专题。";
    }
  }

  var currentGameId = baseGame ? baseGame.id : "g1";
  var isTopicDefault = !!(baseGame && topic.gameId && baseGame.id === topic.gameId);

  var GAME;
  var GUIDES;

  if (!baseGame) {
    var noDataNotice = !db || !db.games || !games.length ? "未加载到游戏数据，以下为示例专题。" : "";
    GAME = Object.assign({}, FALLBACK_GAME, { pageNotice: noDataNotice });
    var fbIds = [
      "d01",
      "d02",
      "d03",
      "d04",
      "d05",
      "d06",
      "d07",
      "d08",
      "d09",
      "d10",
      "d11",
      "d12",
      "d13",
      "d14",
    ];
    GUIDES = FALLBACK_GUIDES.slice().map(function (g, idx) {
      var gid = fbIds[idx] || "d01";
      return {
        title: g.title,
        summary: g.summary,
        category: g.category,
        difficulty: g.difficulty,
        beginnerPick: !!g.beginnerPick,
        date: g.date,
        views: g.views,
        id: gid,
        href: "article.html?id=" + encodeURIComponent(gid),
      };
    });
  } else {
    GUIDES = guidesAll
      .filter(function (g) {
        return g.gameId === currentGameId;
      })
      .map(function (g) {
        return {
          id: g.id,
          title: g.title,
          summary: g.summary,
          category: g.category,
          difficulty: g.difficulty,
          beginnerPick: !!g.beginnerPick,
          date: g.date,
          views: typeof g.views === "number" ? g.views : parseInt(String(g.views), 10) || 0,
          href: g.id ? "article.html?id=" + encodeURIComponent(g.id) : "",
        };
      })
      .sort(function (a, b) {
        if (a.date < b.date) return 1;
        if (a.date > b.date) return -1;
        return 0;
      });

    var types =
      baseGame.types && baseGame.types.length ? baseGame.types.slice() : (baseGame.tags && baseGame.tags.length ? baseGame.tags.slice() : []);
    var desc =
      (baseGame.description && String(baseGame.description).trim()) ||
      (baseGame.desc && String(baseGame.desc).trim()) ||
      "";
    var heat = baseGame.heat || "中";
    var meta = {
      updatedAt: "—",
      platforms: "见各平台商店（占位）",
      multiplayer: "以游戏版本为准（占位）",
    };

    if (isTopicDefault) {
      if (topic.typesOverride && topic.typesOverride.length) types = topic.typesOverride;
      if (topic.heroDescription) desc = topic.heroDescription;
      if (topic.heatOverride) heat = topic.heatOverride;
      if (topic.meta) meta = topic.meta;
    }

    var beginnerFirst = GUIDES.filter(function (x) {
      return x.beginnerPick;
    });
    var roSrc = beginnerFirst.length ? beginnerFirst : GUIDES;
    var readingOrder = roSrc.slice(0, 5).map(function (g) {
      return { title: g.title, href: g.href };
    });

    var hotRank = GUIDES.slice()
      .sort(function (a, b) {
        return b.views - a.views;
      })
      .slice(0, 5)
      .map(function (g, idx) {
        return {
          rank: idx + 1,
          title: g.title,
          views: formatViews(g.views),
          href: g.href,
        };
      });

    GAME = {
      name: baseGame.name,
      types: types,
      desc: desc,
      guideCount: GUIDES.length,
      heat: heat,
      meta: meta,
      readingOrder: readingOrder,
      hotRank: hotRank,
      pageNotice: pageNotice,
    };
  }

  if (!GAME.pageNotice) {
    GAME.pageNotice = "";
  }

  var state = { category: "全部" };

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatViews(n) {
    if (n >= 10000) return (n / 10000).toFixed(1) + "万";
    return String(n);
  }

  function filterGuides() {
    if (state.category === "全部") return GUIDES.slice();
    var want = normGameCat(state.category);
    return GUIDES.filter(function (g) {
      return normGameCat(g.category) === want;
    });
  }

  function renderHeader() {
    var el = document.querySelector("[data-game-header]");
    if (!el) return;
    var tags = GAME.types
      .map(function (t) {
        return '<span class="game-topic-tag">' + escapeHtml(t) + "</span>";
      })
      .join("");
    el.innerHTML =
      '<div class="game-topic-hero-top">' +
      '<a href="' +
      GAMES_HREF +
      '" class="game-topic-back">← 返回游戏库</a></div>' +
      (GAME.pageNotice
        ? '<p class="game-topic-desc" role="status" style="margin:4px 0 10px;font-size:0.875rem;line-height:1.5">' +
          escapeHtml(GAME.pageNotice) +
          "</p>"
        : "") +
      '<h1 class="game-topic-name">' +
      escapeHtml(GAME.name) +
      "</h1>" +
      '<div class="game-topic-tags">' +
      tags +
      "</div>" +
      '<p class="game-topic-desc">' +
      escapeHtml(GAME.desc) +
      "</p>" +
      '<dl class="game-topic-stats">' +
      "<div><dt>攻略数量</dt><dd>" +
      GAME.guideCount +
      " 篇</dd></div>" +
      "<div><dt>热度</dt><dd>" +
      escapeHtml(GAME.heat) +
      "</dd></div>" +
      "</dl>";
  }

  function renderFilterChips(container) {
    container.innerHTML = FILTER_LABELS.map(function (label) {
      var active = state.category === label;
      return (
        '<button type="button" class="games-chip' +
        (active ? " is-active" : "") +
        '" data-cat="' +
        escapeHtml(label) +
        '">' +
        escapeHtml(label) +
        "</button>"
      );
    }).join("");
  }

  function validArticleDetailHref(h) {
    return h && String(h).indexOf("article.html?id=") === 0;
  }

  function renderGuideList(container, list) {
    container.innerHTML = list
      .map(function (g) {
        var badge = g.beginnerPick
          ? '<span class="game-guide-badge">新手推荐</span>'
          : "";
        var ah = g.href && validArticleDetailHref(g.href) ? g.href : g.id ? "article.html?id=" + encodeURIComponent(g.id) : "";
        var titleOpen = ah
          ? '<a href="' + escapeHtml(ah) + '" class="game-guide-title">'
          : '<span class="game-guide-title" title="暂无可用文章">';
        var titleClose = ah ? "</a>" : "</span>";
        var readBtn = ah
          ? '<a href="' +
            escapeHtml(ah) +
            '" class="btn btn-sm btn-primary game-guide-btn">阅读全文</a>'
          : '<span class="btn btn-sm btn-primary game-guide-btn" title="暂无可用文章" style="pointer-events:none;opacity:0.55">阅读全文</span>';
        return (
          '<li class="game-guide-item">' +
          '<div class="game-guide-main">' +
          titleOpen +
          escapeHtml(g.title) +
          titleClose +
          '<p class="game-guide-summary">' +
          escapeHtml(g.summary) +
          "</p>" +
          '<div class="game-guide-meta">' +
          '<span class="game-guide-cat">' +
          escapeHtml(g.category) +
          "</span>" +
          '<span class="game-guide-diff">难度 ' +
          escapeHtml(g.difficulty) +
          "</span>" +
          badge +
          '<time datetime="' +
          escapeHtml(g.date) +
          '">' +
          escapeHtml(g.date) +
          "</time>" +
          '<span class="game-guide-views">阅读 ' +
          formatViews(g.views) +
          "</span></div></div>" +
          readBtn +
          "</li>"
        );
      })
      .join("");
  }

  function renderReading(el) {
    var items = (GAME.readingOrder || [])
      .map(function (it, i) {
        var href = it.href || "";
        var ok = validArticleDetailHref(href);
        var inner =
          '<span class="game-aside-idx">' +
          (i + 1) +
          ".</span>" +
          escapeHtml(it.title);
        if (ok) {
          return (
            '<li><a href="' +
            escapeHtml(href) +
            '" class="game-aside-link">' +
            inner +
            "</a></li>"
          );
        }
        return (
          '<li><span class="game-aside-link" title="暂无可用文章">' + inner + "</span></li>"
        );
      })
      .join("");
    el.innerHTML =
      '<h2 class="game-aside-title">新手推荐阅读顺序</h2>' +
      '<ol class="game-aside-ol">' +
      items +
      "</ol>";
  }

  function renderHot(el) {
    var items = (GAME.hotRank || [])
      .map(function (h) {
        var href = h.href || "";
        var ok = validArticleDetailHref(href);
        var bodyInner =
          ok
            ? '<a href="' +
              escapeHtml(href) +
              '" class="game-hot-title">' +
              escapeHtml(h.title) +
              "</a>"
            : '<span class="game-hot-title" title="暂无可用文章">' + escapeHtml(h.title) + "</span>";
        return (
          '<li class="game-hot-item">' +
          '<span class="game-hot-rank">' +
          h.rank +
          "</span>" +
          '<div class="game-hot-body">' +
          bodyInner +
          '<span class="game-hot-views">' +
          escapeHtml(h.views) +
          " 阅读</span></div></li>"
        );
      })
      .join("");
    el.innerHTML =
      '<h2 class="game-aside-title">热门攻略排行</h2>' +
      '<ol class="game-hot-list">' +
      items +
      "</ol>";
  }

  function renderMeta(el) {
    el.innerHTML =
      '<h2 class="game-aside-title">游戏资料</h2>' +
      '<dl class="game-meta-dl">' +
      "<div><dt>内容更新</dt><dd>" +
      escapeHtml(GAME.meta.updatedAt) +
      "</dd></div>" +
      "<div><dt>支持平台</dt><dd>" +
      escapeHtml(GAME.meta.platforms) +
      "</dd></div>" +
      "<div><dt>联机模式</dt><dd>" +
      escapeHtml(GAME.meta.multiplayer) +
      "</dd></div>" +
      "</dl>";
  }

  function syncList() {
    var chips = document.getElementById("game-filter-chips");
    var listEl = document.getElementById("game-guide-list");
    var empty = document.getElementById("game-topic-empty");
    if (!chips || !listEl || !empty) return;

    var emptyText = empty.querySelector(".game-topic-empty-text");
    var list = filterGuides();
    renderFilterChips(chips);

    if (GUIDES.length === 0) {
      listEl.innerHTML = "";
      empty.hidden = false;
      if (emptyText) emptyText.textContent = "当前游戏暂无攻略";
      return;
    }
    if (list.length === 0) {
      listEl.innerHTML = "";
      empty.hidden = false;
      if (emptyText) emptyText.textContent = "当前分类暂无攻略";
    } else {
      empty.hidden = true;
      renderGuideList(listEl, list);
    }
  }

  function initNav() {
    var navToggle = document.querySelector(".nav-toggle");
    var mainNav = document.getElementById("main-nav");
    if (!navToggle || !mainNav) return;
    navToggle.addEventListener("click", function () {
      var open = mainNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  function init() {
    try {
      document.title = GAME.name + " · 攻略专题 · 攻略站";
      renderHeader();
      var chips = document.getElementById("game-filter-chips");
      var reading = document.querySelector("[data-game-reading]");
      var hot = document.querySelector("[data-game-hot]");
      var meta = document.querySelector("[data-game-meta]");
      if (reading) renderReading(reading);
      if (hot) renderHot(hot);
      if (meta) renderMeta(meta);

      if (chips) {
        chips.addEventListener("click", function (e) {
          var btn = e.target.closest("[data-cat]");
          if (!btn) return;
          state.category = btn.getAttribute("data-cat") || "全部";
          syncList();
        });
      }

      syncList();
      initNav();
    } catch (eInit) {
      document.title = "游戏专题 · 攻略站";
      var hero = document.querySelector("[data-game-header]");
      if (hero) {
        hero.innerHTML =
          '<div class="game-topic-hero-top"><a href="' +
          GAMES_HREF +
          '" class="game-topic-back">← 返回游戏库</a></div>' +
          '<p class="game-topic-desc">页面加载异常，请刷新或返回游戏库重试。</p>';
      }
    }
  }

  init();
})();
