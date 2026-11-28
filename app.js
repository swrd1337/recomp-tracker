// Edit this list to add or update recomps. status: released | beta | development | unverified
const RECOMPS = [
  { game: "The Legend of Zelda: Majora's Mask", project: "Zelda 64: Recompiled", platform: "N64", tool: "N64Recomp", status: "released", latest: "2024-05", url: "https://github.com/Mr-Wiseguy/Zelda64Recomp" },
  { game: "The Legend of Zelda: Ocarina of Time", project: "Zelda 64: Recompiled", platform: "N64", tool: "N64Recomp", status: "development", latest: "Announced", url: "https://github.com/Mr-Wiseguy/Zelda64Recomp" },
  { game: "The Legend of Zelda: Ocarina of Time (remake)", project: "Ocarina Recomp", platform: "Switch 2", tool: "Static recomp", status: "development", latest: "2026-11", url: "https://www.notebookcheck.net/A-Zelda-Ocarina-of-Time-Remake-recomp-port-is-already-here.1444968.0.html" },
  { game: "GoldenEye 007", project: "GoldenEye Recompiled", platform: "N64", tool: "N64Recomp", status: "released", latest: "v1.0.0 · 2026-08", url: "https://recompsoftware.com/recompiled-games-list/" },
  { game: "Pilotwings 64", project: "Pilotwings 64 Recompiled", platform: "N64", tool: "N64Recomp", status: "released", latest: "v1.5.1 · 2026-10", url: "https://recompsoftware.com/recompiled-games-list/" },
  { game: "Star Fox 64", project: "Starfox 64: Recompiled", platform: "N64", tool: "N64Recomp", status: "released", latest: "", url: "https://heldgames.com/guides/n64-recompiled-games-list" },
  { game: "Banjo-Kazooie", project: "Banjo: Recompiled", platform: "N64", tool: "N64Recomp", status: "beta", latest: "v0.3.2 · 2026-11", url: "https://recompsoftware.com/recompiled-games-list/" },
  { game: "Mario Kart 64", project: "Mario Kart 64 Recompiled", platform: "N64", tool: "N64Recomp", status: "beta", latest: "v0.9.2 · 2026-02", url: "https://recompsoftware.com/recompiled-games-list/" },
  { game: "Super Mario 64", project: "Super Mario 64 Recompiled", platform: "N64", tool: "N64Recomp", status: "beta", latest: "v0.1.16 · 2026-11", url: "https://allrecomps.com/updates/" },
  { game: "F-Zero X", project: "F-Zero X Recompiled", platform: "N64", tool: "N64Recomp", status: "beta", latest: "v0.1.16 · 2026-11", url: "https://allrecomps.com/updates/" },
  { game: "Sin and Punishment", project: "Sin and Punishment Recompiled", platform: "N64", tool: "N64Recomp", status: "beta", latest: "v0.2.1 · 2026-10", url: "https://recompendium.com/en/" },
  { game: "Turok: Rage Wars", project: "Rage Wars Recompiled", platform: "N64", tool: "N64Recomp", status: "beta", latest: "v0.1.0 · 2026-10", url: "https://www.recompsoftware.com/news/" },
  { game: "Quest 64", project: "Quest 64 Recompiled", platform: "N64", tool: "N64Recomp", status: "beta", latest: "v0.1 · 2026-01", url: "https://recompsoftware.com/recompiled-games-list/" },
  { game: "Sonic Unleashed", project: "Unleashed Recompiled", platform: "Xbox 360", tool: "XenonRecomp", status: "released", latest: "2025-03", url: "https://github.com/hedge-dev/UnleashedRecomp" },
  { game: "Grand Theft Auto IV", project: "Liberty Recompiled", platform: "Xbox 360", tool: "XenonRecomp", status: "development", latest: "", url: "https://github.com/UnknownLITE/LibertyRecomp" },
  { game: "Grand Theft Auto V", project: "San Recomp", platform: "Xbox 360", tool: "XenonRecomp", status: "development", latest: "", url: "https://github.com/OZORDI/SanRecomp" },
  { game: "Ace Combat 6", project: "AC6 Recomp", platform: "Xbox 360", tool: "XenonRecomp", status: "development", latest: "", url: "https://github.com/sal063/AC6_recomp" },
  { game: "God of War", project: "God of War PS2Recomp port", platform: "PS2", tool: "PS2Recomp", status: "beta", latest: "2026-10", url: "https://www.recompsoftware.com/news/" },
  { game: "Ace Combat 5", project: "AC5 Recomp", platform: "PS2", tool: "PS2Recomp", status: "released", latest: "v3.0 · 2026-10", url: "https://recompedia.com/platform/pc" },
  { game: "Urban Reign", project: "Urban Reign PC", platform: "PS2", tool: "PS2Recomp", status: "released", latest: "v1.4.1 · 2026-10", url: "https://recompsoftware.com/recompiled-games-list/" },
  { game: "Battle Stadium D.O.N", project: "Battle Stadium D.O.N Recomp", platform: "PS2", tool: "PS2Recomp", status: "released", latest: "v1.1 · 2026-11", url: "https://recompsoftware.com/recompiled-games-list/" },
  { game: "Grand Theft Auto: Vice City Stories", project: "VCS Recomp", platform: "PS2", tool: "Static recomp", status: "unverified", latest: "", url: "https://www.gtaboom.com/" },
  { game: "Bloodborne", project: "bbport", platform: "PS4", tool: "Native port (shadPS4-derived)", status: "development", latest: "Not completable yet", url: "https://wccftech.com/fromsoftwares-bloodborne-pc-port-11-years-ps4/" },
  { game: "Grand Theft Auto VI", project: "Unnamed (Xmarc demo)", platform: "PS5", tool: "PS5 static recomp", status: "unverified", latest: "Demo claim", url: "https://en.gamegpu.com/news/igry/rekompilirovannaya-versiya-gta-vi-s-proshivkoj-14-23-zarabotala-na-pk-s-30-fps-cherez-api-vulkan" },
];

const LABELS = { released: "Released", beta: "Beta", development: "In development", unverified: "Rumored", discovered: "New on GitHub" };

// --- GitHub auto-discovery ---------------------------------------------------
// Most specific first: "Switch 2" before "Switch", "Xbox 360" before "Xbox", etc.
const PLATFORMS = [
  [/switch ?2|\bns2\b/i, "Switch 2"], [/\bswitch\b/i, "Switch"], [/\b3ds\b/i, "3DS"], [/\bnds\b|nintendo ds|\bds\b/i, "DS"],
  [/\bn64\b|nintendo 64|n64recomp/i, "N64"], [/gamecube|\bgc\b/i, "GameCube"], [/\bwii\b/i, "Wii"],
  [/virtual boy|vbrecomp/i, "Virtual Boy"], [/game ?boy advance|\bgba/i, "GBA"], [/game ?boy|\bgb-recomp/i, "Game Boy"],
  [/\bsnes|super nintendo/i, "SNES"], [/\bnes\b|nesrecomp/i, "NES"],
  [/xbox ?360|xenon|rexglue/i, "Xbox 360"], [/xbox series/i, "Xbox Series"], [/\bxbox\b/i, "Xbox"],
  [/\bps5\b|playstation 5/i, "PS5"], [/\bps4\b|playstation 4/i, "PS4"], [/\bps3|playstation 3/i, "PS3"],
  [/\bps2|playstation 2/i, "PS2"], [/\bpsp\b/i, "PSP"], [/\bpsx|\bps1\b|playstation/i, "PS1"],
  [/genesis|mega drive/i, "Genesis"], [/saturn/i, "Saturn"], [/dreamcast/i, "Dreamcast"], [/\bcps-?\d|arcade/i, "Arcade"],
];
// Recompiler tools, launchers and indexes — not games.
const NOT_GAMES = /^((n64|xenon|xenos|ps2|ps3|psx|snes|nes|gba|gb|vb|segagenesis|saturn|cps2)[-_]?recomp(iler)?|recomp[-_]?ui|.*(launcher|hub|index|tools?|native-recomp))$/i;

function prettyName(name) {
  return name.replace(/[-_ ]*re-?comp(iled|iler|ilation|ed)?[-_ ]*/gi, " ")
    .replace(/([a-z])([A-Z0-9])/g, "$1 $2").replace(/[-_]+/g, " ").trim()
    .replace(/\b[a-z]/g, (c) => c.toUpperCase()) || name;
}

function fromRepo(r) {
  const text = `${r.name} ${r.description || ""} ${(r.topics || []).join(" ")}`;
  // shortcut: "64" in the name is assumed N64 and anything unmatched is "Other"; extend PLATFORMS when misfiled
  const platform = PLATFORMS.find(([re]) => re.test(text))?.[1] || (/64(?!\d)/.test(r.name) ? "N64" : "Other");
  // "recomp" must end the word, so recompose / recomponent / recompact don't match
  if (r.fork || r.archived || !/re-?comp(iled|ilation|ed)?(?![a-z])/i.test(r.name) || NOT_GAMES.test(r.name)) return null;
  const tool = (r.description || "").match(/\b([\w-]+recomp|rexglue)\b/i)?.[1];
  return {
    game: prettyName(r.name), project: r.full_name, platform, tool: tool || "Static recomp",
    status: "discovered", desc: r.description || "", stars: r.stargazers_count, created: r.created_at,
    latest: `★ ${r.stargazers_count}`, url: r.html_url,
  };
}

const CACHE_KEY = "gh-recomps-v1", TTL = 60 * 60 * 1000; // unauthenticated search: 10 req/min, so cache 1h

async function discover() {
  const cached = JSON.parse(localStorage.getItem(CACHE_KEY) || "null");
  if (cached && Date.now() - cached.t < TTL) return cached;
  const q = "recomp in:name fork:false stars:>=10";
  const pages = await Promise.all(["updated", "stars"].map((sort) =>
    fetch(`https://api.github.com/search/repositories?q=${encodeURIComponent(q)}&sort=${sort}&per_page=100`)
      .then((res) => { if (!res.ok) throw new Error(res.status); return res.json(); })));
  // match on repo name too, since repos move between owners
  const known = new Set(RECOMPS.flatMap((r) => [r.url.toLowerCase(), r.url.split("/").pop().toLowerCase()]));
  const seen = new Map();
  for (const repo of pages.flatMap((p) => p.items)) {
    const e = fromRepo(repo);
    if (e && !known.has(e.url.toLowerCase()) && !known.has(repo.name.toLowerCase())) seen.set(e.url, e);
  }
  const data = { t: Date.now(), items: [...seen.values()].sort((a, b) => b.created.localeCompare(a.created)) };
  localStorage.setItem(CACHE_KEY, JSON.stringify(data));
  return data;
}

// --- UI ------------------------------------------------------------------------
if (typeof document !== "undefined") {
  const $ = (id) => document.getElementById(id);
  let all = RECOMPS, status = "";

  const hue = (s) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 360, 7);
  const el = (tag, cls, text, attrs = {}) => {
    const e = Object.assign(document.createElement(tag), attrs);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  };
  const badge = (cls, text) => { const b = el("span", `badge ${cls}`); b.append(el("span", "dot"), text); return b; };
  const ago = (t) => { const m = Math.round((Date.now() - t) / 60000); return m < 1 ? "just now" : m < 60 ? `${m}m ago` : `${Math.round(m / 60)}h ago`; };

  function card(r) {
    const c = el("article", "card");
    c.style.setProperty("--hue", hue(r.platform));
    const top = el("div", "card-top");
    top.append(badge("platform", r.platform), badge(r.status, LABELS[r.status]));
    const head = el("div");
    head.append(el("h3", "", r.game), el("p", "sub muted", `${r.project} · ${r.tool}`));
    c.append(top, head);
    if (r.desc) c.append(el("p", "desc muted", r.desc));
    const foot = el("div", "card-foot");
    const isNew = r.created && Date.now() - Date.parse(r.created) < 14 * 864e5;
    foot.append(el("span", "muted", (isNew ? "New · " : "") + (r.latest || "—")),
      el("a", "btn", "View →", { href: r.url, target: "_blank", rel: "noopener noreferrer" }));
    c.append(foot);
    return c;
  }

  function renderStats() {
    const stat = (key, label) => {
      const n = key ? all.filter((r) => r.status === key).length : all.length;
      const b = el("button", `stat ${key}`);
      const l = el("div", "stat-label");
      l.append(key ? el("span", "dot") : "", label);
      b.append(l, el("div", "stat-value", String(n)));
      b.onclick = () => selectTab(key);
      return b;
    };
    $("stats").replaceChildren(stat("", "Total projects"), stat("released", "Released"), stat("beta", "Beta"),
      stat("development", "In development"), stat("discovered", "New on GitHub"));
  }

  function renderPlatforms() {
    const cur = $("platform").value;
    $("platform").replaceChildren(new Option("All platforms", ""),
      ...[...new Set(all.map((r) => r.platform))].sort().map((p) => new Option(p, p)));
    $("platform").value = cur;
  }

  function render() {
    const q = $("search").value.trim().toLowerCase();
    const platform = $("platform").value;
    const rows = all.filter((r) =>
      (!status || r.status === status) && (!platform || r.platform === platform) &&
      (!q || [r.game, r.project, r.tool, r.platform, r.desc].join(" ").toLowerCase().includes(q)));
    // curated entries have no star count, so they sink below GitHub ones
    if ($("sort").value === "stars") rows.sort((a, b) => (b.stars ?? -1) - (a.stars ?? -1));
    $("grid").replaceChildren(...rows.map(card));
    $("empty").hidden = rows.length > 0;
    $("count").textContent = `${rows.length} of ${all.length} projects`;
  }

  function selectTab(s) {
    status = s;
    document.querySelectorAll(".tab").forEach((t) => t.classList.toggle("active", t.dataset.status === s));
    render();
  }

  $("tabs").addEventListener("click", (e) => { const t = e.target.closest(".tab"); if (t) selectTab(t.dataset.status); });
  $("search").addEventListener("input", render);
  $("platform").addEventListener("change", render);
  $("sort").addEventListener("change", render);
  $("theme").onclick = () => { localStorage.theme = document.documentElement.classList.toggle("dark") ? "dark" : "light"; };

  const refresh = () => { renderStats(); renderPlatforms(); render(); };
  refresh();
  $("sync").textContent = "Checking GitHub…";
  discover()
    .then((d) => { all = RECOMPS.concat(d.items); $("sync").textContent = `GitHub synced ${ago(d.t)}`; refresh(); })
    .catch(() => { $("sync").textContent = "GitHub unavailable — showing curated list"; });
}

if (typeof module !== "undefined") module.exports = { RECOMPS, fromRepo, prettyName };
