/**
 * 攻略文章详情页 — 静态假数据（不接后端）
 * 后续接入真实数据时，可将 ARTICLE 替换为接口响应并复用渲染函数。
 */
(function () {
  var PAGE_ARTICLE = "article.html";

  var ARTICLE = {
    meta: {
      game: "饥荒",
      gameHubHref: "game.html",
      category: "新手入门",
      title: "饥荒联机版：秋季开局生存指南（从第一天到第一次过冬）",
      publishedAt: "2026-05-10",
      views: 8420,
      viewsLabel: "8.4k",
      author: "攻略站编辑（占位）",
      lead:
        "本攻略面向刚接触《饥荒联机版》的玩家，目标是在不依赖 MOD 的前提下，用清晰的节奏完成「探图—收集—建家—过冬」的基础循环。",
    },
    toc: [
      { id: "section-intro", label: "前言" },
      { id: "section-prep", label: "开局准备" },
      { id: "section-gather", label: "资源收集" },
      { id: "section-base", label: "建家建议" },
      { id: "section-mistakes", label: "常见错误" },
      { id: "section-advanced", label: "进阶建议" },
      { id: "section-outro", label: "总结" },
    ],
    sections: [
      {
        id: "section-intro",
        title: "前言",
        blocks: [
          {
            type: "p",
            text:
              "本攻略面向刚接触《饥荒联机版》的玩家，目标是在不依赖 MOD 的前提下，用清晰的节奏完成「探图—收集—建家—过冬」的基础循环。你会学到第一天该做什么、哪些资源优先、以及如何避免新手最常见的翻车点。",
          },
          {
            type: "tip",
            title: "阅读提示",
            text: "游戏随机性很强：地图资源、怪物刷新都会变化。请把本文当作「优先级清单」，遇到特殊情况再灵活调整。",
          },
        ],
      },
      {
        id: "section-prep",
        title: "开局准备",
        blocks: [
          {
            type: "p",
            text:
              "开局的核心不是「立刻建家」，而是先确认周围环境是否安全、资源是否够用。建议第一天以收集基础物资与探明小范围地图为主，天黑前做出火把或篝火。",
          },
          {
            type: "h3",
            text: "角色与出生点检查",
          },
          {
            type: "ul",
            items: [
              "出生点附近是否有牛群、蜘蛛巢、沼泽等高风险区域（先标记，不要硬闯）。",
              "优先收集：树枝、草、燧石；尽快做出斧子与镐子。",
              "若地图较暗或时间推进快，预留 30 秒路程回到临时火点。",
            ],
          },
          {
            type: "code",
            caption: "常用快捷键（占位示例）",
            code: "TAB  地图\n`    控制台（单机调试，联机慎用)\n空格  与最近对象交互",
          },
        ],
      },
      {
        id: "section-gather",
        title: "资源收集",
        blocks: [
          {
            type: "p",
            text:
              "资源收集遵循「先解决生存，再追求效率」。前期最重要的是稳定的食物来源与基础工具链，其次才是背包扩容与战斗装备。",
          },
          {
            type: "h3",
            text: "推荐收集顺序（第 1–3 天）",
          },
          {
            type: "ol",
            items: [
              "草 / 树枝 / 燧石：保证火把、工具与陷阱材料。",
              "浆果丛与胡萝卜：作为过渡食物，别一次性采光（留种再生）。",
              "金子与石头：为科学机器与石火堆做准备。",
            ],
          },
          {
            type: "tip",
            title: "小贴士",
            text: "遇到青蛙雨、猎犬袭击等事件时，优先保命而不是贪资源。带好护甲与走位空间比多捡两根树枝更重要。",
          },
        ],
      },
      {
        id: "section-base",
        title: "建家建议",
        blocks: [
          {
            type: "p",
            text:
              "建家点尽量靠近「资源丰富但威胁可控」的区域：例如靠近矿区但远离大量蜘蛛巢；或靠近森林但留出防火隔离带。联机版建议与队友约定主基地坐标，避免各自分散发育。",
          },
          {
            type: "h3",
            text: "基地最小可用清单",
          },
          {
            type: "ul",
            items: [
              "科学机器 / 炼金引擎（按团队进度决定）。",
              "烹饪锅与冰箱（食材管理与回血效率会明显提升）。",
              "避雷导线与雪球发射器（视地图与季节准备）。",
            ],
          },
        ],
      },
      {
        id: "section-mistakes",
        title: "常见错误",
        blocks: [
          {
            type: "p",
            text: "下面这些问题会显著拖慢节奏，甚至直接导致团灭。建议对照自查。",
          },
          {
            type: "ul",
            items: [
              "第一天走太远：天黑回不来，理智值崩溃或直接被查理带走。",
              "把家建在怪物刷新点中心：后期维护成本极高。",
              "不做食物规划：只吃烤浆果导致回血慢，战斗容错低。",
              "忽视团队分工：所有人都去砍树会导致科技与食物断档。",
            ],
          },
        ],
      },
      {
        id: "section-advanced",
        title: "进阶建议",
        blocks: [
          {
            type: "p",
            text:
              "当你能稳定度过第一个冬季后，可以开始考虑「效率与风险」的平衡：农场布局、蜂箱与养鸟、地下洞穴探索、以及 Boss 节奏。以下内容属于方向性建议，具体打法可另开专题攻略。",
          },
          {
            type: "h3",
            text: "可提前规划的三件事",
          },
          {
            type: "ol",
            items: [
              "冬季前的保暖装备与燃料储备（木材、草根、牛粪等）。",
              "战斗位点：开阔地 + 走位路线，避免被地形卡位。",
              "团队角色：主厨 / 主战斗 / 主科技，减少重复劳动。",
            ],
          },
          {
            type: "code",
            caption: "团队分工示例（占位）",
            code: "A：烹饪 + 农场\nB：探图 + 战斗\nC：科技 + 基地扩建",
          },
        ],
      },
      {
        id: "section-outro",
        title: "总结",
        blocks: [
          {
            type: "p",
            text:
              "饥荒联机版的核心乐趣来自「在不确定中做计划」。先把火把与食物稳住，再逐步扩张基地与科技树；遇到挫折很正常，复盘比硬扛更有效。祝你在永恒领域里活得更久、建得更漂亮。",
          },
          {
            type: "tip",
            title: "下一步",
            text: "你可以继续阅读：冬季保暖与暖石循环、远古科技路线、或各 Boss 的走位拆解（占位链接均使用 #）。",
          },
        ],
      },
    ],
    related: [
      {
        title: "饥荒联机版：春季青蛙雨应对与基地排水思路",
        game: "饥荒",
        category: "建造 / 家园",
        excerpt: "从排水路线到陷阱区规划，降低春季事件对基地的影响。",
        href: "article.html?id=u01",
      },
      {
        title: "饥荒：四季 Boss 刷新机制与走位要点",
        game: "饥荒",
        category: "Boss 打法",
        excerpt: "用时间轴理解 Boss 窗口期，附基础走位与装备门槛。",
        href: "article.html?id=u09",
      },
      {
        title: "饥荒联机版：厨房与食材转化效率表（占位）",
        game: "饥荒",
        category: "新手入门",
        excerpt: "烹饪锅配方思路与回血优先级，适合刚搭好厨房的玩家。",
        href: "article.html?id=u05",
      },
      {
        title: "方舟孤岛：前期资源点与安全发育路线（占位）",
        game: "方舟：生存进化",
        category: "资源采集",
        excerpt: "跨游戏对比向：如何借鉴「分区发育」思路（静态示例）。",
        href: "article.html?id=u15",
      },
    ],
  };

  function readGuideIdFromUrl() {
    try {
      var p = new URLSearchParams(window.location.search);
      return (p.get("id") || "").trim();
    } catch (e0) {
      return "";
    }
  }

  function getSiteGuides() {
    return (window.SITE_DB && window.SITE_DB.guides) || [];
  }

  /** 仅当 URL 带有效 id 且在 guides 中存在时返回该条，否则 null（不再回退到首条）。 */
  function resolveArticleGuide(guides) {
    var qid = readGuideIdFromUrl();
    if (!qid) return null;
    if (!guides || !guides.length) return null;
    for (var i = 0; i < guides.length; i++) {
      if (guides[i].id === qid) return guides[i];
    }
    return null;
  }

  function formatViewsLabel(n) {
    if (typeof n !== "number" || isNaN(n)) return String(n);
    if (n >= 10000) return (n / 10000).toFixed(1) + "万";
    return String(n);
  }

  function buildMetaFromGuide(guide) {
    var kind = (guide.type && String(guide.type).trim()) || (guide.searchKind && String(guide.searchKind).trim()) || "";
    return {
      game: guide.gameName,
      gameHubHref: guide.gameId
        ? "game.html?id=" + encodeURIComponent(guide.gameId)
        : "game.html",
      category: guide.categoryLabel || guide.category,
      title: guide.title,
      publishedAt: guide.date,
      views: guide.views,
      viewsLabel: formatViewsLabel(guide.views),
      author: "攻略站编辑（占位）",
      lead: guide.summary || "",
      searchKind: kind,
      difficulty: guide.difficulty || "",
    };
  }

  function normArticleCat(s) {
    return String(s || "").replace(/\s+/g, "");
  }

  function buildRelatedFromDb(current, guides) {
    var cid = current.id;
    var cgame = current.gameId;
    var ccat = normArticleCat(current.category);
    var picked = [];
    function hasId(id) {
      return picked.some(function (p) {
        return p.id === id;
      });
    }
    function pushGuide(g) {
      if (picked.length >= 4 || !g || g.id === cid || hasId(g.id)) return;
      picked.push({
        id: g.id,
        title: g.title,
        game: g.gameName,
        category: g.categoryLabel || g.category,
        excerpt: g.summary || "",
        href: g.id ? "article.html?id=" + encodeURIComponent(g.id) : "",
      });
    }
    var ranked = guides
      .filter(function (g) {
        return g.id !== cid;
      })
      .map(function (g) {
        var score = 0;
        if (normArticleCat(g.category) === ccat) score += 2;
        if (g.gameId === cgame) score += 1;
        return { g: g, score: score };
      })
      .sort(function (a, b) {
        if (b.score !== a.score) return b.score - a.score;
        return 0;
      });
    ranked.forEach(function (x) {
      if (x.score > 0) pushGuide(x.g);
    });
    ranked.forEach(function (x) {
      pushGuide(x.g);
    });
    return picked.map(function (p) {
      return { id: p.id, title: p.title, game: p.game, category: p.category, excerpt: p.excerpt, href: p.href };
    });
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function proseBodySourceFromGuide(guide) {
    var c = guide.content != null ? String(guide.content).trim() : "";
    var s = guide.summary != null ? String(guide.summary).trim() : "";
    if (c && c !== s) return c;
    if (c) return c + "\n\n（静态示例：更多章节与配图可由数据源写入 content 字段后展示。）";
    return s || "（暂无正文。）";
  }

  function renderProseFromPlainText(text) {
    var parts = String(text || "")
      .split(/\n\n+/)
      .map(function (p) {
        return p.trim();
      })
      .filter(Boolean);
    if (!parts.length) return "";
    return (
      '<section class="prose-section" id="section-body" aria-labelledby="section-body-heading">' +
      '<h2 class="prose-h2" id="section-body-heading">正文</h2>' +
      parts
        .map(function (p) {
          return "<p>" + escapeHtml(p) + "</p>";
        })
        .join("") +
      "</section>"
    );
  }

  function guideReadingToc() {
    return [{ id: "section-body", label: "正文" }];
  }

  function renderHero(meta) {
    var gameHtml;
    if (meta.gameHubHref) {
      gameHtml =
        '<a href="' +
        escapeHtml(meta.gameHubHref) +
        '" class="article-game">' +
        escapeHtml(meta.game) +
        "</a>";
    } else {
      gameHtml = '<span class="article-game">' + escapeHtml(meta.game) + "</span>";
    }
    return (
      '<div class="article-hero-inner">' +
      '<p class="article-breadcrumb">' +
      gameHtml +
      '<span class="article-breadcrumb-sep" aria-hidden="true">/</span>' +
      '<span class="article-category">' +
      escapeHtml(meta.category) +
      "</span></p>" +
      '<h1 id="article-title" class="article-title">' +
      escapeHtml(meta.title) +
      "</h1>" +
      (meta.lead
        ? '<p class="article-lead">' + escapeHtml(meta.lead) + "</p>"
        : "") +
      '<dl class="article-meta">' +
      (meta.searchKind
        ? "<div><dt>类型</dt><dd>" + escapeHtml(meta.searchKind) + "</dd></div>"
        : "") +
      (meta.difficulty
        ? "<div><dt>难度</dt><dd>" + escapeHtml(meta.difficulty) + "</dd></div>"
        : "") +
      "<div><dt>发布</dt><dd><time datetime=\"" +
      escapeHtml(meta.publishedAt) +
      "\">" +
      escapeHtml(meta.publishedAt) +
      "</time></dd></div>" +
      "<div><dt>阅读</dt><dd>" +
      escapeHtml(meta.viewsLabel || String(meta.views)) +
      "</dd></div>" +
      "<div><dt>作者</dt><dd>" +
      escapeHtml(meta.author) +
      "</dd></div>" +
      "</dl></div>"
    );
  }

  function renderMissingArticleHero() {
    return (
      '<div class="article-hero-inner">' +
      '<p class="article-breadcrumb">' +
      '<a href="index.html" class="article-game">首页</a>' +
      '<span class="article-breadcrumb-sep" aria-hidden="true">/</span>' +
      '<span class="article-category">提示</span></p>' +
      '<h1 id="article-title" class="article-title">文章不存在或已下架</h1>' +
      '<p class="article-lead">链接缺少文章 ID、ID 无效或该篇已下架。请从首页、攻略分类或搜索继续浏览。</p>' +
      '<dl class="article-meta">' +
      '<div><dt>说明</dt><dd>打开文章需使用 article.html?id=文章ID 形式的链接。</dd></div>' +
      "</dl></div>"
    );
  }

  function renderToc(items) {
    return (
      '<ol class="toc-list">' +
      items
        .map(function (it) {
          return (
            '<li><a class="toc-link" href="#' +
            escapeHtml(it.id) +
            '">' +
            escapeHtml(it.label) +
            "</a></li>"
          );
        })
        .join("") +
      "</ol>"
    );
  }

  function renderBlock(block) {
    if (block.type === "p") {
      return "<p>" + escapeHtml(block.text) + "</p>";
    }
    if (block.type === "h3") {
      return '<h3 class="prose-h3">' + escapeHtml(block.text) + "</h3>";
    }
    if (block.type === "ul") {
      return (
        "<ul>" +
        block.items.map(function (line) {
          return "<li>" + escapeHtml(line) + "</li>";
        }).join("") +
        "</ul>"
      );
    }
    if (block.type === "ol") {
      return (
        "<ol>" +
        block.items.map(function (line) {
          return "<li>" + escapeHtml(line) + "</li>";
        }).join("") +
        "</ol>"
      );
    }
    if (block.type === "tip") {
      return (
        '<aside class="prose-tip">' +
        (block.title ? '<strong class="prose-tip-title">' + escapeHtml(block.title) + "</strong>" : "") +
        "<p>" +
        escapeHtml(block.text) +
        "</p></aside>"
      );
    }
    if (block.type === "code") {
      return (
        '<figure class="prose-code-wrap">' +
        (block.caption ? "<figcaption>" + escapeHtml(block.caption) + "</figcaption>" : "") +
        "<pre class=\"prose-pre\"><code>" +
        escapeHtml(block.code) +
        "</code></pre></figure>"
      );
    }
    return "";
  }

  function renderSections(sections) {
    return sections
      .map(function (sec) {
        var inner = sec.blocks.map(renderBlock).join("");
        return (
          '<section class="prose-section" id="' +
          escapeHtml(sec.id) +
          '" aria-labelledby="' +
          escapeHtml(sec.id) +
          '-heading">' +
          '<h2 class="prose-h2" id="' +
          escapeHtml(sec.id) +
          '-heading">' +
          escapeHtml(sec.title) +
          "</h2>" +
          inner +
          "</section>"
        );
      })
      .join("");
  }

  function renderRelated(list) {
    return list
      .map(function (item) {
        var href =
          item.href && String(item.href).indexOf("article.html?id=") === 0
            ? item.href
            : item.id
              ? PAGE_ARTICLE + "?id=" + encodeURIComponent(item.id)
              : "";
        var innerTitle =
          '<h3 class="related-card-title">' +
          escapeHtml(item.title) +
          "</h3>" +
          '<p class="related-card-meta">' +
          escapeHtml(item.game) +
          ' · <span>' +
          escapeHtml(item.category) +
          "</span></p>" +
          '<p class="related-card-excerpt">' +
          escapeHtml(item.excerpt) +
          "</p>";
        var wrap =
          href
            ? '<a href="' + escapeHtml(href) + '" class="related-card-link">' + innerTitle + "</a>"
            : '<div class="related-card-link" title="暂无可用文章" style="pointer-events:none;opacity:0.65">' +
              innerTitle +
              "</div>";
        return '<article class="related-card">' + wrap + "</article>";
      })
      .join("");
  }

  function mount() {
    var heroEl = document.querySelector("[data-article-hero]");
    var bodyEl = document.querySelector("[data-article-body]");
    var tocEl = document.querySelector("[data-article-toc]");
    var relatedEl = document.querySelector("[data-related]");
    if (!heroEl || !bodyEl || !tocEl || !relatedEl) return;

    var layout = document.querySelector("[data-article-main]");
    var relatedSec = document.querySelector(".article-related");

    try {
      var guides = getSiteGuides();
      var activeGuide = resolveArticleGuide(guides);

      if (!activeGuide) {
        document.title = "文章不存在或已下架 · 攻略站";
        heroEl.innerHTML = renderMissingArticleHero();
        bodyEl.innerHTML = "";
        tocEl.innerHTML = "";
        relatedEl.innerHTML = "";
        if (layout) layout.hidden = true;
        if (relatedSec) relatedSec.hidden = true;
        return;
      }

      if (layout) layout.hidden = false;
      if (relatedSec) relatedSec.hidden = false;

      var meta = buildMetaFromGuide(activeGuide);
      var relatedList = [];
      if (guides.length > 1) {
        relatedList = buildRelatedFromDb(activeGuide, guides);
      }
      if (!relatedList.length) {
        relatedList = ARTICLE.related.map(function (item) {
          return {
            title: item.title,
            game: item.game,
            category: item.category,
            excerpt: item.excerpt,
            href:
              item.href && String(item.href).indexOf("article.html?id=") === 0
                ? item.href
                : "",
          };
        });
      }

      document.title = meta.title + " · 攻略站";
      heroEl.innerHTML = renderHero(meta);
      tocEl.innerHTML = renderToc(guideReadingToc());
      bodyEl.innerHTML = renderProseFromPlainText(proseBodySourceFromGuide(activeGuide));
      relatedEl.innerHTML = renderRelated(relatedList);
    } catch (errMount) {
      document.title = "文章不存在或已下架 · 攻略站";
      heroEl.innerHTML = renderMissingArticleHero();
      bodyEl.innerHTML = "";
      tocEl.innerHTML = "";
      relatedEl.innerHTML = "";
      if (layout) layout.hidden = true;
      if (relatedSec) relatedSec.hidden = true;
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

  mount();
  initNav();
})();
