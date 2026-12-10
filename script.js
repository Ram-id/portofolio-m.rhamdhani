// ===== Pengaturan cepat =====
const CONTACT_EMAIL = "muhrhamd@gmail.com";
// Nomor WhatsApp format internasional tanpa "+" / spasi, contoh: "6281234567890".
// Biarkan kosong untuk menyembunyikan tombol WhatsApp.
const WHATSAPP_NUMBER = "6285640626030";

{
  const wa = document.getElementById("waLink");
  const num = WHATSAPP_NUMBER.replace(/\D/g, "");
  if (wa && /^62\d{8,13}$/.test(num)) {
    wa.href = `https://wa.me/${num}?text=${encodeURIComponent("Halo Rhamdhani, saya lihat portofolio Anda dan ingin berdiskusi.")}`;
  } else if (wa) {
    wa.closest("li").remove();
  }
}

const DATA = window.RHS_DATA;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const catLabel = (id) => (DATA.categories.find((c) => c.id === id) || {}).label || id;
const pad = (n) => String(n).padStart(2, "0");
const ARROW = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M7 17 17 7M9 7h8v8"/></svg>`;
const host = (url) => { try { return new URL(url, location.href).host; } catch { return ""; } };

// ===== Navigasi Adaptif Terang/Gelap + Scroll Progress =====
const nav = $("#nav");
const burger = $("#burger");
const progress = $("#progress");
const themedSections = $$("[data-theme]");

function syncNavTheme() {
  const probeY = 52;
  let theme = "light";
  for (const sec of themedSections) {
    const r = sec.getBoundingClientRect();
    if (r.top <= probeY && r.bottom > probeY) {
      theme = sec.dataset.theme || "light";
      break;
    }
  }
  nav.classList.toggle("is-dark", theme === "dark");
}

const onScroll = () => {
  nav.classList.toggle("is-scrolled", window.scrollY > 24);
  syncNavTheme();
  const max = document.documentElement.scrollHeight - window.innerHeight;
  if (progress && max > 0) progress.style.transform = `scaleX(${Math.min(1, Math.max(0, window.scrollY / max))})`;
};
window.addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("resize", syncNavTheme, { passive: true });
onScroll();

burger.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  burger.setAttribute("aria-expanded", open);
});
$$("#navLinks a").forEach((a) => a.addEventListener("click", () => {
  nav.classList.remove("is-open");
  burger.setAttribute("aria-expanded", "false");
}));

// ===== Monogram Ram House: tiap bab = satu "ruang" rumah =====
// q1 atap · q2 titik emas · q3 fondasi · q4 gerbang · all = rumah utuh
const RH_MARK = `<svg class="rh-mark" viewBox="0 0 304 304" aria-hidden="true"><path class="q1" d="M140 0V140H0A140 140 0 0 1 140 0Z"/><circle class="q2" cx="234" cy="70" r="70"/><rect class="q3" y="164" width="140" height="140" rx="14"/><path class="q4" d="M164 304V234A70 70 0 0 1 304 234V304Z"/></svg>`;
$$(".qmark").forEach((el) => { el.innerHTML = RH_MARK; });
const ROOM = { profil: "1", project: "2", desain: "3", perjalanan: "4", kontak: "all" };

const sectionObserver = new IntersectionObserver(
  (entries) => entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    $$("#navLinks a").forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${entry.target.id}`));
    const room = ROOM[entry.target.id];
    if (room) nav.dataset.q = room; else delete nav.dataset.q;
  }),
  { rootMargin: "-38% 0px -54% 0px" }
);
$$("#beranda, .sec[id]").forEach((s) => sectionObserver.observe(s));

// ===== Jam Yogyakarta =====
const clock = $("#clock");
const tick = () => {
  clock.textContent = new Intl.DateTimeFormat("id-ID", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Jakarta" }).format(new Date());
};
tick();
setInterval(tick, 30_000);

// ===== Hero: Cincin 3D + Parallax Lembut (Mindly) =====
const ringCards = [
  { kind: "label", icon: "assets/img/contentlab/logo.jpg", t: "ContentLab", s: "Carousel AI 1 klik", c: "#6366F1" },
  { kind: "img", src: "assets/img/desain/v2/mock_nyaman_kurma_1kg.jpg" },
  { kind: "label", icon: "assets/img/imagio/logo.jpg", t: "IMAGIO", s: "Studio desain AI", c: "#8B5CF6" },
  { kind: "img", src: "assets/img/desain/v2/mock_nyaman_kurma_500g.jpg" },
  { kind: "label", icon: "assets/img/kekrop/01_kekrop_icon.svg", t: "Kekrop", s: "Cutout AI offline", c: "#2585FF" },
  { kind: "img", src: "assets/img/desain/v2/pb_eid_adha.jpg" },
  { kind: "label", icon: "assets/img/inkly/icon.png", t: "Inkly", s: "Jurnal terenkripsi", c: "#D63A79" },
  { kind: "img", src: "assets/img/desain/v2/mock_suki_yellow.jpg" },
];
$("#ring").innerHTML = ringCards.map((c, i) => {
  const angle = (360 / ringCards.length) * i;
  const body = c.kind === "img"
    ? `<img src="${esc(c.src)}" alt="" />`
    : `<span class="rc__ico" style="--c:${c.c}"><img src="${esc(c.icon)}" alt="" /></span><span class="rc__txt"><b>${esc(c.t)}</b><small>${esc(c.s)}</small></span>`;
  return `<div class="rc rc--${c.kind}" style="--a:${angle}deg">${body}</div>`;
}).join("");

if (!reduceMotion) {
  const heroSec = $("#beranda");
  const floats = $$("[data-parallax]", heroSec);
  heroSec.addEventListener("pointermove", (e) => {
    const r = heroSec.getBoundingClientRect();
    const dx = (e.clientX - r.left) / r.width - 0.5;
    const dy = (e.clientY - r.top) / r.height - 0.5;
    floats.forEach((el) => {
      const k = parseFloat(el.dataset.parallax) || 0.02;
      el.style.transform = `translate3d(${(dx * k * 900).toFixed(1)}px, ${(dy * k * 700).toFixed(1)}px, 0)`;
    });
  }, { passive: true });
  heroSec.addEventListener("pointerleave", () => {
    floats.forEach((el) => { el.style.transform = ""; });
  });
}

// ===== Cursor Spotlight Halus di Bab Gelap (Video 3!) =====
if (!reduceMotion) {
  $$(".spotlight-zone").forEach((zone) => {
    let tx = 50, ty = 50, cx = 50, cy = 50, raf = 0;
    const stepLight = () => {
      cx += (tx - cx) * 0.11;
      cy += (ty - cy) * 0.11;
      zone.style.setProperty("--mx", `${cx.toFixed(1)}%`);
      zone.style.setProperty("--my", `${cy.toFixed(1)}%`);
      if (Math.abs(tx - cx) > 0.08 || Math.abs(ty - cy) > 0.08) {
        raf = requestAnimationFrame(stepLight);
      } else {
        raf = 0;
      }
    };
    zone.addEventListener("pointermove", (e) => {
      const r = zone.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width) * 100;
      ty = ((e.clientY - r.top) / r.height) * 100;
      zone.classList.add("is-lit");
      if (!raf) raf = requestAnimationFrame(stepLight);
    }, { passive: true });
    zone.addEventListener("pointerleave", () => zone.classList.remove("is-lit"));
  });
}

// ===== Hanging 3D Flip Cards: Ayunan Pendulum & Klik Balik (Video 2!) =====
const hangerStage = $("#hangerStage");
if (hangerStage) {
  const slots = $$(".hanger-slot", hangerStage);
  if (!reduceMotion) {
    hangerStage.addEventListener("pointermove", (e) => {
      slots.forEach((slot) => {
        const r = slot.getBoundingClientRect();
        const centerX = r.left + r.width / 2;
        const dist = (e.clientX - centerX) / 220;
        const clamped = Math.max(-1, Math.min(1, dist));
        const influence = Math.max(0, 1 - Math.abs(clamped));
        const sway = (-clamped * 3.8 * influence).toFixed(2);
        slot.style.setProperty("--sway", `${sway}deg`);
      });
    }, { passive: true });
    hangerStage.addEventListener("pointerleave", () => {
      slots.forEach((slot) => slot.style.setProperty("--sway", "0deg"));
    });
  }
  $$(".hcard", hangerStage).forEach((card) => {
    card.addEventListener("click", () => {
      const flipped = card.classList.toggle("is-flipped");
      if (!flipped) card.blur();
    });
  });
}

// ===== 02 · Recap Project 2026 (Editorial Spreads + Open Gallery — ZERO BOXES!) =====
let activeCat = "all";
const filterList = [{ id: "all", label: "Semua", count: DATA.projects.length }].concat(
  DATA.categories.map((c) => ({
    id: c.id,
    label: c.label,
    count: DATA.projects.filter((p) => p.category === c.id).length,
  }))
);

function renderFilters() {
  $("#pfilters").innerHTML = filterList.map((f) => `
    <button role="tab" class="${f.id === activeCat ? "is-on" : ""}" aria-selected="${f.id === activeCat}" data-pcat="${esc(f.id)}">
      ${esc(f.label)}<sup>${f.count}</sup>
    </button>`).join("");
}

function renderSpread(p, idx, rev) {
  const img = p.assets.collage || p.assets.cover;
  const ico = p.icon ? `<img class="pspread__ico" src="${esc(p.icon)}" alt="" />` : "";
  const primary = p.links?.live
    ? `<a class="pill pill--ink" href="${esc(p.links.live)}" target="_blank" rel="noopener">Buka live ${ARROW}</a>`
    : p.links?.repo
      ? `<a class="pill pill--ink" href="${esc(p.links.repo)}" target="_blank" rel="noopener">GitHub ${ARROW}</a>`
      : `<a class="pill pill--ink" href="#kontak">Minta demo ${ARROW}</a>`;
  return `
    <article class="pspread${rev ? " pspread--rev" : ""}" style="--pa:${esc(p.accent_color)}">
      <button class="pspread__media" data-project="${esc(p.id)}" aria-label="Lihat detail & galeri ${esc(p.name)}">
        <img src="${esc(img)}" alt="Tampilan ${esc(p.name)}" loading="lazy" />
        <span class="p-badge mono"><i></i>${esc(p.status)}</span>
      </button>
      <div class="pspread__info">
        <div class="pspread__idx">
          <span class="pspread__num">${pad(idx + 1)}</span>
          <span class="pspread__cat mono">${esc(catLabel(p.category))}</span>
        </div>
        <div class="pspread__title">${ico}<h3>${esc(p.name)}</h3></div>
        <p class="pspread__desc">${esc(p.tagline)}</p>
        <ul class="pspread__pts">${p.key_features.slice(0, 3).map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
        <p class="pspread__tech mono">${p.tech_stack.slice(0, 5).map(esc).join(" · ")}</p>
        <div class="pspread__actions">
          ${primary}
          <button class="text-link" data-project="${esc(p.id)}">Detail &amp; galeri (${p.assets.gallery.length}) →</button>
        </div>
      </div>
    </article>`;
}

function renderCompactItem(p, idx) {
  const img = p.assets.collage || p.assets.cover;
  const liveLink = p.links?.live
    ? `<a class="text-link" href="${esc(p.links.live)}" target="_blank" rel="noopener">Live ↗</a>`
    : p.links?.repo
      ? `<a class="text-link" href="${esc(p.links.repo)}" target="_blank" rel="noopener">GitHub ↗</a>`
      : `<a class="text-link" href="#kontak">Minta demo ↗</a>`;
  const repoLink = p.links?.live && p.links?.repo
    ? `<a class="text-link" href="${esc(p.links.repo)}" target="_blank" rel="noopener">GitHub</a>`
    : "";
  return `
    <article class="pitem" style="--pa:${esc(p.accent_color)}">
      <button class="pitem__media" data-project="${esc(p.id)}" aria-label="Lihat detail & galeri ${esc(p.name)}">
        <img src="${esc(img)}" alt="Tampilan ${esc(p.name)}" loading="lazy" />
        <span class="p-badge mono"><i></i>${esc(p.status)}</span>
      </button>
      <div class="pitem__meta">
        <h3>${esc(p.name)}</h3>
        <span class="mono">${pad(idx + 1)} · ${esc(catLabel(p.category))}</span>
      </div>
      <p class="pitem__desc">${esc(p.tagline)}</p>
      <div class="pitem__foot">
        <button class="text-link" data-project="${esc(p.id)}">Detail (${p.assets.gallery.length}) →</button>
        <div class="pitem__links">${repoLink}${liveLink}</div>
      </div>
    </article>`;
}

function renderProjects() {
  const list = activeCat === "all" ? DATA.projects : DATA.projects.filter((p) => p.category === activeCat);
  const grid = $("#projectGrid");
  if (activeCat === "all" || activeCat === "ai_saas") {
    const spreads = list.slice(0, 2);
    const others = list.slice(2);
    grid.innerHTML =
      spreads.map((p, i) => renderSpread(p, i, i % 2 === 1)).join("") +
      (others.length ? `<div class="pother-grid">${others.map((p, i) => renderCompactItem(p, i + 2)).join("")}</div>` : "");
  } else {
    grid.innerHTML = `<div class="pother-grid pother-grid--solo">${list.map((p, i) => renderCompactItem(p, i)).join("")}</div>`;
  }
}

renderFilters();
renderProjects();
$("#pfilters").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-pcat]");
  if (!btn) return;
  activeCat = btn.dataset.pcat;
  renderFilters();
  renderProjects();
});

// ===== 03 · Recap Desain (Curated Studio Showcases + Velvet Dark Logo Stage) =====
const SECTIONS = DATA.design_sections;
const secItems = SECTIONS.map((s) => {
  if (s.kind === "brands") return s.brands.flatMap((b) => b.rows.flat());
  if (s.kind === "commercial_showcase") return [...s.heroes, { src: s.campaign.src, title: s.campaign.title }, ...s.campaign.pieces];
  if (s.kind === "sosmed_pub") return [...s.feeds, ...(s.books || []), ...s.posters.flat()];
  return s.items;
});

function jtile(it, s, n) {
  return `
    <button class="jt" style="--ar:${it.ar}" data-design="${s}:${n}" aria-label="Perbesar ${esc(it.title)}">
      <img src="${esc(it.src)}" alt="${esc(it.title)}" loading="lazy" />
      ${it.badge ? `<span class="jt__badge mono"><i class="g g--q2"></i>${esc(it.badge)}</span>` : ""}
      <span class="jt__cap">${esc(it.title)}</span>
    </button>`;
}
function jrows(rows, s, start = 0) {
  let n = start;
  return rows.map((row) => `<div class="jrow">${row.map((it) => jtile(it, s, n++)).join("")}</div>`).join("");
}

function renderPanel(sec, s) {
  if (sec.kind === "brands") {
    let n = 0;
    return `<div class="brand-spreads">${sec.brands.map((b) => {
      const swatches = b.swatches
        ? `<div class="brand-swatches" aria-label="Palet warna brand">${b.swatches.map((c) => `<i style="--sw:${esc(c)}" title="${esc(c)}"></i>`).join("")}</div>`
        : "";
      const html = `
        <article class="brand-spread">
          <header class="brand-spread__head">
            <div>
              <h3>${esc(b.name)}</h3>
              ${b.tag ? `<span class="brand-spread__tag mono">${esc(b.tag)}</span>` : ""}
              ${swatches}
            </div>
            <p>${esc(b.desc)}</p>
          </header>
          <div class="justified">${jrows(b.rows, s, n)}</div>
        </article>`;
      n += b.rows.flat().length;
      return html;
    }).join("")}</div>`;
  }
  if (sec.kind === "commercial_showcase") {
    const heroHtml = sec.heroes.map((it, n) => `
      <figure class="kom-hero">
        <button class="kom-hero__media" data-design="${s}:${n}" aria-label="Perbesar ${esc(it.title)}">
          <img src="${esc(it.src)}" alt="${esc(it.title)}" loading="lazy" />
        </button>
        <figcaption>
          <span class="mono">${esc(it.tag)}</span>
          <b>${esc(it.title)}</b>
          <small>${esc(it.sub)}</small>
        </figcaption>
      </figure>`).join("");
    const campIdx = sec.heroes.length;
    const piecesHtml = sec.campaign.pieces.map((p, k) => `
      <button class="kom-chip mono" data-design="${s}:${campIdx + 1 + k}">${pad(k + 1)} · ${esc(p.title.replace(/^Bloom & Glow — /, ""))} ↗</button>
    `).join("");
    return `
      <div class="kom-showcase">
        <div class="kom-heroes">${heroHtml}</div>
        <article class="kom-campaign">
          <header class="brand-spread__head">
            <div>
              <h3>${esc(sec.campaign.title)}</h3>
              <span class="brand-spread__tag mono">${esc(sec.campaign.tag)}</span>
            </div>
            <p>${esc(sec.campaign.desc)}</p>
          </header>
          <button class="kom-campaign__stage" data-design="${s}:${campIdx}" aria-label="Perbesar ${esc(sec.campaign.title)}">
            <img src="${esc(sec.campaign.src)}" alt="${esc(sec.campaign.title)}" loading="lazy" />
          </button>
          <div class="kom-chips">${piecesHtml}</div>
        </article>
      </div>`;
  }
  if (sec.kind === "logo") {
    return `<div class="logo-stage"><div class="logos-grid">${sec.items.map((it, n) => `
      <figure class="logo-cell">
        <button class="logo-cell__btn" data-design="${s}:${n}" aria-label="Perbesar logo ${esc(it.title)}">
          <img src="${esc(it.src)}" alt="Logo ${esc(it.title)}" loading="lazy" />
          ${it.badge ? `<span class="jt__badge mono">★ ${esc(it.badge)}</span>` : ""}
        </button>
        <figcaption>${esc(it.title)}</figcaption>
      </figure>`).join("")}
      <div class="logo-cell logo-cell--note">
        <span class="mono">★ Prestasi &amp; Kurasi Identitas</span>
        <h4>Juara 1 Lomba Logo <em>Lustrum XII</em></h4>
        <p>Tujuh identitas visual yang dirancang untuk brand lokal, komunitas, dan acara kampus — seluruhnya diekstraksi transparan di atas satu panggung gelap agar proporsi, kontras, dan siluet setiap logo terbaca utuh tanpa gangguan latar.</p>
      </div>
    </div></div>`;
  }
  if (sec.kind === "sosmed_pub") {
    const feedsHtml = sec.feeds.map((it, n) => `
      <figure class="ig-phone">
        <div class="ig-phone__bar" aria-hidden="true">
          <span class="ig-phone__dot" style="background:${esc(it.accent || "#111216")}">${esc(it.title.slice(0, 1))}</span>
          <span class="ig-phone__handle mono">${esc(it.handle)}</span>
          <span class="ig-phone__dots">•••</span>
        </div>
        <button class="ig-phone__screen${it.fit === "contain" ? " is-contain" : ""}" style="${it.bg ? `--bg:${it.bg}` : ""}" data-design="${s}:${n}" aria-label="Perbesar feed ${esc(it.title)}">
          <img src="${esc(it.src)}" alt="Feed Instagram ${esc(it.title)}" loading="lazy" />
        </button>
        <figcaption><span class="feed__no mono">${pad(n + 1)}</span><b>${esc(it.title)}</b><small class="mono">3×3 Grid Layout</small></figcaption>
      </figure>`).join("");
    const bookStart = sec.feeds.length;
    const booksHtml = (sec.books || []).map((bk, bIdx) => `
      <figure class="book-card">
        <button class="book-card__stage" data-design="${s}:${bookStart + bIdx}" aria-label="Perbesar ${esc(bk.title)}">
          <img src="${esc(bk.src)}" alt="${esc(bk.title)}" loading="lazy" />
        </button>
        <figcaption>
          <span class="mono">${esc(bk.tag)}</span>
          <b>${esc(bk.title)}</b>
        </figcaption>
      </figure>`).join("");
    const postersHtml = jrows(sec.posters, s, bookStart + (sec.books || []).length);
    return `
      <div class="subblock">
        <div class="subblock__head"><h3>Feed Instagram</h3><span class="mono">${sec.feeds.length} akun · Mobile Grid Preview</span></div>
        <div class="feeds">${feedsHtml}</div>
      </div>
      <div class="subblock">
        <div class="subblock__head"><h3>Buku Panduan &amp; Buletin Cetak</h3><span class="mono">${(sec.books || []).length} publikasi · 3D Print Mockup</span></div>
        <div class="books-shelf">${booksHtml}</div>
      </div>
      <div class="subblock">
        <div class="subblock__head"><h3>Poster Acara Kampus</h3><span class="mono">${sec.posters.flat().length} karya · Rasio Utuh</span></div>
        <div class="justified">${postersHtml}</div>
      </div>`;
  }
  return "";
}

$("#dtabs").innerHTML = SECTIONS.map((sec, s) => `
  <button role="tab" id="dtab-${sec.id}" aria-controls="dpanel-${sec.id}" aria-selected="${s === 0}" class="${s === 0 ? "is-on" : ""}" data-dtab="${s}">
    <span class="mono">${pad(s + 1)}</span>${esc(sec.label)}<sup>${secItems[s].length}</sup>
  </button>`).join("");
$("#dpanels").innerHTML = SECTIONS.map((sec, s) => `
  <div class="dpanel${s === 0 ? " is-on" : ""}" role="tabpanel" id="dpanel-${sec.id}" aria-labelledby="dtab-${sec.id}" ${s === 0 ? "" : "hidden"}>${renderPanel(sec, s)}</div>`).join("");
$("#dtabs").addEventListener("click", (e) => {
  const b = e.target.closest("[data-dtab]");
  if (!b) return;
  const s = +b.dataset.dtab;
  $$("#dtabs button").forEach((t, i) => { t.classList.toggle("is-on", i === s); t.setAttribute("aria-selected", i === s); });
  $$(".dpanel").forEach((p, i) => { p.hidden = i !== s; p.classList.toggle("is-on", i === s); });
});

// ===== Cinema Film Strip di Penutup (Yudha motif) =====
const filmSources = [
  ...DATA.projects.map((p) => p.assets.collage || p.assets.cover),
  "assets/img/desain/v2/mock_nyaman_kurma_1kg.jpg",
  "assets/img/desain/v2/mock_nyaman_kurma_500g.jpg",
  "assets/img/desain/v2/mock_suki_yellow.jpg",
  "assets/img/desain/v2/mock_suki_green.jpg",
  "assets/img/desain/v2/pb_eid_adha.jpg",
  "assets/img/desain/v2/pb_janjijiwa.jpg",
];
const filmFrames = filmSources.map((src) => `<span><img src="${esc(src)}" alt="" loading="lazy" /></span>`).join("");
$("#film").innerHTML = `<div class="film__strip">${filmFrames}${filmFrames}</div>`;

// ===== Modal Galeri & Detail =====
const modal = $("#modal");
const modalBody = $("#modalBody");
let gallery = { items: [], i: 0, info: "", sub: "" };

function projectInfo(p) {
  const links = [];
  if (p.links?.live) links.push(`<a class="pill pill--gold" href="${esc(p.links.live)}" target="_blank" rel="noopener">Buka live ${ARROW}</a>`);
  if (p.links?.demo_request) links.push(`<a class="pill pill--gold" href="${esc(p.links.demo_request)}" data-close>Minta demo ${ARROW}</a>`);
  if (p.links?.repo) links.push(`<a class="pill pill--line" href="${esc(p.links.repo)}" target="_blank" rel="noopener">GitHub ${ARROW}</a>`);
  return `
    <aside class="minfo" style="--pa:${esc(p.accent_color)}">
      <p class="mono minfo__meta"><i></i>${esc(p.status)}</p>
      <div class="minfo__head">
        ${p.icon ? `<img class="minfo__ico" src="${esc(p.icon)}" alt="" />` : ""}
        <h3>${esc(p.name)} <small>v${esc(p.version)}</small></h3>
      </div>
      <p class="minfo__role">${esc(p.role)}</p>
      <p>${esc(p.tagline)}</p>
      <ol>${p.key_features.map((f) => `<li>${esc(f)}</li>`).join("")}</ol>
      <ul class="minfo__tech mono">${p.tech_stack.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
      <p class="mono minfo__biz">${esc(p.business_model)}</p>
      <div class="minfo__links">${links.join("")}</div>
      ${p.links?.live ? `<p class="mono minfo__url">${esc(host(p.links.live))}</p>` : ""}
    </aside>`;
}

function drawModal() {
  const { items, i, info, sub } = gallery;
  const cur = items[i];
  const many = items.length > 1;
  modalBody.className = `modal__inner${info ? " modal__inner--info" : ""}`;
  modalBody.innerHTML = `
    <div class="modal__top">
      <div><p class="mono modal__sub">${esc(sub)}</p><h3>${esc(cur.title)}</h3></div>
      <div class="modal__ctrl">
        ${many ? `<span class="mono">${pad(i + 1)} / ${pad(items.length)}</span>` : ""}
        <button class="modal__x" data-close aria-label="Tutup">✕</button>
      </div>
    </div>
    <div class="modal__body">
      <div class="modal__media">
        <div class="modal__stage">
          ${many ? `<button class="modal__nav modal__nav--prev" data-step="-1" aria-label="Sebelumnya">←</button>` : ""}
          <img src="${esc(cur.src)}" alt="${esc(cur.title)}" />
          ${many ? `<button class="modal__nav modal__nav--next" data-step="1" aria-label="Berikutnya">→</button>` : ""}
        </div>
        ${many ? `<div class="modal__thumbs">${items.map((it, n) =>
          `<button class="${n === i ? "is-active" : ""}" data-goto="${n}" aria-label="Gambar ${n + 1}"><img src="${esc(it.src)}" alt="" loading="lazy" /></button>`).join("")}</div>` : ""}
      </div>
      ${info}
    </div>`;
}
function openModal(opts) {
  gallery = { info: "", sub: "", i: 0, ...opts };
  drawModal();
  if (!modal.open) modal.showModal();
}
const step = (d) => { gallery.i = (gallery.i + d + gallery.items.length) % gallery.items.length; drawModal(); };

document.addEventListener("click", (e) => {
  const pr = e.target.closest("[data-project]");
  if (pr) {
    const p = DATA.projects.find((x) => x.id === pr.dataset.project);
    if (p) openModal({
      sub: catLabel(p.category),
      items: p.assets.gallery.map((src) => ({ src, title: p.name })),
      info: projectInfo(p),
    });
    return;
  }
  const d = e.target.closest("[data-design]");
  if (d) {
    const [s, n] = d.dataset.design.split(":").map(Number);
    const items = secItems[s].map((it) => ({ src: it.full || it.src, title: it.title }));
    return openModal({ sub: `Recap desain · ${SECTIONS[s].label}`, items, i: n });
  }
  const s = e.target.closest("[data-step]");
  if (s) return step(+s.dataset.step);
  const go = e.target.closest("[data-goto]");
  if (go) { gallery.i = +go.dataset.goto; return drawModal(); }
  if (e.target.closest("[data-close]") || e.target === modal) modal.close();
});
document.addEventListener("keydown", (e) => {
  if (!modal.open || gallery.items.length < 2) return;
  if (e.key === "ArrowRight") step(1);
  if (e.key === "ArrowLeft") step(-1);
});

// ===== Animasi Muncul & Hitung Angka =====
function countUp(el) {
  const target = +el.dataset.count;
  const suffix = el.dataset.suffix || "";
  if (reduceMotion) { el.textContent = target + suffix; return; }
  const t0 = performance.now();
  const frameFn = (t) => {
    const p = Math.min(1, (t - t0) / 1100);
    el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + suffix;
    if (p < 1) requestAnimationFrame(frameFn);
  };
  el.textContent = "0" + suffix;
  requestAnimationFrame(frameFn);
}
const revealObserver = new IntersectionObserver(
  (entries) => entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("is-visible");
    $$("[data-count]", entry.target).forEach(countUp);
    revealObserver.unobserve(entry.target);
  }),
  { threshold: 0.05 }
);
$$(".reveal").forEach((el) => revealObserver.observe(el));

// ===== Salin Email 1 Klik =====
const copyBtn = $("#copyEmail");
if (copyBtn) {
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      copyBtn.textContent = "Tersalin ✓";
      copyBtn.classList.add("is-done");
      setTimeout(() => { copyBtn.textContent = "Salin"; copyBtn.classList.remove("is-done"); }, 2000);
    } catch {
      window.location.href = `mailto:${CONTACT_EMAIL}`;
    }
  });
}

// ===== Formulir Kontak =====
$("#contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const d = new FormData(e.target);
  const subject = encodeURIComponent(`Pesan Portofolio — ${d.get("nama")}`);
  const body = encodeURIComponent(`${d.get("pesan")}\n\n— ${d.get("nama")} (${d.get("email")})`);
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  $("#formNote").textContent = "Terima kasih! Aplikasi email Anda akan terbuka.";
  e.target.reset();
});

{ const y = $("#year"); if (y) y.textContent = new Date().getFullYear(); }
