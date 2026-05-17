/**
 * 搜索攻略页 — 静态假数据 + 关键词与类型筛选（不接后端）
 */
(function () {
  var ARTICLE_HREF = "article.html";

  var TYPE_LABELS = ["全部", "游戏", "攻略", "新手", "进阶", "热门"];

  var RESULTS = (function () {
    var db = window.SITE_DB;
    if (!db || !db.guides || !db.guides.length) {
      return [
        {
          id: "u01",
          title: "饥荒联机版：春季青蛙雨与基地排水",
          game: "饥荒",
          category: "建造 / 家园",
          summary: "排水路线与陷阱区规划。",
          date: "2026-05-10",
          views: 18420,
          kind: "攻略",
          href: "article.html?id=u01",
        },
      ];
    }
    return db.guides.map(function (g) {
      var kind = (g.type && String(g.type).trim()) || (g.searchKind && String(g.searchKind).trim()) || "攻略";
      return {
        id: g.id,
        title: g.title,
        game: g.gameName,
        category: g.categoryLabel || g.category,
        summary: g.summary,
        date: g.date,
        views: g.views,
        kind: kind,
        href: g.id ? "article.html?id=" + encodeURIComponent(g.id) : "",
      };
    });
  })();

  var state = {
    query: "",
    type: "全部",
  };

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

  function normalize(s) {
    return String(s).trim().toLowerCase();
  }

  function readQueryParam() {
    try {
      var params = new URLSearchParams(window.location.search);
      return (params.get("q") || "").trim();
    } catch (e) {
      return "";
    }
  }

  function readTypeParam() {
    try {
      return (new URLSearchParams(window.location.search).get("type") || "").trim();
    } catch (e1) {
      return "";
    }
  }

  function normalizeTypeParam(raw) {
    if (!raw) return "全部";
    var k;
    for (k = 0; k < TYPE_LABELS.length; k++) {
      if (TYPE_LABELS[k] === raw) return TYPE_LABELS[k];
    }
    return "全部";
  }

  function replaceSearchUrl() {
    try {
      var path = window.location.pathname.split("/").pop() || "search.html";
      var parts = [];
      var qTrim = (state.query || "").trim();
      if (qTrim) parts.push("q=" + encodeURIComponent(qTrim));
      if (state.type && state.type !== "全部") parts.push("type=" + encodeURIComponent(state.type));
      window.history.replaceState(null, "", parts.length ? path + "?" + parts.join("&") : path);
    } catch (e2) {}
  }

  function applyFilters() {
    var q = normalize(state.query);
    return RESULTS.filter(function (r) {
      if (state.type !== "全部" && r.kind !== state.type) return false;
      if (!q) return true;
      var blob = normalize(r.title + " " + r.game + " " + r.category + " " + r.summary);
      return blob.indexOf(q) !== -1;
    });
  }

  function renderChips(container) {
    container.innerHTML = TYPE_LABELS.map(function (label) {
      var active = state.type === label;
      return (
        '<button type="button" class="games-chip' +
        (active ? " is-active" : "") +
        '" data-search-type="' +
        escapeHtml(label) +
        '">' +
        escapeHtml(label) +
        "</button>"
      );
    }).join("");
  }

  function searchArticleHref(r) {
    return r && r.id ? "article.html?id=" + encodeURIComponent(r.id) : "";
  }

  function renderList(container, list) {
    container.innerHTML = list
      .map(function (r) {
        var ah = searchArticleHref(r);
        var titleCell =
          ah
            ? '<a href="' +
              escapeHtml(ah) +
              '" class="search-item-title">' +
              escapeHtml(r.title) +
              "</a>"
            : '<span class="search-item-title" title="暂无可用文章">' + escapeHtml(r.title) + "</span>";
        var readCell =
          ah
            ? '<a href="' +
              escapeHtml(ah) +
              '" class="btn btn-sm btn-primary search-item-btn">阅读</a>'
            : '<span class="btn btn-sm btn-primary search-item-btn" title="暂无可用文章" style="pointer-events:none;opacity:0.55">阅读</span>';
        return (
          '<li class="search-item">' +
          '<div class="search-item-main">' +
          titleCell +
          '<p class="search-item-summary">' +
          escapeHtml(r.summary) +
          "</p>" +
          '<div class="search-item-meta">' +
          '<span class="search-item-game">' +
          escapeHtml(r.game) +
          "</span>" +
          '<span class="search-item-cat">' +
          escapeHtml(r.category) +
          "</span>" +
          '<span class="search-item-kind">' +
          escapeHtml(r.kind) +
          "</span>" +
          '<time datetime="' +
          escapeHtml(r.date) +
          '">' +
          escapeHtml(r.date) +
          "</time>" +
          '<span class="search-item-views">阅读 ' +
          formatViews(r.views) +
          "</span></div></div>" +
          readCell +
          "</li>"
        );
      })
      .join("");
  }

  function sync() {
    var chips = document.getElementById("search-type-chips");
    var listEl = document.getElementById("search-result-list");
    var empty = document.getElementById("search-empty");
    var countEl = document.getElementById("search-result-count");
    if (!chips || !listEl || !empty || !countEl) return;

    var list = applyFilters();
    renderChips(chips);
    countEl.textContent = "找到 " + list.length + " 条相关结果";

    var emptyMsg = empty.querySelector(".search-empty-text");
    if (list.length === 0) {
      listEl.innerHTML = "";
      empty.hidden = false;
      if (emptyMsg) emptyMsg.textContent = "没有找到相关攻略";
    } else {
      empty.hidden = true;
      renderList(listEl, list);
    }
  }

  function runSearchFromInput() {
    var inp = document.getElementById("search-page-query");
    if (!inp) return;
    state.query = inp.value;
    replaceSearchUrl();
    sync();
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

  function bindHeaderSearchRedirect() {
    var navInp = document.querySelector(".header-search input");
    if (!navInp || navInp.dataset.searchNavBound) return;
    navInp.dataset.searchNavBound = "1";
    navInp.addEventListener("keydown", function (e) {
      if (e.key !== "Enter") return;
      e.preventDefault();
      var q = (navInp.value || "").trim();
      window.location.href = q ? "search.html?q=" + encodeURIComponent(q) : "search.html";
    });
  }

  function init() {
    document.title = "搜索攻略 · 攻略站";
    var pageInp = document.getElementById("search-page-query");
    var btn = document.getElementById("search-page-submit");
    var chips = document.getElementById("search-type-chips");

    var initialQ = readQueryParam();
    var initialType = normalizeTypeParam(readTypeParam());
    if (pageInp) pageInp.value = initialQ;
    state.query = initialQ;
    state.type = initialType;
    replaceSearchUrl();

    if (btn) btn.addEventListener("click", runSearchFromInput);
    if (pageInp) {
      pageInp.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
          e.preventDefault();
          runSearchFromInput();
        }
      });
    }

    if (chips) {
      chips.addEventListener("click", function (e) {
        var b = e.target.closest("[data-search-type]");
        if (!b) return;
        state.type = b.getAttribute("data-search-type") || "全部";
        replaceSearchUrl();
        sync();
      });
    }

    bindHeaderSearchRedirect();
    sync();
    initNav();
  }

  init();
})();
