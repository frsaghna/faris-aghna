const dict = JSON.parse(document.getElementById("i18n").textContent);

const root = document.documentElement;
let langBtns, themeBtn;

function setLang(lang) {
  const dict = JSON.parse(document.getElementById("i18n").textContent);
  root.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[lang][key]) el.textContent = dict[lang][key];
  });
  const lt = document.getElementById("lang-toggle"); if (lt) lt.textContent = lang.toUpperCase();
  try { localStorage.setItem("lang", lang); } catch {}
}
function setTheme(theme) {
  root.dataset.theme = theme;
  const knob = themeBtn?.querySelector(".theme-knob");
  if (knob) knob.textContent = theme === "dark" ? "☾" : "☀";
  try { localStorage.setItem("theme", theme); } catch {}
}

function init() {
  document.querySelectorAll(".card.products, .card.skills, .card.history")
    .forEach((el) => { el.style.viewTransitionName = ""; });
  langBtns = document.querySelectorAll(".lang-switch button");
  themeBtn = document.getElementById("theme-toggle");
  let lang = "en", theme = "light";
  try {
    lang = localStorage.getItem("lang") || "en";
    theme = localStorage.getItem("theme") ||
      (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  } catch {}
  setLang(lang);
  setTheme(theme);
  langBtns.forEach((b) => {
    if (b.dataset.bound) return;
    b.dataset.bound = "1";
    b.addEventListener("click", () => setLang(b.dataset.lang));
  });
  if (themeBtn && !themeBtn.dataset.bound) {
    themeBtn.dataset.bound = "1";
    themeBtn.addEventListener("click", () =>
      setTheme(root.dataset.theme === "dark" ? "light" : "dark"));
  }
}

document.addEventListener("click", (e) => {
  const lb = e.target.closest("#lang-toggle");
  if (lb) { setLang(document.documentElement.lang === "id" ? "en" : "id"); return; }
  const a = e.target.closest("a[href]");
  if (!a) return;
  const map = { "/projects": "products", "/skills": "skills", "/history": "history" };
  const path = new URL(a.href).pathname;
  let morph = map[path];
  if (!morph && path === "/") {
    const head = document.querySelector(".page-head");
    if (head) morph =
      head.classList.contains("skills-head") ? "skills" :
      head.classList.contains("history-head") ? "history" : "products";
  }
  if (!morph) return;
  root.dataset.morph = morph;
  document.querySelectorAll(".card.products, .card.skills, .card.history")
    .forEach((el) => {
      if (!el.classList.contains(morph)) el.style.viewTransitionName = "none";
    });
});

document.addEventListener("astro:before-preparation", (e) => {
  if (e.to.pathname === "/" && document.querySelector(".page-head .label")?.textContent.trim() === "404") {
    const names = ["about", "products", "skills", "history"];
    let top = "about";
    try {
      const saved = JSON.parse(sessionStorage.getItem("deckOrder") || "null");
      if (Array.isArray(saved) && saved.length === 4) top = names[saved[0]];
    } catch {}
    const head = document.querySelector(".page-head");
    if (head) head.style.viewTransitionName = top;
    root.dataset.morph = top;
  }
  const map = { "/projects": "products", "/skills": "skills", "/history": "history" };
  let morph = map[e.to.pathname];
  if (!morph && e.to.pathname === "/") morph = map[e.from.pathname];
  if (!morph) return;
  root.dataset.morph = morph;
  document.querySelectorAll(".card.products, .card.skills, .card.history")
    .forEach((el) => {
      el.style.viewTransitionName = el.classList.contains(morph) ? "" : "none";
    });
});
document.addEventListener("astro:before-swap", (e) => {
  try {
    if (window.matchMedia("(max-width: 820px)").matches) {
      const saved = JSON.parse(sessionStorage.getItem("deckOrder") || "null");
      const cards = e.newDocument.querySelectorAll(".bento .card");
      if (Array.isArray(saved) && saved.length === cards.length) {
        saved.forEach((ci, depth) => {
          const el = cards[ci];
          el.style.zIndex = String(20 - depth);
          el.style.transform = depth === 0 ? "" :
            `translateY(${depth * 10}px) scale(${1 - depth * 0.035}) rotate(${depth % 2 ? 1.2 : -1.2}deg)`;
          el.style.pointerEvents = depth === 0 ? "auto" : "none";
          el.style.opacity = depth === 0 ? "1" : "0";
        });
        const bento = e.newDocument.querySelector(".bento");
        if (bento) { void bento.offsetHeight; }
      }
    }
  } catch {}
  const morph = root.dataset.morph;
  if (!morph) return;
  e.newDocument.documentElement.dataset.morph = morph;

  try {
    const lang = localStorage.getItem("lang") || "en";
    if (lang !== "en") {
      const el = e.newDocument.getElementById("i18n");
      if (el) {
        const dict = JSON.parse(el.textContent);
        e.newDocument.querySelectorAll("[data-i18n]").forEach((el) => {
          const v = dict[lang]?.[el.getAttribute("data-i18n")];
          if (v) el.textContent = v;
        });
        e.newDocument.documentElement.lang = lang;
      }
    }
  } catch {}
  e.newDocument.querySelectorAll(".card.products, .card.skills, .card.history")
    .forEach((el) => {
      if (!el.classList.contains(morph)) el.style.viewTransitionName = "none";
    });
});
document.addEventListener("astro:page-load", init);

async function livePRs() {
  const list = document.querySelector(".pr-list");
  const stat = document.querySelector(".proof li b, .stat b");
  if (!list && !stat) return;
  let items = null;
  try {
    const cached = JSON.parse(sessionStorage.getItem("mergedPRs") || "null");
    if (cached && Date.now() - cached.at < 3600000) items = cached.items;
  } catch {}
  if (!items) {
    try {
      const q = encodeURIComponent("author:frsaghna type:pr is:merged -user:frsaghna");
      const res = await fetch(
        "https://api.github.com/search/issues?q=" + q + "&per_page=100&sort=updated&order=desc",
        { headers: { Accept: "application/vnd.github+json" } });
      if (!res.ok) return;
      const data = await res.json();
      items = data.items.map((it) => ({
        repo: it.repository_url.replace("https://api.github.com/repos/", ""),
        number: it.number,
        title: it.title,
        url: it.html_url,
        closed: it.closed_at,
      })).sort((a, b) => b.closed.localeCompare(a.closed));
      try { sessionStorage.setItem("mergedPRs", JSON.stringify({ at: Date.now(), items })); } catch {}
    } catch { return; }
  }
  if (!items.length) return;
  if (stat) stat.textContent = items.length;
  if (!list) return;
  const curated = {};
  list.querySelectorAll(".pr-row").forEach((row) => {
    const desc = row.querySelector(".pr-desc");
    if (desc?.dataset.i18n) curated[row.href] = desc.dataset.i18n;
  });
  const dict = JSON.parse(document.getElementById("i18n").textContent);
  const lang = document.documentElement.lang || "en";
  const months = ["jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov","dec"];
  list.innerHTML = items.slice(0, 10).map((it) => {
    const d = new Date(it.closed);
    const date = d.getDate() + " " + months[d.getMonth()] + " " + d.getFullYear();
    const key = curated[it.url];
    const desc = key ? (dict[lang]?.[key] || it.title) : it.title;
    const descAttr = key ? ' data-i18n="' + key + '"' : "";
    const esc = (t) => t.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    return '<a class="pr-row" href="' + it.url + '" target="_blank" rel="noopener">' +
      '<span class="pr-repo">' + esc(it.repo) + " <em>#" + it.number + "</em></span>" +
      '<span class="pr-desc"' + descAttr + ">" + esc(desc) + "</span>" +
      '<span class="pr-date">' + date + "</span>" +
      '<span class="pr-state" data-i18n="merged">' + esc(dict[lang]?.merged || "merged") + "</span></a>";
  }).join("") + (items.length > 10
    ? '<a class="pr-row pr-more" href="https://github.com/pulls?q=is%3Apr+author%3Afrsaghna+is%3Amerged" target="_blank" rel="noopener"><span class="pr-repo">+ ' + (items.length - 10) + ' more</span><span class="pr-desc">see all on github ↗</span></a>'
    : "");
}
document.addEventListener("astro:page-load", livePRs);
