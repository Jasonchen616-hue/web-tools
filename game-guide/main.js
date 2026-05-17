(function () {
  function gameTopicHref(g) {
    if (g && g.href) return g.href;
    if (g && g.id) return "game.html?id=" + encodeURIComponent(g.id);
    return "game.html";
  }

  function articleEntryHref(g) {
    if (g && g.id) return "article.html?id=" + encodeURIComponent(g.id);
    return "";
  }

  function buildHomeFromDb(db) {
    var games = db.games || [];
    var guides = db.guides || [];
    var byId = {};
    guides.forEach(function (g) {
      byId[g.id] = g;
    });
    function gById(id) {
      return byId[id];
    }
    var home = db.home || {};

    var hotGames = (home.hotGameIds || [])
      .map(function (id) {
        var g = games.find(function (x) {
          return x.id === id;
        });
        if (!g) return null;
      return {
        id: g.id,
        name: g.name,
        genre: g.genre || (g.types || []).join(" / "),
        guideCount: g.guideCount,
        coverHue: g.coverTone != null ? g.coverTone : g.coverHue,
        href: gameTopicHref(g),
        cover: g.cover != null ? g.cover : "",
        coverAlt: g.coverAlt || g.name + "封面",
        coverSource: g.coverSource != null ? g.coverSource : "",
      };
      })
      .filter(Boolean);

    var latestGuides = (home.latestGuideIds || [])
      .map(function (id) {
        var g = gById(id);
        if (!g) return null;
        return {
          id: g.id,
          title: g.title,
          game: g.gameName,
          gameId: g.gameId,
          category: g.categoryLabel || g.category,
          date: g.date,
          views: g.views,
          href: articleEntryHref(g),
        };
      })
      .filter(Boolean);

    var hotGuides = (home.hotGuideRank || [])
      .map(function (row, i) {
        var g = gById(row.guideId);
        if (!g) return null;
        return {
          id: g.id,
          rank: i + 1,
          title: g.title,
          game: g.gameName,
          gameId: g.gameId,
          heat: row.heat,
          href: articleEntryHref(g),
        };
      })
      .filter(Boolean);

    var beginnerGuides = (home.beginner || [])
      .map(function (row) {
        var g = gById(row.guideId);
        if (!g) return null;
        return {
          id: g.id,
          title: g.title,
          game: g.gameName,
          gameId: g.gameId,
          tag: row.tag,
          href: articleEntryHref(g),
        };
      })
      .filter(Boolean);

    return {
      hotGames: hotGames,
      categories: db.categories || [],
      latestGuides: latestGuides,
      hotGuides: hotGuides,
      beginnerGuides: beginnerGuides,
    };
  }

  var data = null;
  if (window.SITE_DB && window.SITE_DB.home) {
    try {
      data = buildHomeFromDb(window.SITE_DB);
    } catch (e1) {
      data = null;
    }
  }
  if (!data && window.SITE_DATA) {
    data = window.SITE_DATA;
  }
  if (!data) {
    data = {
      hotGames: [],
      categories: [],
      latestGuides: [],
      hotGuides: [],
      beginnerGuides: [],
    };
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

  function renderGameCoverMarkup(g, coverClass) {
    var hue = g.coverHue != null ? g.coverHue : 200;
    var alt = escapeHtml(g.coverAlt || g.name + "封面");
    var src = g.cover != null ? String(g.cover).trim() : "";
    var hasImg = !!src;
    var wrapClass = coverClass + " game-cover-wrap" + (hasImg ? " game-cover-wrap--has-img" : "");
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

  function mountHotGames(el) {
    el.innerHTML = data.hotGames
      .map(function (g) {
        return (
          '<article class="game-card">' +
          renderGameCoverMarkup(g, "game-cover") +
          '<div class="game-body">' +
          '<h3 class="game-name">' +
          escapeHtml(g.name) +
          "</h3>" +
          '<p class="game-genre">' +
          escapeHtml(g.genre) +
          "</p>" +
          '<p class="game-meta"><span>' +
          g.guideCount +
          "</span> 篇攻略</p>" +
          '<a href="' +
          escapeHtml(gameTopicHref(g)) +
          '" class="btn btn-sm btn-primary game-btn">进入攻略</a>' +
          "</div></article>"
        );
      })
      .join("");
  }

  function mountCategories(el) {
    el.innerHTML = data.categories
      .map(function (c) {
        return (
          '<a href="category.html?cat=' +
          encodeURIComponent(c.name) +
          '" class="category-card">' +
          '<span class="category-icon" aria-hidden="true">' +
          c.icon +
          "</span>" +
          '<span class="category-name">' +
          escapeHtml(c.name) +
          "</span></a>"
        );
      })
      .join("");
  }

  function mountLatestGuides(el) {
    el.innerHTML = data.latestGuides
      .map(function (g) {
        var ah = articleEntryHref(g);
        var titleCell =
          ah
            ? '<a href="' + escapeHtml(ah) + '" class="guide-title">' + escapeHtml(g.title) + "</a>"
            : '<span class="guide-title" title="暂无可用文章">' + escapeHtml(g.title) + "</span>";
        return (
          '<li class="guide-row">' +
          '<div class="guide-row-main">' +
          titleCell +
          '<div class="guide-meta">' +
          '<span class="guide-game">' +
          escapeHtml(g.game) +
          "</span>" +
          '<span class="guide-cat">' +
          escapeHtml(g.category) +
          "</span>" +
          '<time datetime="' +
          escapeHtml(g.date) +
          '">' +
          escapeHtml(g.date) +
          "</time>" +
          "</div></div>" +
          '<span class="guide-views">阅读 ' +
          formatViews(g.views) +
          "</span></li>"
        );
      })
      .join("");
  }

  function mountHotGuides(el) {
    el.innerHTML = data.hotGuides
      .map(function (g) {
        var ah = articleEntryHref(g);
        var titleCell =
          ah
            ? '<a href="' + escapeHtml(ah) + '" class="rank-title">' + escapeHtml(g.title) + "</a>"
            : '<span class="rank-title" title="暂无可用文章">' + escapeHtml(g.title) + "</span>";
        return (
          '<li class="rank-item">' +
          '<span class="rank-num rank-num--' +
          (g.rank <= 3 ? "top" : "rest") +
          '">' +
          g.rank +
          "</span>" +
          '<div class="rank-body">' +
          titleCell +
          '<div class="rank-sub">' +
          '<span>' +
          escapeHtml(g.game) +
          "</span>" +
          '<span class="rank-heat">热度 ' +
          escapeHtml(g.heat) +
          "</span></div></div></li>"
        );
      })
      .join("");
  }

  function mountBeginnerGuides(el) {
    el.innerHTML = data.beginnerGuides
      .map(function (g) {
        var ah = articleEntryHref(g);
        var inner =
          '<span class="beginner-item-title">' +
          escapeHtml(g.title) +
          "</span>" +
          '<span class="beginner-item-meta">' +
          escapeHtml(g.game) +
          ' · <span class="beginner-tag">' +
          escapeHtml(g.tag) +
          "</span></span>";
        var wrap =
          ah
            ? '<a href="' + escapeHtml(ah) + '" class="beginner-link">' + inner + "</a>"
            : '<span class="beginner-link" title="暂无可用文章">' + inner + "</span>";
        return '<li class="beginner-item">' + wrap + "</li>";
      })
      .join("");
  }

  var mounts = {
    hotGames: mountHotGames,
    categories: mountCategories,
    latestGuides: mountLatestGuides,
    hotGuides: mountHotGuides,
    beginnerGuides: mountBeginnerGuides,
  };

  document.querySelectorAll("[data-mount]").forEach(function (el) {
    var key = el.getAttribute("data-mount");
    if (mounts[key]) mounts[key](el);
  });

  var navToggle = document.querySelector(".nav-toggle");
  var mainNav = document.getElementById("main-nav");
  if (navToggle && mainNav) {
    navToggle.addEventListener("click", function () {
      var open = mainNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  function goSearchPage(q) {
    var t = (q || "").trim();
    window.location.href = t ? "search.html?q=" + encodeURIComponent(t) : "search.html";
  }

  var navSearchInp = document.querySelector(".header-search input");
  if (navSearchInp) {
    navSearchInp.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        e.preventDefault();
        goSearchPage(navSearchInp.value);
      }
    });
  }

  var heroInp = document.querySelector(".hero-search-input");
  var heroBtn = document.querySelector(".hero-search-btn");
  if (heroInp) {
    heroInp.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        e.preventDefault();
        goSearchPage(heroInp.value);
      }
    });
  }
  if (heroBtn && heroInp) {
    heroBtn.addEventListener("click", function () {
      goSearchPage(heroInp.value);
    });
  }
})();
