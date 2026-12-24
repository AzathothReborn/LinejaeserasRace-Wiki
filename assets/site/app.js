(function () {
  "use strict";
  var D = window.LNE_DATA;
  var BY = {}; D.entries.forEach(function (e) { BY[e.id] = e; });

  var I18N = {
    es: {
      navHome: "Inicio", navRaces: "Razas", navWorld: "Mundo", navCompare: "Comparar",
      worldGo: "Explorar el mundo", worldMore: "Más allá de las razas", worldMoreSub: "lo que el mod agrega para todos",
      footNote: "Valores predeterminados del mod. Cada servidor puede cambiarlos en su configuración; el compendio del juego muestra los valores reales de tu personaje.",
      footMade: "Mod por", footGet: "Descarga el mod en", visits: "visitas", dlTitle: "Descargar",
      catValheim: "Razas de Valheim", catAdapted: "Razas adaptadas", catDev: "En desarrollo",
      heroTitle: "Códice de razas",
      heroText: "Juega Valheim como un orco, un elfo, un draenei, un enano, un tauren, un eterno, un licántropo y mucho más. Cada linaje trae su aspecto, sus estadísticas, resistencias, pasivas, habilidades y, varios, un minijuego propio. Casi todo mejora a medida que derrotas a los jefes.",
      how1t: "Elige tu linaje", how1: "Desde el creador de personajes o con el Espejo de Linaje, una pieza de construcción del martillo.",
      how2t: "Es para siempre", how2: "La raza queda unida al personaje y no se pierde al morir.",
      how3t: "¿Quieres cambiar?", how3: "Bebe la Botella de Reinicio de Linaje (LNE_Botlereset) o pide ayuda a un administrador.",
      bossesTitle: "Progresión por jefes", bossesSub: "cada jefe que derrotas tú mismo mejora tu linaje; el crédito se comparte con los jugadores cercanos",
      pick: "Elige una raza", pickSub: "toca una para abrir su página",
      variantOf: "Variante de", baseRace: "Ver la raza base",
      tabLore: "Historia y rasgos", tabAbil: "Habilidades", tabProg: "Progresión", tabVars: "Variantes",
      lore: "Historia", inGame: "En el compendio", stats: "Estadísticas", statsHint: "Bonos sobre la base de Valheim (25 de vida, 50 de aguante). Ruido negativo = más sigiloso.",
      health: "Vida", stamina: "Aguante", eitr: "Eitr", armor: "Armadura", carry: "Carga", speed: "Velocidad", noise: "Ruido",
      gain: "Lo que ganas", lose: "Lo que pagas", nothingLose: "Nada que destacar.", nothingGain: "Sin bonificaciones por ahora.",
      skills: "Afinidades", levels: "niveles", forms: "Formas",
      abilities: "Habilidades", passives: "Pasivas", mechanics: "Minijuegos y mecánicas", noAbil: "Este linaje no tiene habilidades activas: su fuerza está en sus pasivas.",
      unlock: "desde", hold: "mantener", minigame: "Minijuego",
      prog: "Qué gana con cada jefe",
      artSoon: "Arte en camino", resists: "Resiste", weak: "Débil", keys: "Teclas", none: "—",
      compareTitle: "Comparar razas", compareSub: "toca una columna para ordenar, o una fila para abrir la raza",
      race: "Raza", legend: "Las variantes usan las estadísticas de su raza base.",
      prev: "Anterior", next: "Siguiente", devNote: "Este linaje todavía está en desarrollo."
    },
    en: {
      navHome: "Home", navRaces: "Races", navWorld: "World", navCompare: "Compare",
      worldGo: "Explore the world", worldMore: "Beyond the races", worldMoreSub: "what the mod adds for everyone",
      footNote: "Default mod values. Each server can change them in its config; the in-game compendium shows your character's real values.",
      footMade: "Mod by", footGet: "Get the mod on", visits: "visits", dlTitle: "Download",
      catValheim: "Valheim races", catAdapted: "Adapted races", catDev: "In development",
      heroTitle: "Race codex",
      heroText: "Play Valheim as an orc, an elf, a draenei, a dwarf, a tauren, an eternal, a werewolf and much more. Every lineage brings its own look, stats, resistances, passives, abilities and, for several, a minigame of its own. Almost everything gets better as you defeat the bosses.",
      how1t: "Pick your lineage", how1: "From the character creator or with the Lineage Mirror, a hammer build piece.",
      how2t: "It's for good", how2: "The race stays bound to the character and is kept after death.",
      how3t: "Want to change?", how3: "Drink the Lineage Reset Bottle (LNE_Botlereset) or ask an admin.",
      bossesTitle: "Boss progression", bossesSub: "every boss you defeat yourself improves your lineage; credit is shared with nearby players",
      pick: "Pick a race", pickSub: "tap one to open its page",
      variantOf: "Variant of", baseRace: "See the base race",
      tabLore: "Lore and traits", tabAbil: "Abilities", tabProg: "Progression", tabVars: "Variants",
      lore: "Lore", inGame: "In the compendium", stats: "Stats", statsHint: "Bonuses over Valheim's base (25 health, 50 stamina). Negative noise = stealthier.",
      health: "Health", stamina: "Stamina", eitr: "Eitr", armor: "Armor", carry: "Carry", speed: "Speed", noise: "Noise",
      gain: "What you get", lose: "What you pay", nothingLose: "Nothing worth noting.", nothingGain: "No bonuses for now.",
      skills: "Affinities", levels: "levels", forms: "Forms",
      abilities: "Abilities", passives: "Passives", mechanics: "Minigames and mechanics", noAbil: "This lineage has no active abilities: its strength is in its passives.",
      unlock: "from", hold: "hold", minigame: "Minigame",
      prog: "What each boss gives",
      artSoon: "Art coming soon", resists: "Resists", weak: "Weak", keys: "Keys", none: "—",
      compareTitle: "Compare races", compareSub: "tap a column to sort, or a row to open the race",
      race: "Race", legend: "Variants use their base race's stats.",
      prev: "Previous", next: "Next", devNote: "This lineage is still in development."
    }
  };

  var lang = (function () {
    var q = (location.search.match(/lang=(es|en)/) || [])[1];
    if (q) return q;
    try { var s = localStorage.getItem("lne-lang"); if (s === "es" || s === "en") return s; } catch (e) { }
    return (navigator.language || "es").toLowerCase().indexOf("es") === 0 ? "es" : "en";
  })();
  function t(k) { return I18N[lang][k] || k; }
  function L(e) { return e[lang]; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function num(v, d) { var s = (Math.abs(v - Math.round(v)) < 1e-6 && !d) ? String(Math.round(v)) : v.toFixed(d || 1); if (lang === "es") s = s.replace(".", ","); return s; }
  function signed(v, suf) { if (Math.abs(v) < 1e-9) return "0" + (suf || ""); return (v > 0 ? "+" : "–") + num(Math.abs(v)) + (suf || ""); }

  var ORDER = (function () {
    var cats = ["valheim", "adapted"], out = [];
    cats.forEach(function (c) {
      D.entries.filter(function (e) { return e.cat === c && !e.minor; })
        .sort(function (a, b) { return a.es.name.localeCompare(b.es.name); })
        .forEach(function (e) { out.push(e.id); });
    });
    D.entries.filter(function (e) { return e.minor; }).forEach(function (e) { out.push(e.id); });
    return out;
  })();

  var DL = [["Thunderstore", "https://thunderstore.io/c/valheim/p/AzathothR/LinejaeserasRace/"],
            ["Nexus Mods", "https://www.nexusmods.com/valheim/mods/3395"],
            ["Hexium", "https://valheim.hexium.gg/mods/AzathothR/LinejaeserasRace"]];

  // ------------------------------------------------------------------ visitas (GoatCounter)
  var GC = "https://azathothreborn.goatcounter.com";
  var lastPath = null, gcTries = 0;
  function pagePath() {
    var p = location.hash.replace(/^#\/?/, "").split("/");
    var key = p[0] === "race" && p[1] ? "race/" + p[1] : (p[0] === "compare" || p[0] === "world" ? p[0] : "");
    return location.pathname + "#/" + key;
  }
  function track() {
    var path = pagePath();
    if (path === lastPath) return;
    var gc = window.goatcounter;
    if (gc && typeof gc.count === "function") { lastPath = path; try { gc.count({ path: path }); } catch (e) { } }
    else if (gcTries++ < 20) setTimeout(track, 500);
  }
  function showVisits() {
    try {
      var x = new XMLHttpRequest();
      x.open("GET", GC + "/counter/TOTAL.json");
      x.onload = function () {
        if (x.status !== 200) return;
        try {
          var n = JSON.parse(x.responseText).count;
          if (!n || n === "0") return;
          document.getElementById("visitsN").textContent = n;
          document.getElementById("visits").hidden = false;
        } catch (e) { }
      };
      x.send();
    } catch (e) { }
  }

  function iconEl(e, cls) {
    if (e.icon) return '<img class="' + (cls || "") + '" src="' + e.icon + '" alt="" loading="lazy">';
    return '<span class="ph ' + (cls || "") + '" style="--c:' + e.color + '">' + esc(L(e).name.charAt(0)) + "</span>";
  }
  function artEl(e, cls, bg) {
    if (e.portrait) {
      if (bg) return '<div class="' + cls + '" style="background-image:url(\'' + e.portrait + '\')"></div>';
      return '<img class="' + cls + '" src="' + e.portrait + '" alt="' + esc(L(e).name) + '">';
    }
    return '<div class="' + cls + ' ph" style="--c:' + e.color + '">' + esc(L(e).name.charAt(0)) + (bg ? "" : "<em>" + t("artSoon") + "</em>") + "</div>";
  }
  function subLabel(e) {
    if (e.parent) return t("variantOf") + " " + L(BY[e.parent]).name;
    return L(e).tag;
  }

  // ------------------------------------------------------------------ codex (sidebar)
  function renderCodex(current) {
    var groups = [["valheim", t("catValheim")], ["adapted", t("catAdapted")], ["dev", t("catDev")]];
    var html = "";
    groups.forEach(function (g) {
      var list = ORDER.map(function (id) { return BY[id]; }).filter(function (e) { return g[0] === "dev" ? e.minor : (!e.minor && e.cat === g[0]); });
      html += "<h4>" + esc(g[1]) + "</h4>";
      list.forEach(function (e) {
        html += '<a href="#/race/' + e.id + '" class="' + (e.id === current ? "on" : "") + '" style="--c:' + e.color + '">' + iconEl(e) +
          "<span>" + esc(L(e).name) + '<span class="sub">' + esc(subLabel(e)) + "</span></span></a>";
      });
    });
    if (D.world) {
      html += "<h4>" + esc(L(D.world).title) + "</h4>";
      L(D.world).sections.forEach(function (s) {
        html += '<a class="wl" href="#/world/' + s.id + '" style="--c:var(--sea)"><span class="ph em">' + s.emoji + "</span><span>" + esc(s.title) + "</span></a>";
      });
    }
    var c = document.getElementById("codex");
    c.innerHTML = html;
    var on = c.querySelector("a.on");
    if (on && on.scrollIntoView) on.scrollIntoView({ block: "nearest", inline: "center" });
  }

  // ------------------------------------------------------------------ home
  function renderHome() {
    var picks = ["tauren", "draenei", "green-orc", "niflborn", "drow", "jotun", "tiefling", "high-elf"];
    var h = '<section class="hero-home"><div class="strip">' + picks.map(function (id) {
      return '<img src="' + BY[id].portrait + '" alt="" style="object-position:12% 30%">';
    }).join("") + '</div><div class="txt"><h1>' + t("heroTitle") + "</h1><p>" + t("heroText") + "</p>" +
      '<div class="dl"><span>' + t("dlTitle") + "</span>" + DL.map(function (d) {
        return '<a href="' + d[1] + '" target="_blank" rel="noopener">' + d[0] + "</a>";
      }).join("") + "</div></div></section>";
    h += '<div class="sec-title"><h2>' + t("pick") + "</h2><small>" + t("pickSub") + "</small></div>";
    [["valheim", t("catValheim")], ["adapted", t("catAdapted")], ["dev", t("catDev")]].forEach(function (g) {
      var list = ORDER.map(function (id) { return BY[id]; }).filter(function (e) { return g[0] === "dev" ? e.minor : (!e.minor && e.cat === g[0]); });
      h += '<h3 style="margin:22px 0 10px;color:var(--gold);font-size:20px">' + esc(g[1]) + '</h3><div class="grid-races">';
      list.forEach(function (e) {
        h += '<a class="rtile" href="#/race/' + e.id + '" style="--c:' + e.color + '">' + artEl(e, "art", true) +
          '<div class="who">' + iconEl(e) + "<div><b>" + esc(L(e).name) + "</b><small>" + esc(subLabel(e)) + "</small></div></div></a>";
      });
      h += "</div>";
    });
    if (D.world) {
      var w = L(D.world);
      h += '<div class="sec-title"><h2>' + t("worldMore") + "</h2><small>" + t("worldMoreSub") + '</small></div><a class="wbanner" href="#/world">' +
        (D.world.hero ? '<img src="' + D.world.hero + '" alt="" loading="lazy">' : "") + "<div><h3>" + esc(w.title) + "</h3><p>" + w.sections.filter(function (s) { return s.id !== "comandos"; }).map(function (s) { return s.emoji + " " + esc(s.title); }).join(" · ") +
        '</p><span class="go">' + t("worldGo") + " →</span></div></a>";
    }
    h += '<hr class="rule"><div class="steps">' +
      ["1", "2", "3"].map(function (n) { return '<div class="card"><h3>' + t("how" + n + "t") + "</h3><p>" + t("how" + n) + "</p></div>"; }).join("") + "</div>";
    h += '<div class="sec-title"><h2>' + t("bossesTitle") + "</h2><small>" + t("bossesSub") + '</small></div><div class="bosses">' +
      D.bosses[lang].map(function (b, i) { return (i ? "<i>›</i>" : "") + "<span>" + esc(b) + "</span>"; }).join("") + "</div>";
    setView(h);
    renderCodex(null);
  }

  // ------------------------------------------------------------------ race
  var STATKEYS = ["health", "stamina", "eitr", "armor", "carry", "speed", "noise"];
  function statRows(e) {
    return STATKEYS.map(function (k) {
      var v = e.stats[k], r = D.ranges[k], lo = r[0], hi = r[1], span = (hi - lo) || 1;
      var zx = (0 - lo) / span * 100, vx = (v - lo) / span * 100;
      var a = Math.min(zx, vx), w = Math.max(Math.abs(vx - zx), v ? 1.5 : 0);
      var shown = k === "speed" || k === "noise" ? signed(v * 100, "%") : (k === "carry" ? "+" + num(v) + " kg" : signed(v));
      return '<div class="row"><span class="lab">' + t(k) + '</span><div class="bar"><i style="left:' + a + "%;width:" + w + '%"></i><s style="left:calc(' + zx + '% - 1px)"></s></div><span class="val">' + shown + "</span></div>";
    }).join("");
  }
  function modsChips(e, sign) {
    var out = e.mods.filter(function (m) { return D.mods[m.mod].sign === sign; }).map(function (m) {
      return D.dmg[m.type].emoji + " " + D.dmg[m.type][lang];
    });
    return out.length ? out.join(" · ") : t("none");
  }
  function keyHtml(k) {
    if (!k) return "";
    var s = k.keys.map(function (x) { return "<kbd>" + esc(x) + "</kbd>"; }).join(" + ");
    if (k.text) s += (s ? " + " : "") + esc(k.text);
    if (k.hold) s += ' <span style="color:var(--muted)">(' + t("hold") + ")</span>";
    return s;
  }
  var LOCK = '<svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M5 7V5a3 3 0 0 1 6 0h-2a1 1 0 0 0-2 0v2h5a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1z"/></svg>';
  function figs(list) {
    if (!list || !list.length) return "";
    return '<div class="figs n' + Math.min(list.length, 3) + '">' + list.map(function (s) {
      return '<figure><a href="' + s.src + '" target="_blank" rel="noopener"><img src="' + s.src + '" alt="' + esc(s.cap) + '" loading="lazy"></a><figcaption>' + esc(s.cap) + "</figcaption></figure>";
    }).join("") + "</div>";
  }
  function dataTable(x) {
    if (!x) return "";
    return '<div class="tablewrap"><table class="info' + (x.head.length > 3 ? " wide" : "") + '"><thead><tr>' + x.head.map(function (c) { return "<th>" + esc(c) + "</th>"; }).join("") + "</tr></thead><tbody>" +
      x.rows.map(function (r) { return "<tr>" + r.map(function (c) { return "<td>" + c + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>" +
      (x.note ? '<p class="legend">' + x.note + "</p>" : "");
  }
  function abCards(list, mini) {
    return '<div class="abil' + (list.length === 3 && list[0].emoji ? " n3" : "") + '">' + list.map(function (a) {
      var ic = a.icon ? '<img class="aic" src="assets/icons/' + a.icon + '" alt="" loading="lazy">' : '<span class="aic ph" style="--c:var(--rc)">' + (a.emoji || "✦") + "</span>";
      var meta = [];
      if (mini) meta.push('<span class="badge">' + t("minigame") + "</span>");
      if (a.key) meta.push(keyHtml(a.key));
      if (a.unlock) meta.push('<span class="lock">' + LOCK + t("unlock") + " " + esc(a.unlock) + "</span>");
      var nm = mini ? a.name.replace(/\s*\((minijuego|minigame)\)/i, "") : a.name;
      return '<article class="ab' + (mini ? " mini" : "") + '">' + ic + "<div><h3>" + esc(nm) + "</h3>" +
        (meta.length ? '<div class="meta">' + meta.join(" ") + "</div>" : "") + "<p>" + a.desc + "</p></div></article>";
    }).join("") + "</div>";
  }
  function family(e) {
    var base = e.parent ? BY[e.parent] : e;
    return [base].concat((base.variants || []).map(function (id) { return BY[id]; }));
  }

  function renderRace(id, tab) {
    var e = BY[id]; if (!e) { renderHome(); return; }
    var x = L(e), fam = family(e);
    var tabs = [["lore", t("tabLore")], ["abil", t("tabAbil")]];
    if (x.progression) tabs.push(["prog", t("tabProg")]);
    if (fam.length > 1) tabs.push(["vars", t("tabVars")]);
    if (!tabs.some(function (z) { return z[0] === tab; })) tab = "lore";

    var keys = [];
    x.abilities.forEach(function (a) { if (a.key && a.key.keys.length) keys.push(a.key.keys.join("+")); });
    keys = keys.filter(function (k, i) { return keys.indexOf(k) === i; });

    var h = '<article class="race" style="--c:' + e.color + '">';
    h += '<div class="rhero">' + artEl(e, "art") + "</div>";
    h += '<div class="rhead">' + iconEl(e, "ico") + "<div><h1>" + esc(x.name) + '</h1><div class="tag">' + esc(x.tag) + "</div></div></div>";
    if (x.role && !e.minor) h += '<p class="role">' + esc(x.role) + "</p>";
    h += '<div class="chips"><span class="chip rc">' + esc(e.cat === "valheim" ? t("catValheim") : t("catAdapted")) + "</span>";
    if (keys.length) h += '<span class="chip">' + t("keys") + " " + keys.map(function (k) { return "<kbd>" + esc(k) + "</kbd>"; }).join(" ") + "</span>";
    if (e.mods.length) h += '<span class="chip">🛡️ ' + t("resists") + " <b>" + modsChips(e, 1) + '</b></span><span class="chip">⚠️ ' + t("weak") + " <b>" + modsChips(e, -1) + "</b></span>";
    h += "</div>";
    if (e.parent) h += '<div class="notice">' + esc(x.note) + ' <a href="#/race/' + e.parent + '">' + t("baseRace") + " →</a></div>";
    if (e.minor) h += '<div class="notice">' + esc(t("devNote")) + " " + esc(x.role) + "</div>";

    h += '<div class="tabs" role="tablist">' + tabs.map(function (z) {
      return '<button role="tab" data-tab="' + z[0] + '" aria-selected="' + (z[0] === tab) + '" class="' + (z[0] === tab ? "on" : "") + '">' + esc(z[1]) + "</button>";
    }).join("") + "</div>";

    if (tab === "lore") {
      h += '<section class="card lore"><h2 style="font-size:22px;margin-bottom:10px">' + t("lore") + "</h2>";
      h += '<p class="first">' + esc(x.lore || x.role) + "</p>";
      if (x.flavor) h += '<div class="kicker">' + t("inGame") + '</div><p class="flavor">' + esc(x.flavor) + "</p>";
      h += "</section>";
      h += '<div class="two"><section class="card stats"><h2 style="font-size:22px;margin-bottom:8px">' + t("stats") + "</h2>" + statRows(e) +
        '<div class="hint">' + t("statsHint") + "</div>";
      if (x.skills.length) h += '<div class="kicker" style="margin-top:14px;color:var(--dim);font-size:13px;letter-spacing:.14em;text-transform:uppercase">' + t("skills") + '</div><div class="skills">' +
        x.skills.map(function (s) { return "<span>" + esc(s.name) + " <b>+" + s.v + "</b></span>"; }).join("") + "</div>";
      h += '</section><div class="side"><div class="gl"><section class="card good"><h3>' + t("gain") + "</h3><ul>" +
        (x.good.length ? x.good.map(function (g) { return '<li><span class="ok">✓</span><span>' + esc(g) + "</span></li>"; }).join("") : "<li>" + t("nothingGain") + "</li>") +
        '</ul></section><section class="card bad"><h3>' + t("lose") + "</h3><ul>" +
        (x.bad.length ? x.bad.map(function (g) { return '<li><span class="no">✕</span><span>' + esc(g) + "</span></li>"; }).join("") : "<li>" + t("nothingLose") + "</li>") +
        "</ul></section></div></div></div>";
      x.forms.forEach(function (f) {
        h += '<details class="form"><summary><img src="' + f.icon + '" alt="">' + esc(f.name) + '</summary><div class="gl" style="margin-top:10px"><ul>' +
          f.good.map(function (g) { return '<li><span class="ok">✓</span><span>' + esc(g) + "</span></li>"; }).join("") + "</ul><ul>" +
          f.bad.map(function (g) { return '<li><span class="no">✕</span><span>' + esc(g) + "</span></li>"; }).join("") + "</ul></div></details>";
      });
    } else if (tab === "abil") {
      h += '<div class="sec-title" style="margin-top:6px"><h2>' + t("abilities") + "</h2></div>";
      h += x.abilities.length ? abCards(x.abilities) : '<p class="empty">' + t("noAbil") + "</p>";
      h += figs(x.shots);
      (x.tables || []).forEach(function (tb) { h += '<div class="sec-title"><h2>' + esc(tb.title) + "</h2></div>" + dataTable(tb); });
      if (x.passives.length) h += '<div class="sec-title"><h2>' + t("passives") + "</h2></div>" + abCards(x.passives);
      if (x.mechanics.length) h += '<div class="sec-title"><h2>' + t("mechanics") + "</h2></div>" + abCards(x.mechanics, true);
      if (x.see) h += '<div class="notice" style="margin-left:0;margin-right:0">🌍 ' + esc(x.see.text) + ' <a href="#/world/' + x.see.id + '">' + t("worldGo") + " →</a></div>";
    } else if (tab === "prog") {
      h += '<div class="sec-title" style="margin-top:6px"><h2>' + t("prog") + '</h2></div><ol class="timeline">' +
        D.bosses[lang].map(function (b, i) { return '<li><div class="n">' + (i + 1) + "</div><div><b>" + esc(b) + "</b><span>" + esc(x.progression[i]) + "</span></div></li>"; }).join("") + "</ol>";
    } else if (tab === "vars") {
      h += '<div class="vars">' + fam.map(function (v) {
        var vx = L(v);
        return '<a class="var" href="#/race/' + v.id + '" style="--c:' + v.color + '">' + artEl(v, "art", true) + '<div class="t"><b>' + esc(vx.name) + "</b><p>" +
          esc(v.parent ? vx.note : vx.role) + "</p></div></a>";
      }).join("") + "</div>";
    }

    var i = ORDER.indexOf(id), p = BY[ORDER[(i - 1 + ORDER.length) % ORDER.length]], n = BY[ORDER[(i + 1) % ORDER.length]];
    h += '<nav class="pager"><a href="#/race/' + p.id + '">← ' + iconEl(p) + "<span>" + esc(L(p).name) + '</span></a><a href="#/race/' + n.id + '"><span>' + esc(L(n).name) + "</span>" + iconEl(n) + " →</a></nav>";
    h += "</article>";
    setView(h);
    renderCodex(id);
    Array.prototype.forEach.call(document.querySelectorAll(".tabs button"), function (b) {
      b.addEventListener("click", function () { renderRace(id, b.getAttribute("data-tab")); history.replaceState(null, "", "#/race/" + id + "/" + b.getAttribute("data-tab")); });
    });
  }

  // ------------------------------------------------------------------ world
  function renderWorld(section) {
    var w = L(D.world), h = '<article class="race world" style="--c:var(--sea)">';
    h += '<section class="hero-home wh">' + (D.world.hero ? '<div class="strip"><img src="' + D.world.hero + '" alt=""></div>' : "") + '<div class="txt"><h1>' + esc(w.title) + "</h1><p>" + esc(w.tag) + "</p></div></section>";
    h += '<p class="role" style="margin-left:0">' + w.intro + "</p>";
    h += '<nav class="jump">' + w.sections.map(function (s) { return '<a href="#/world/' + s.id + '">' + s.emoji + " " + esc(s.title) + "</a>"; }).join("") + "</nav>";
    w.sections.forEach(function (s) {
      h += '<section id="w-' + s.id + '" class="wsec"><div class="sec-title"><h2>' + s.emoji + " " + esc(s.title) + "</h2>" + (s.sub ? "<small>" + esc(s.sub) + "</small>" : "") + "</div>";
      if (s.intro) h += '<p class="wintro">' + s.intro + "</p>";
      if (s.cards.length) h += abCards(s.cards);
      h += figs(s.shots) + dataTable(s.table) + "</section>";
    });
    h += "</article>";
    setView(h);
    renderCodex(null);
    var el = section && document.getElementById("w-" + section);
    if (el) setTimeout(function () { el.scrollIntoView({ block: "start" }); }, 60);
    return !!el;
  }

  // ------------------------------------------------------------------ compare
  var sortState = { key: "name", dir: 1 };
  function renderCompare() {
    var rows = ORDER.map(function (id) { return BY[id]; }).filter(function (e) { return !e.parent && !e.minor; });
    var k = sortState.key, d = sortState.dir;
    rows.sort(function (a, b) {
      var va, vb;
      if (k === "name") { va = L(a).name; vb = L(b).name; return va.localeCompare(vb) * d; }
      if (k === "res") { va = a.mods.filter(function (m) { return D.mods[m.mod].sign > 0; }).length; vb = b.mods.filter(function (m) { return D.mods[m.mod].sign > 0; }).length; }
      else if (k === "weak") { va = a.mods.filter(function (m) { return D.mods[m.mod].sign < 0; }).length; vb = b.mods.filter(function (m) { return D.mods[m.mod].sign < 0; }).length; }
      else { va = a.stats[k]; vb = b.stats[k]; }
      return (va - vb) * d || L(a).name.localeCompare(L(b).name);
    });
    var cols = [["name", t("race")]].concat(STATKEYS.map(function (s) { return [s, t(s)]; })).concat([["res", t("resists")], ["weak", t("weak")]]);
    var h = '<div class="sec-title" style="margin-top:0"><h2>' + t("compareTitle") + "</h2><small>" + t("compareSub") + '</small></div><div class="tablewrap"><table class="cmp"><thead><tr>' +
      cols.map(function (c) { return '<th data-k="' + c[0] + '"' + (c[0] === k ? ' aria-sort="' + (d > 0 ? "ascending" : "descending") + '"' : "") + ">" + esc(c[1]) + "</th>"; }).join("") + "</tr></thead><tbody>";
    rows.forEach(function (e) {
      h += '<tr data-id="' + e.id + '"><td><span class="rn" style="--c:' + e.color + '">' + iconEl(e) + '<span class="dot"></span>' + esc(L(e).name) + "</span></td>";
      STATKEYS.forEach(function (s) {
        var v = e.stats[s], txt = s === "speed" || s === "noise" ? signed(v * 100, "%") : (s === "carry" ? num(v) + " kg" : signed(v));
        var good = s === "noise" ? v < 0 : v > 0, bad = s === "noise" ? v > 0 : v < 0;
        h += '<td class="' + (s !== "carry" && good ? "pos" : s !== "carry" && bad ? "neg" : "") + '">' + txt + "</td>";
      });
      h += "<td>" + e.mods.filter(function (m) { return D.mods[m.mod].sign > 0; }).map(function (m) { return '<span title="' + esc(D.dmg[m.type][lang] + ": " + D.mods[m.mod][lang]) + '">' + D.dmg[m.type].emoji + "</span>"; }).join(" ") + "</td>";
      h += "<td>" + e.mods.filter(function (m) { return D.mods[m.mod].sign < 0; }).map(function (m) { return '<span title="' + esc(D.dmg[m.type][lang] + ": " + D.mods[m.mod][lang]) + '">' + D.dmg[m.type].emoji + "</span>"; }).join(" ") + "</td></tr>";
    });
    h += '</tbody></table></div><p class="legend">' + Object.keys(D.dmg).map(function (z) { return D.dmg[z].emoji + " " + D.dmg[z][lang]; }).join(" · ") + "<br>" + t("legend") + "</p>";
    setView(h);
    renderCodex(null);
    Array.prototype.forEach.call(document.querySelectorAll(".cmp th"), function (th) {
      th.addEventListener("click", function () {
        var kk = th.getAttribute("data-k");
        sortState = { key: kk, dir: sortState.key === kk ? -sortState.dir : (kk === "name" ? 1 : -1) };
        renderCompare();
      });
    });
    Array.prototype.forEach.call(document.querySelectorAll(".cmp tbody tr"), function (tr) {
      tr.addEventListener("click", function () { location.hash = "#/race/" + tr.getAttribute("data-id"); });
    });
  }

  // ------------------------------------------------------------------ shell
  function setView(html) {
    var v = document.getElementById("view");
    v.innerHTML = html;
  }
  function applyStatic() {
    document.documentElement.lang = lang;
    Array.prototype.forEach.call(document.querySelectorAll("[data-i18n]"), function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    Array.prototype.forEach.call(document.querySelectorAll(".flag"), function (b) {
      var on = b.getAttribute("data-lang") === lang;
      b.classList.toggle("on", on); b.setAttribute("aria-pressed", on);
    });
    document.title = "Lineajes Race · " + t("heroTitle");
  }
  function route(scroll) {
    var hsh = location.hash.replace(/^#\/?/, "");
    var parts = hsh.split("/");
    Array.prototype.forEach.call(document.querySelectorAll("[data-nav]"), function (a) { a.classList.remove("on"); });
    var navOn = "home";
    if (parts[0] === "race" && BY[parts[1]]) { renderRace(parts[1], parts[2]); navOn = "race"; }
    else if (BY[parts[0]]) { renderRace(parts[0]); navOn = "race"; }
    else if (parts[0] === "world" && D.world) { if (renderWorld(parts[1])) scroll = false; navOn = "world"; }
    else if (parts[0] === "compare") { renderCompare(); navOn = "compare"; }
    else renderHome();
    var a = document.querySelector('[data-nav="' + navOn + '"]'); if (a) a.classList.add("on");
    if (scroll) window.scrollTo({ top: 0, behavior: "smooth" });
    track();
  }
  Array.prototype.forEach.call(document.querySelectorAll(".flag"), function (b) {
    b.addEventListener("click", function () {
      lang = b.getAttribute("data-lang");
      try { localStorage.setItem("lne-lang", lang); } catch (e) { }
      applyStatic(); route(false);
    });
  });
  window.addEventListener("hashchange", function () { route(true); });
  applyStatic();
  route(false);
  showVisits();
})();
