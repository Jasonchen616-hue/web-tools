/**
 * 攻略分类列表页 — 静态数据 + 分类筛选（不接后端）
 */
(function () {
  var ARTICLE_HREF = "article.html";

  function normCat(s) {
    return String(s || "").replace(/\s+/g, "");
  }

  var FILTER_LABELS = (function () {
    var db = window.SITE_DB;
    if (db && db.categories && db.categories.length) {
      return ["全部"].concat(db.categories.map(function (c) {
        return c.name;
      }));
    }
    return ["全部", "新手入门", "资源采集", "建造/家园", "武器装备", "Boss打法", "地图探索", "联机玩法", "MOD推荐"];
  })();

  var FALLBACK_GUIDES = [
    {
      id: "c01",
      title: "联机版第一天：火把与食物最小闭环",
      game: "饥荒",
      category: "新手入门",
      summary: "天黑前必做事项与探图安全距离建议。",
      difficulty: "简单",
      date: "2026-05-12",
      views: 11200,
    },
  ];

  var GUIDES = (function () {
    var db = window.SITE_DB;
    if (!db || !db.guides || !db.guides.length) return FALLBACK_GUIDES.slice();
    var byId = {};
    db.guides.forEach(function (g) {
      byId[g.id] = g;
    });
    var ids = (db.categoryPage && db.categoryPage.listGuideIds) || [];
    if (!ids.length) return FALLBACK_GUIDES.slice();
    return ids
      .map(function (id) {
        return byId[id];
      })
      .filter(Boolean)
      .map(function (g) {
        return {
          id: g.id,
          title: g.title,
          game: g.gameName,
          category: g.category,
          summary: g.summary,
          difficulty: g.difficulty,
          date: g.date,
          views: g.views,
          href: g.id ? "article.html?id=" + encodeURIComponent(g.id) : "",
        };
      });
  })();

  var SIDEBAR = (function () {
    var db = window.SITE_DB;
    if (db && db.categoryPage && db.categoryPage.sidebar) return db.categoryPage.sidebar;
    return {
      hotCategories: [{ cat: "新手入门", count: 28 }],
      beginner: [{ title: "第一天生存检查清单" }],
      recent: [{ title: "联机版春季青蛙雨排水思路", date: "2026-05-10" }],
    };
  })();

  var state = { category: "全部" };

  function readCatFromUrl() {
    try {
      return (new URLSearchParams(window.location.search).get("cat") || "").trim();
    } catch (e0) {
      return "";
    }
  }

  function resolveCategoryFromParam(raw) {
    if (!raw || raw === "全部") return "全部";
    var i;
    for (i = 0; i < FILTER_LABELS.length; i++) {
      if (FILTER_LABELS[i] === raw) return FILTER_LABELS[i];
    }
    var want = normCat(raw);
    for (i = 0; i < FILTER_LABELS.length; i++) {
      if (normCat(FILTER_LABELS[i]) === want) return FILTER_LABELS[i];
    }
    return "全部";
  }

  function replaceCategoryUrl(cat) {
    try {
      var path = window.location.pathname.split("/").pop() || "category.html";
      if (!cat || cat === "全部") {
        window.history.replaceState(null, "", path);
      } else {
        window.history.replaceState(null, "", path + "?cat=" + encodeURIComponent(cat));
      }
    } catch (e1) {}
  }

  function rowArticleHref(g) {
    if (g && g.id) return "article.html?id=" + encodeURIComponent(g.id);
    return "";
  }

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
    var want = normCat(state.category);
    return GUIDES.filter(function (g) {
      return normCat(g.category) === want;
    });
  }

  function renderChips(container) {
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

  function renderList(container, list) {
    container.innerHTML = list
      .map(function (g) {
        var ah = rowArticleHref(g);
        var titleCell =
          ah
            ? '<a href="' +
              escapeHtml(ah) +
              '" class="category-guide-title">' +
              escapeHtml(g.title) +
              "</a>"
            : '<span class="category-guide-title" title="暂无可用文章">' + escapeHtml(g.title) + "</span>";
        var readCell =
          ah
            ? '<a href="' +
              escapeHtml(ah) +
              '" class="btn btn-sm btn-primary category-guide-btn">阅读</a>'
            : '<span class="btn btn-sm btn-primary category-guide-btn" title="暂无可用文章" style="pointer-events:none;opacity:0.55">阅读</span>';
        return (
          '<li class="category-guide-item">' +
          '<div class="category-guide-main">' +
          titleCell +
          '<p class="category-guide-summary">' +
          escapeHtml(g.summary) +
          "</p>" +
          '<div class="category-guide-meta">' +
          '<span class="category-guide-game">' +
          escapeHtml(g.game) +
          "</span>" +
          '<span class="category-guide-cat">' +
          escapeHtml(g.categoryLabel || g.category) +
          "</span>" +
          '<span class="category-guide-diff">难度 ' +
          escapeHtml(g.difficulty) +
          "</span>" +
          '<time datetime="' +
          escapeHtml(g.date) +
          '">' +
          escapeHtml(g.date) +
          "</time>" +
          '<span class="category-guide-views">阅读 ' +
          formatViews(g.views) +
          "</span></div></div>" +
          readCell +
          "</li>"
        );
      })
      .join("");
  }

  function renderSidebarHot(el) {
    var rows = SIDEBAR.hotCategories
      .map(function (row) {
        return (
          '<li><button type="button" class="category-side-hot-btn" data-cat="' +
          escapeHtml(row.cat) +
          '">' +
          '<span class="category-side-hot-name">' +
          escapeHtml(row.cat) +
          "</span>" +
          '<span class="category-side-hot-count">' +
          row.count +
          " 篇</span></button></li>"
        );
      })
      .join("");
    el.innerHTML =
      '<h2 class="category-aside-title">热门分类</h2>' +
      '<ul class="category-side-list">' +
      rows +
      "</ul>";
  }

  function sidebarBeginnerHref(it, idx) {
    if (it.guideId) return "article.html?id=" + encodeURIComponent(it.guideId);
    var fb = ["c01", "c02", "c03"];
    return "article.html?id=" + encodeURIComponent(fb[idx] != null ? fb[idx] : "c01");
  }

  function sidebarRecentHref(it, idx) {
    if (it.guideId) return "article.html?id=" + encodeURIComponent(it.guideId);
    var fb = ["u01", "u02", "u05"];
    return "article.html?id=" + encodeURIComponent(fb[idx] != null ? fb[idx] : "u01");
  }

  function renderSidebarBeginner(el) {
    var rows = SIDEBAR.beginner
      .map(function (it, idx) {
        var h = sidebarBeginnerHref(it, idx);
        return (
          '<li><a href="' +
          escapeHtml(h) +
          '" class="category-side-link">' +
          escapeHtml(it.title) +
          "</a></li>"
        );
      })
      .join("");
    el.innerHTML =
      '<h2 class="category-aside-title">新手推荐</h2>' +
      '<ul class="category-side-simple">' +
      rows +
      "</ul>";
  }

  function renderSidebarRecent(el) {
    var rows = SIDEBAR.recent
      .map(function (it, idx) {
        var h = sidebarRecentHref(it, idx);
        return (
          '<li><a href="' +
          escapeHtml(h) +
          '" class="category-side-recent-link">' +
          '<span class="category-side-recent-title">' +
          escapeHtml(it.title) +
          "</span>" +
          '<time datetime="' +
          escapeHtml(it.date) +
          '">' +
          escapeHtml(it.date) +
          "</time></a></li>"
        );
      })
      .join("");
    el.innerHTML =
      '<h2 class="category-aside-title">最近更新</h2>' +
      '<ul class="category-side-recent">' +
      rows +
      "</ul>";
  }

  function syncList() {
    var chips = document.getElementById("category-filter-chips");
    var listEl = document.getElementById("category-guide-list");
    var empty = document.getElementById("category-empty");
    if (!chips || !listEl || !empty) return;

    var list = filterGuides();
    renderChips(chips);
    var emptyMsg = empty.querySelector(".category-empty-text");
    if (list.length === 0) {
      listEl.innerHTML = "";
      empty.hidden = false;
      if (emptyMsg) emptyMsg.textContent = "当前分类暂无攻略";
    } else {
      empty.hidden = true;
      renderList(listEl, list);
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
    document.title = "攻略分类 · 攻略站";
    var chips = document.getElementById("category-filter-chips");
    var hotEl = document.querySelector("[data-cat-sidebar-hot]");
    var begEl = document.querySelector("[data-cat-sidebar-beginner]");
    var recEl = document.querySelector("[data-cat-sidebar-recent]");
    if (hotEl) renderSidebarHot(hotEl);
    if (begEl) renderSidebarBeginner(begEl);
    if (recEl) renderSidebarRecent(recEl);

    if (chips) {
      chips.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-cat]");
        if (!btn) return;
        state.category = btn.getAttribute("data-cat") || "全部";
        replaceCategoryUrl(state.category);
        syncList();
      });
    }

    var aside = document.querySelector(".category-aside");
    if (aside) {
      aside.addEventListener("click", function (e) {
        var btn = e.target.closest(".category-side-hot-btn");
        if (!btn) return;
        var cat = btn.getAttribute("data-cat");
        if (!cat) return;
        state.category = cat;
        replaceCategoryUrl(state.category);
        syncList();
        var chipAnchor = document.getElementById("category-filter-chips");
        if (chipAnchor && chipAnchor.scrollIntoView) {
          chipAnchor.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
      });
    }

    state.category = resolveCategoryFromParam(readCatFromUrl());
    replaceCategoryUrl(state.category);
    syncList();
    initNav();
  }

  init();
})();
