/**
 * 游戏库页 — 静态数据 + 前端筛选（不接后端）
 */
(function () {
  var TYPE_FILTERS = ["全部", "生存", "沙盒", "开放世界", "多人联机", "恐怖生存"];

  var FALLBACK_GAMES = [
    {
      id: "g1",
      name: "饥荒",
      types: ["生存", "多人联机"],
      desc: "手绘风生存冒险，四季与理智管理是核心节奏。",
      guideCount: 128,
      heat: "高",
      href: "game.html?id=g1",
      coverHue: 28,
      cover: "",
      coverAlt: "饥荒封面",
      coverSource: "",
    },
    {
      id: "g2",
      name: "方舟：生存进化",
      types: ["生存", "开放世界", "多人联机"],
      desc: "驯养恐龙与科技树并进的大型沙盒生存。",
      guideCount: 210,
      heat: "极高",
      href: "game.html?id=g2",
      coverHue: 168,
      cover: "",
      coverAlt: "方舟：生存进化封面",
      coverSource: "",
    },
  ];

  var GAMES = (function () {
    var db = window.SITE_DB;
    if (!db || !db.games || !db.games.length) return FALLBACK_GAMES;
    return db.games.map(function (g) {
      var types = g.types || [];
      var tags = g.tags && g.tags.length ? g.tags : types;
      return {
        id: g.id,
        name: g.name,
        types: types,
        tags: tags,
        desc: g.desc || g.description || "",
        guideCount: g.guideCount,
        heat: g.heat,
        href: g.href || (g.id ? "game.html?id=" + encodeURIComponent(g.id) : "game.html"),
        coverHue: g.coverTone != null ? g.coverTone : g.coverHue != null ? g.coverHue : 200,
        cover: g.cover != null ? g.cover : "",
        coverAlt: g.coverAlt || g.name + "封面",
        coverSource: g.coverSource != null ? g.coverSource : "",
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

  function normalize(s) {
    return String(s).trim().toLowerCase();
  }

  function filterGames() {
    var q = normalize(state.query);
    return GAMES.filter(function (g) {
      if (q && normalize(g.name).indexOf(q) === -1) return false;
      if (state.type !== "全部" && g.types.indexOf(state.type) === -1) return false;
      return true;
    });
  }

  function renderChips(container) {
    container.innerHTML = TYPE_FILTERS.map(function (label) {
      var active = state.type === label;
      return (
        '<button type="button" class="games-chip' +
        (active ? " is-active" : "") +
        '" data-type="' +
        escapeHtml(label) +
        '">' +
        escapeHtml(label) +
        "</button>"
      );
    }).join("");
  }

  function renderGameCoverMarkup(g) {
    var hue = g.coverHue != null ? g.coverHue : 200;
    var alt = escapeHtml(g.coverAlt || g.name + "封面");
    var src = g.cover != null ? String(g.cover).trim() : "";
    var hasImg = !!src;
    var wrapClass = "games-card-cover game-cover-wrap" + (hasImg ? " game-cover-wrap--has-img" : "");
    var img =
      hasImg
        ? '<img class="game-cover-photo" src="' +
          escapeHtml(src) +
          '" alt="' +
          alt +
          '" loading="lazy" decoding="async" onerror="var w=this.closest(\'.game-cover-wrap\');if(w){w.classList.remove(\'game-cover-wrap--has-img\');}this.remove();">'
        : "";
    return (
      '<div class="' +
      wrapClass +
      '" style="--cover-hue:' +
      hue +
      'deg" role="img" aria-label="' +
      escapeHtml(g.name) +
      (hasImg ? " 封面" : " 封面占位") +
      '">' +
      img +
      "</div>"
    );
  }

  function renderGrid(container, list) {
    container.innerHTML = list
      .map(function (g) {
        var tags = g.types
          .map(function (t) {
            return '<span class="games-card-tag">' + escapeHtml(t) + "</span>";
          })
          .join("");
        return (
          '<article class="games-card">' +
          renderGameCoverMarkup(g) +
          '<div class="games-card-body">' +
          '<h2 class="games-card-name">' +
          escapeHtml(g.name) +
          "</h2>" +
          '<div class="games-card-tags">' +
          tags +
          "</div>" +
          '<p class="games-card-desc">' +
          escapeHtml(g.desc) +
          "</p>" +
          '<dl class="games-card-stats">' +
          "<div><dt>攻略</dt><dd>" +
          g.guideCount +
          " 篇</dd></div>" +
          "<div><dt>热度</dt><dd>" +
          escapeHtml(g.heat) +
          "</dd></div>" +
          "</dl>" +
          '<a href="' +
          escapeHtml(g.href || (g.id ? "game.html?id=" + encodeURIComponent(g.id) : "game.html")) +
          '" class="btn btn-sm btn-primary games-card-btn">进入攻略</a>' +
          "</div></article>"
        );
      })
      .join("");
  }

  function syncUI() {
    var grid = document.getElementById("games-grid");
    var empty = document.getElementById("games-empty");
    var chips = document.getElementById("games-type-chips");
    if (!grid || !empty || !chips) return;

    var list = filterGames();
    renderChips(chips);
    if (list.length === 0) {
      grid.innerHTML = "";
      empty.hidden = false;
    } else {
      empty.hidden = true;
      renderGrid(grid, list);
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
    var search = document.getElementById("games-search");
    var chips = document.getElementById("games-type-chips");
    if (!search || !chips) return;

    search.addEventListener("input", function () {
      state.query = search.value;
      syncUI();
    });

    chips.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-type]");
      if (!btn) return;
      state.type = btn.getAttribute("data-type") || "全部";
      syncUI();
    });

    syncUI();
    initNav();
  }

  init();
})();
