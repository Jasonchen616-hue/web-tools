(function () {
  "use strict";

  var DATA_FILES = [
    "site-data.js",
    "data.js",
    "dont-starve-guides.js",
    "games.js",
    "main.js",
  ];

  var tableBody = document.getElementById("table-body");
  var metaEl = document.getElementById("meta");
  var hintEl = document.getElementById("hint");
  var sourcesEl = document.getElementById("sources");
  var btnCopy = document.getElementById("btn-copy");
  var btnJson = document.getElementById("btn-json");
  var btnTxt = document.getElementById("btn-txt");

  var games = [];
  var loadWarnings = [];
  var loadSources = [];

  function showHint(message, kind) {
    if (!message) {
      hintEl.hidden = true;
      hintEl.textContent = "";
      hintEl.className = "hint";
      return;
    }
    hintEl.hidden = false;
    hintEl.textContent = message;
    hintEl.className = "hint hint--" + (kind || "info");
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function slugify(text) {
    return String(text || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[''`]/g, "")
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "");
  }

  function isSlugLike(value) {
    if (!value || typeof value !== "string") return false;
    if (/^g\d+$/i.test(value)) return false;
    return /^[a-z][a-z0-9]*(-[a-z0-9]+)*$/i.test(value);
  }

  function pickEnglishName(item) {
    return (
      item.originalName ||
      item.englishName ||
      item.nameEn ||
      item.enName ||
      ""
    );
  }

  function pickDisplayName(item) {
    var en = pickEnglishName(item);
    return en || item.name || item.title || "";
  }

  function pickCategory(item) {
    if (item.category && String(item.category).trim()) return String(item.category).trim();
    if (item.genre && String(item.genre).trim()) return String(item.genre).trim();
    if (Array.isArray(item.types) && item.types.length) return item.types.join(" / ");
    if (Array.isArray(item.tags) && item.tags.length) return item.tags.join(" / ");
    return "";
  }

  function pickCover(item) {
    var v = item.cover || item.image || item.thumbnail || item.coverSource || "";
    return v == null ? "" : String(v);
  }

  function resolveSlug(item) {
    if (item.slug && String(item.slug).trim()) return String(item.slug).trim();
    if (isSlugLike(item.id)) return String(item.id).trim();
    var fromEn = slugify(pickEnglishName(item));
    if (fromEn) return fromEn;
    var fromName = slugify(item.name || item.title);
    if (fromName) return fromName;
    if (item.id) return String(item.id).trim();
    return "";
  }

  function looksLikeGameObject(obj) {
    if (!obj || typeof obj !== "object" || Array.isArray(obj)) return false;
    var hasName = !!(obj.name || obj.title);
    var hasId = !!(obj.slug || obj.id);
    var gameKeys =
      "cover" in obj ||
      "image" in obj ||
      "thumbnail" in obj ||
      "types" in obj ||
      "tags" in obj ||
      "genre" in obj ||
      "guideCount" in obj ||
      "description" in obj ||
      "desc" in obj ||
      "href" in obj;
    return hasName && (hasId || gameKeys);
  }

  function normalizeGame(raw, source) {
    if (!looksLikeGameObject(raw)) return null;
    var name = String(raw.name || raw.title || "").trim();
    if (!name) return null;
    var slug = resolveSlug(raw);
    if (!slug) {
      console.warn("[export-game-list] 无法生成 slug，已跳过：", raw, "来源:", source);
      return null;
    }
    return {
      name: pickDisplayName(raw),
      localName: name,
      slug: slug,
      category: pickCategory(raw),
      currentCover: pickCover(raw),
      _source: source,
      _score: scoreGame({ slug: slug, currentCover: pickCover(raw), english: pickEnglishName(raw) }),
    };
  }

  function scoreGame(item) {
    var s = 0;
    if (isSlugLike(item.slug)) s += 10;
    if (item.currentCover) s += 2;
    if (item.english) s += 3;
    return s;
  }

  function mergeGame(list, item) {
    if (!item) return;
    var nameKey = (item.localName || item.name).toLowerCase();
    var slugKey = item.slug.toLowerCase();
    var existingIdx = -1;
    for (var i = 0; i < list.length; i++) {
      if (list[i].slug.toLowerCase() === slugKey || (list[i].localName || list[i].name).toLowerCase() === nameKey) {
        existingIdx = i;
        break;
      }
    }
    if (existingIdx === -1) {
      list.push(item);
      return;
    }
    var existing = list[existingIdx];
    if (item._score >= existing._score) {
      list[existingIdx] = item;
    }
  }

  function collectFromArray(arr, source, out) {
    if (!Array.isArray(arr)) return 0;
    var n = 0;
    arr.forEach(function (raw) {
      var item = normalizeGame(raw, source);
      if (item) {
        mergeGame(out, item);
        n++;
      }
    });
    return n;
  }

  function collectFromObjectMap(obj, source, out) {
    if (!obj || typeof obj !== "object" || Array.isArray(obj)) return 0;
    var n = 0;
    Object.keys(obj).forEach(function (key) {
      var val = obj[key];
      if (looksLikeGameObject(val)) {
        if (!val.slug && isSlugLike(key)) val = Object.assign({}, val, { slug: key });
        var item = normalizeGame(val, source);
        if (item) {
          mergeGame(out, item);
          n++;
        }
      }
    });
    return n;
  }

  function walkForGameArrays(node, source, out, depth, seen) {
    if (!node || depth > 6 || typeof node !== "object") return;
    if (seen.has(node)) return;
    seen.add(node);

    if (Array.isArray(node)) {
      if (node.length && node.every(looksLikeGameObject)) {
        collectFromArray(node, source, out);
        return;
      }
      node.forEach(function (child) {
        walkForGameArrays(child, source, out, depth + 1, seen);
      });
      return;
    }

    Object.keys(node).forEach(function (key) {
      var val = node[key];
      var keyLower = key.toLowerCase();
      if (
        keyLower === "games" ||
        keyLower === "hotgames" ||
        keyLower === "gamelist" ||
        keyLower === "fallback_games"
      ) {
        if (Array.isArray(val)) collectFromArray(val, source, out);
        else if (val && typeof val === "object") collectFromObjectMap(val, source, out);
      }
      if (keyLower === "game" && looksLikeGameObject(val)) {
        var item = normalizeGame(val, source);
        if (item) mergeGame(out, item);
      }
      walkForGameArrays(val, source, out, depth + 1, seen);
    });
  }

  function collectFromGlobals() {
    var out = [];
    var counts = {};

    if (window.SITE_DB) {
      var n = collectFromArray(window.SITE_DB.games, "site-data.js → SITE_DB.games", out);
      if (n) counts["SITE_DB.games"] = n;
      walkForGameArrays(window.SITE_DB, "site-data.js → SITE_DB", out, 0, new Set());
    } else {
      loadWarnings.push("未找到 window.SITE_DB，请确认 site-data.js 已加载。");
    }

    if (window.DONT_STARVE_PACK && window.DONT_STARVE_PACK.game) {
      var dn = normalizeGame(window.DONT_STARVE_PACK.game, "dont-starve-guides.js → DONT_STARVE_PACK.game");
      if (dn) {
        mergeGame(out, dn);
        counts["DONT_STARVE_PACK.game"] = 1;
      }
    }

    if (window.SITE_DATA && window.SITE_DATA.hotGames) {
      var hn = collectFromArray(window.SITE_DATA.hotGames, "data.js → SITE_DATA.hotGames", out);
      if (hn) counts["SITE_DATA.hotGames"] = hn;
    }

    return { list: out, counts: counts };
  }

  function tryEvalArrayLiteral(code, label) {
    try {
      var value = new Function("return " + code)();
      return Array.isArray(value) ? value : null;
    } catch (e) {
      console.warn("[export-game-list] 解析数组失败:", label, e);
      return null;
    }
  }

  function tryEvalObjectLiteral(code, label) {
    try {
      var value = new Function("return " + code)();
      return value && typeof value === "object" && !Array.isArray(value) ? value : null;
    } catch (e) {
      console.warn("[export-game-list] 解析对象失败:", label, e);
      return null;
    }
  }

  function extractBracketBlock(text, startIndex) {
    if (text[startIndex] !== "[" && text[startIndex] !== "{") return null;
    var open = text[startIndex];
    var close = open === "[" ? "]" : "}";
    var depth = 0;
    var inStr = false;
    var strCh = "";
    var escaped = false;
    for (var i = startIndex; i < text.length; i++) {
      var ch = text[i];
      if (inStr) {
        if (escaped) {
          escaped = false;
          continue;
        }
        if (ch === "\\") {
          escaped = true;
          continue;
        }
        if (ch === strCh) inStr = false;
        continue;
      }
      if (ch === '"' || ch === "'") {
        inStr = true;
        strCh = ch;
        continue;
      }
      if (ch === open) depth++;
      else if (ch === close) {
        depth--;
        if (depth === 0) return text.slice(startIndex, i + 1);
      }
    }
    return null;
  }

  function parseGamesFromJsText(text, fileName, out) {
    if (!text) return {};
    var found = {};
    var patterns = [
      { re: /\bgames\s*:\s*\[/g, label: "games: [" },
      { re: /\bhotGames\s*:\s*\[/g, label: "hotGames: [" },
      { re: /\bFALLBACK_GAMES\s*=\s*\[/g, label: "FALLBACK_GAMES" },
    ];

    patterns.forEach(function (p) {
      var m;
      while ((m = p.re.exec(text))) {
        var block = extractBracketBlock(text, m.index + m[0].length - 1);
        if (!block) continue;
        var arr = tryEvalArrayLiteral(block, fileName + " " + p.label);
        if (arr) {
          var n = collectFromArray(arr, fileName + " (" + p.label + ")", out);
          if (n) found[p.label] = (found[p.label] || 0) + n;
        }
      }
    });

    var gameObjRe = /"game"\s*:\s*\{/g;
    var gm;
    while ((gm = gameObjRe.exec(text))) {
      var block = extractBracketBlock(text, gm.index + gm[0].indexOf("{"));
      if (!block) continue;
      var obj = tryEvalObjectLiteral(block, fileName + " game");
      if (obj) {
        var item = normalizeGame(obj, fileName + " (game)");
        if (item) {
          mergeGame(out, item);
          found.game = (found.game || 0) + 1;
        }
      }
    }

    if (!Object.keys(found).length) {
      console.info("[export-game-list] 未在文本中识别到游戏数组:", fileName);
    }
    return found;
  }

  function fetchText(url) {
    return fetch(url, { cache: "no-store" })
      .then(function (res) {
        if (!res.ok) throw new Error(res.status);
        return res.text();
      })
      .catch(function (err) {
        console.warn("[export-game-list] 无法 fetch:", url, err);
        return null;
      });
  }

  function toExportRows(list) {
    return list.map(function (g) {
      return {
        name: g.name,
        slug: g.slug,
        category: g.category,
        currentCover: g.currentCover,
      };
    });
  }

  function buildOpenClawText(list) {
    var lines = ["游戏清单如下：", ""];
    list.forEach(function (g, i) {
      lines.push(i + 1 + ". " + g.name + " | " + g.slug);
    });
    return lines.join("\n");
  }

  function renderTable(list) {
    if (!list.length) {
      tableBody.innerHTML = '<tr class="empty-row"><td colspan="5">未识别到游戏数据</td></tr>';
      return;
    }
    tableBody.innerHTML = list
      .map(function (g, i) {
        return (
          "<tr>" +
          "<td>" +
          (i + 1) +
          "</td>" +
          "<td>" +
          escapeHtml(g.name) +
          "</td>" +
          "<td>" +
          escapeHtml(g.slug) +
          "</td>" +
          "<td>" +
          escapeHtml(g.category || "—") +
          "</td>" +
          "<td class=\"cover-cell\">" +
          escapeHtml(g.currentCover || "—") +
          "</td>" +
          "</tr>"
        );
      })
      .join("");
  }

  function downloadFile(filename, content, mime) {
    var blob = new Blob([content], { type: mime || "text/plain;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        resolve();
      } catch (e) {
        reject(e);
      }
      document.body.removeChild(ta);
    });
  }

  function finalize(list, sourceParts) {
    games = list
      .map(function (g) {
        return {
          name: g.name,
          slug: g.slug,
          category: g.category,
          currentCover: g.currentCover,
        };
      })
      .sort(function (a, b) {
        return a.name.localeCompare(b.name, "zh-CN");
      });

    renderTable(games);
    metaEl.textContent = "共 " + games.length + " 款游戏";
    sourcesEl.textContent = sourceParts.length ? "数据来源：" + sourceParts.join("；") : "";

    if (loadWarnings.length) {
      showHint(loadWarnings.join(" "), "error");
    } else if (!games.length) {
      showHint("未能从数据文件中识别游戏列表，请打开控制台查看可疑结构。", "error");
      console.warn("[export-game-list] 可疑全局对象:", {
        SITE_DB: window.SITE_DB,
        SITE_DATA: window.SITE_DATA,
        DONT_STARVE_PACK: window.DONT_STARVE_PACK,
      });
    } else {
      showHint("数据已加载，可导出或复制清单。", "success");
    }
  }

  function loadAll() {
    var out = [];
    var sourceParts = [];

    var globalResult = collectFromGlobals();
    out = globalResult.list;
    Object.keys(globalResult.counts).forEach(function (k) {
      sourceParts.push(k + "(" + globalResult.counts[k] + ")");
    });

    var fetchChain = Promise.resolve();
    DATA_FILES.forEach(function (file) {
      fetchChain = fetchChain.then(function () {
        return fetchText(file).then(function (text) {
          if (!text) return;
          var parsed = parseGamesFromJsText(text, file, out);
          Object.keys(parsed).forEach(function (k) {
            sourceParts.push(file + ":" + k);
          });
        });
      });
    });

    fetchChain
      .then(function () {
        finalize(out, sourceParts);
      })
      .catch(function (err) {
        console.error("[export-game-list]", err);
        finalize(out, sourceParts);
      });
  }

  btnCopy.addEventListener("click", function () {
    if (!games.length) {
      showHint("没有可复制的游戏数据。", "error");
      return;
    }
    var text = buildOpenClawText(games);
    copyText(text)
      .then(function () {
        showHint("已复制到剪贴板。", "success");
      })
      .catch(function () {
        showHint("复制失败，请手动选择文本复制。", "error");
      });
  });

  btnJson.addEventListener("click", function () {
    if (!games.length) {
      showHint("没有可下载的数据。", "error");
      return;
    }
    downloadFile("game-list.json", JSON.stringify(toExportRows(games), null, 2), "application/json");
    showHint("已下载 game-list.json。", "success");
  });

  btnTxt.addEventListener("click", function () {
    if (!games.length) {
      showHint("没有可下载的数据。", "error");
      return;
    }
    downloadFile("game-list.txt", buildOpenClawText(games), "text/plain");
    showHint("已下载 game-list.txt。", "success");
  });

  loadAll();
})();
