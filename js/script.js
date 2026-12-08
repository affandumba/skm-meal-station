/* ===== SKM Meal Station – shared script =====
   Libraries (vendored in js/vendor): GSAP + ScrollTrigger, Lenis */

// >>> EDIT THESE when the owner confirms the real details <<<
const CONFIG = {
  whatsapp: "918861157806",   // country code + number, digits only
  openHour: 9,                // 9:00 AM
  closeHour: 23               // 11:00 PM (extended during exams)
};

/* Single source of truth: category -> [emoji, tagline, items]. Edit here to add/remove items. */
const CATALOG = {
  "Maggi & Noodles": { e: "🍜", d: "Steaming bowls for any hour", items: [
    ["Maggi", "🍜", 1],
    ["Masala Maggi", "🍜", 1],
    ["Cheese Maggi", "🧀", 1],
    ["Peri Peri Noodles", "🍝", 1],
    ["Hakka Noodles", "🥡", 1],
    ["Cup Noodles", "🍲", 0]
  ] },
  "Rolls & Sandwiches": { e: "🌯", d: "Made fresh on the spot", items: [
    ["Veg Roll", "🌯", 1],
    ["Egg Roll", "🌯", 1],
    ["Paneer Roll", "🌯", 1],
    ["Veg Sandwich", "🥪", 1],
    ["Grilled Sandwich", "🥪", 1],
    ["Cheese Sandwich", "🧀", 1],
    ["Bread Omelette", "🍳", 1],
    ["Veg Burger", "🍔", 1]
  ] },
  "Hot Snacks": { e: "🥟", d: "Crispy, hot and savoury", items: [
    ["Samosa", "🥟", 1],
    ["Veg Cutlet", "🥙", 1],
    ["Bread Pakora", "🍞", 1],
    ["Vada Pav", "🍔", 1],
    ["Pav Bhaji", "🍛", 1],
    ["Momos", "🥟", 1],
    ["Garlic Bread", "🥖", 1]
  ] },
  "Fries & Chips": { e: "🍟", d: "Crunch in every bite", items: [
    ["Peri Peri Fries", "🍟", 1],
    ["French Fries", "🍟", 1],
    ["Chips", "🥔", 0],
    ["Nachos", "🌮", 0],
    ["Popcorn", "🍿", 0]
  ] },
  "Bakery": { e: "🥐", d: "Freshly baked favourites", items: [
    ["Puffs", "🥐", 0],
    ["Egg Puff", "🥐", 0],
    ["Paneer Puff", "🥐", 0],
    ["Donuts", "🍩", 0],
    ["Cream Buns", "🥯", 0],
    ["Jam Buns", "🍞", 0],
    ["Pastries", "🍰", 0],
    ["Cake Slices", "🍰", 0],
    ["Brownies", "🍫", 0],
    ["Muffins", "🧁", 0],
    ["Cookies", "🍪", 0],
    ["Rusk", "🍞", 0]
  ] },
  "Chocolates & Biscuits": { e: "🍫", d: "Sweet pick-me-ups", items: [
    ["Gems Chocolate", "🍫", 0],
    ["Chocolate Bars", "🍫", 0],
    ["Biscuits", "🍪", 0],
    ["Cream Biscuits", "🍪", 0],
    ["Wafers", "🧇", 0],
    ["Candies & Toffees", "🍬", 0],
    ["Chikki", "🥜", 0],
    ["Jams", "🍓", 0]
  ] },
  "Ice Creams & Softies": { e: "🍦", d: "Chilled treats to beat the heat", items: [
    ["Ice Creams", "🍨", 0],
    ["Softies", "🍦", 0],
    ["Ice Cream Cones", "🍦", 0],
    ["Ice Cream Cups", "🍨", 0],
    ["Kulfi", "🍧", 0]
  ] },
  "Cold Drinks": { e: "🥤", d: "Cool, fizzy and refreshing", items: [
    ["Cold Drinks", "🥤", 0],
    ["Packaged Juice", "🧃", 0],
    ["Milkshakes", "🥛", 0],
    ["Lassi", "🥛", 0],
    ["Energy Drinks", "⚡", 0],
    ["Iced Tea", "🧋", 0]
  ] },
  "Tea & Coffee": { e: "☕", d: "Warm cups for long study nights", items: [
    ["Tea", "🍵", 1],
    ["Coffee", "☕", 1],
    ["Malted Milk Drinks", "🥛", 1]
  ] },
  "Instant & Namkeen": { e: "🥣", d: "Pantry picks and crunchy mixes", items: [
    ["Instant Pasta", "🍝", 0],
    ["Instant Soup", "🥣", 0],
    ["Oats", "🥣", 0],
    ["Namkeen & Mixture", "🥨", 0],
    ["Dry Fruits", "🥜", 0]
  ] },
  "Daily Essentials": { e: "🛒", d: "Everyday small-shop needs", items: [
    ["Bottled Water", "💧", 0],
    ["Milk Packets", "🥛", 0],
    ["Bread Loaf", "🍞", 0],
    ["Eggs", "🥚", 0],
    ["Butter & Cheese", "🧈", 0],
    ["Sauces & Spreads", "🍯", 0],
    ["Chewing Gum & Mints", "🍬", 0]
  ] },
};
const MENU = Object.entries(CATALOG).flatMap(([c, v]) => v.items.map(([n, e, hot]) => ({ n, c, e, hot })));
const CATS = Object.keys(CATALOG);
const GRAD = Object.fromEntries(CATS.map((c, i) => [c, "g" + (i + 1)]));
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches || /[?&]static(=|&|$)/.test(location.search);
const hasGSAP = typeof gsap !== "undefined";

/* ---------- data-driven home content ---------- */
const catGrid = $("#catGrid");
if (catGrid) {
  catGrid.innerHTML = CATS.map(c => {
    const v = CATALOG[c], names = v.items.slice(0, 4).map(i => i[0]).join(", ");
    return `<a class="cat ${GRAD[c]}" href="menu.html?cat=${encodeURIComponent(c)}" data-reveal>
      <span class="em">${v.e}</span><h3>${c.replace("&", "&amp;")}</h3>
      <p>${names}${v.items.length > 4 ? " and more" : ""}.</p><span class="go">${v.items.length} items →</span></a>`;
  }).join("");
}
$$("[data-stat]").forEach(el => el.dataset.count = el.dataset.stat === "items" ? MENU.length : CATS.length);

/* ---------- theme (night mode) ---------- */
const root = document.documentElement;
if (localStorage.getItem("skm_theme") === "night") root.dataset.theme = "night";
function syncThemeIcon() {
  const b = $("#themeBtn"); if (b) b.textContent = root.dataset.theme === "night" ? "☀️" : "🌙";
}
$("#themeBtn")?.addEventListener("click", () => {
  const night = root.dataset.theme !== "night";
  if (night) root.dataset.theme = "night"; else delete root.dataset.theme;
  localStorage.setItem("skm_theme", night ? "night" : "day");
  syncThemeIcon();
  toast(night ? "Night mode on 🌙 Happy late-night studying" : "Day mode on ☀️");
});
syncThemeIcon();

/* ---------- toast ---------- */
let toastT;
function toast(msg) {
  const t = $("#toast"); if (!t) return;
  t.textContent = msg; t.classList.add("on");
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("on"), 2400);
}

/* ---------- mobile nav ---------- */
const nav = $("#nav"), menuBtn = $("#menuBtn");
menuBtn?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
  menuBtn.textContent = open ? "✕" : "☰";
});

/* ---------- open / closed status ---------- */
const statusEl = $("#status");
if (statusEl) {
  const h = new Date().getHours();
  const open = h >= CONFIG.openHour && h < CONFIG.closeHour;
  statusEl.classList.add(open ? "open" : "closed");
  $("span", statusEl).textContent = open ? "Open now · until 11 PM" : "Closed now · opens at 9 AM";
}
// highlight today's row on About page
const todayRow = $("#hoursToday"); if (todayRow) todayRow.classList.add("today");

/* ---------- pre-order tray ---------- */
let tray = {};
try { tray = JSON.parse(localStorage.getItem("skm_tray") || "{}"); } catch (e) { tray = {}; }
const trayCount = () => Object.values(tray).reduce((a, b) => a + b, 0);
const saveTray = () => { localStorage.setItem("skm_tray", JSON.stringify(tray)); renderTray(); };
const emojiOf = n => (MENU.find(m => m.n === n) || {}).e || "🍽️";

function renderTray() {
  const list = $("#trayList"), badge = $("#trayBadge");
  const c = trayCount();
  if (badge) { badge.textContent = c; badge.classList.toggle("on", c > 0); }
  if (!list) return;
  const names = Object.keys(tray);
  list.innerHTML = names.length ? names.map(n => `
    <div class="t-row"><span class="e">${emojiOf(n)}</span><b>${n}</b>
      <div class="qty"><button data-d="-1" data-n="${n}" aria-label="Remove one ${n}">−</button>
      <span>${tray[n]}</span><button data-d="1" data-n="${n}" aria-label="Add one ${n}">+</button></div>
    </div>`).join("")
    : `<div class="t-empty"><span>🛒</span>Your tray is empty.<br>Add something tasty from the menu!</div>`;
  const send = $("#traySend"); if (send) send.disabled = !names.length;
}
function addToTray(n) {
  tray[n] = (tray[n] || 0) + 1; saveTray(); toast(`${emojiOf(n)} ${n} added to your tray`);
  const b = $("#trayBtn");
  if (b && hasGSAP) gsap.fromTo(b, { scale: 1.35 }, { scale: 1, duration: .5, ease: "elastic.out(1,.5)" });
}
function openTray(on) {
  $("#tray").classList.toggle("on", on); $("#scrim").classList.toggle("on", on);
  if (window.lenis) on ? lenis.stop() : lenis.start();
}
$("#trayBtn")?.addEventListener("click", () => openTray(true));
$("#trayClose")?.addEventListener("click", () => openTray(false));
$("#scrim")?.addEventListener("click", () => openTray(false));
document.addEventListener("keydown", e => { if (e.key === "Escape") openTray(false); });
$("#trayList")?.addEventListener("click", e => {
  const b = e.target.closest("button[data-n]"); if (!b) return;
  const n = b.dataset.n; tray[n] += +b.dataset.d;
  if (tray[n] <= 0) delete tray[n];
  saveTray();
});
$("#trayClear")?.addEventListener("click", () => { tray = {}; saveTray(); });
$("#traySend")?.addEventListener("click", () => {
  const name = $("#trayName").value.trim(), room = $("#trayRoom").value.trim();
  if (!name || !room) { toast("Please add your name and room first"); return; }
  const lines = Object.entries(tray).map(([n, q]) => `• ${q} × ${n}`).join("\n");
  const text = `Hi SKM Meal Station! I'm ${name} (Room ${room}). I'd like to pre-order:\n${lines}`;
  window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  toast("Opening WhatsApp… just press send ✅");
});
renderTray();

/* ---------- menu page ---------- */
const grid = $("#items");
if (grid) {
  const cats = ["All", ...new Set(MENU.map(m => m.c))];
  const filters = $("#filters"), search = $("#search"), empty = $("#empty");
  let active = new URLSearchParams(location.search).get("cat") || "All";
  if (!cats.includes(active)) active = "All";
  cats.forEach(c => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "chip" + (c === active ? " on" : ""); b.textContent = c;
    b.onclick = () => { active = c; $$(".chip", filters).forEach(x => x.classList.toggle("on", x === b)); render(); };
    filters.appendChild(b);
  });
  function render() {
    const q = search.value.trim().toLowerCase();
    const list = MENU.filter(m => (active === "All" || m.c === active) && m.n.toLowerCase().includes(q));
    grid.innerHTML = list.map(m => `
      <article class="item">
        <div class="art ${GRAD[m.c]}"><span aria-hidden="true">${m.e}</span></div>
        <div class="body"><small>${m.c}</small><h3>${m.n}</h3>
          <div class="row">${m.hot ? '<span class="tag">🔥 Freshly made</span>' : '<span class="tag">Ready to grab</span>'}
          <button class="btn sm" data-add="${m.n}" type="button">+ Add</button></div>
        </div>
      </article>`).join("");
    empty.style.display = list.length ? "none" : "block";
    if (hasGSAP && !reduce) gsap.from(".item", { y: 40, opacity: 0, scale: .94, duration: .55, stagger: .04, ease: "power3.out", clearProps: "all" });
    bindHover();
  }
  grid.addEventListener("click", e => { const b = e.target.closest("[data-add]"); if (b) addToTray(b.dataset.add); });
  search.addEventListener("input", render);
  render();
}

/* ---------- contact form ---------- */
const form = $("#orderForm");
if (form) {
  const show = (id, bad) => { $("#" + id).style.display = bad ? "block" : "none"; return bad; };
  form.addEventListener("submit", ev => {
    ev.preventDefault();
    const name = form.name.value.trim(), room = form.room.value.trim(), msg = form.message.value.trim();
    const bad = [show("eName", !name), show("eRoom", !room), show("eMsg", msg.length < 3)].some(Boolean);
    if (bad) { if (hasGSAP) gsap.fromTo(form, { x: -8 }, { x: 0, duration: .5, ease: "elastic.out(1,.3)" }); return; }
    const order = Object.entries(tray).map(([n, q]) => `${q} × ${n}`).join(", ");
    const text = `Hi SKM Meal Station! I'm ${name} (Room ${room}). ${form.kind.value}: ${msg}` + (order ? `\nTray: ${order}` : "");
    $("#ok").style.display = "block";
    window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    form.reset();
  });
}

/* ---------- footer year, back-to-top ---------- */
const yr = $("#year"); if (yr) yr.textContent = new Date().getFullYear();
$("#toTop")?.addEventListener("click", () => window.lenis ? lenis.scrollTo(0) : scrollTo({ top: 0, behavior: "smooth" }));

/* ---------- header: glass + hide on scroll down ---------- */
const header = $("header.site");
let lastY = 0;
function onScroll() {
  const y = scrollY;
  header.classList.toggle("scrolled", y > 40);
  header.classList.toggle("hide", y > 400 && y > lastY && !$("#nav.open"));
  lastY = y;
  const max = document.documentElement.scrollHeight - innerHeight;
  const p = $("#progress"); if (p) p.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";
  $("#toTop")?.classList.toggle("on", y > 700);
}
addEventListener("scroll", onScroll, { passive: true }); onScroll();

/* ---------- custom cursor + hover states + magnetic buttons ---------- */
const cur = $(".cursor"), dot = $(".cursor-dot");
if (cur && matchMedia("(pointer:fine)").matches && hasGSAP) {
  const xs = gsap.quickTo(cur, "x", { duration: .35, ease: "power3" }), ys = gsap.quickTo(cur, "y", { duration: .35, ease: "power3" });
  addEventListener("mousemove", e => {
    cur.style.opacity = dot.style.opacity = 1;
    xs(e.clientX); ys(e.clientY); dot.style.transform = `translate(${e.clientX}px,${e.clientY}px)`;
  });
}
function bindHover() {
  $$("a,button,.item,.cat,.chip", document).forEach(el => {
    if (el._h) return; el._h = 1;
    el.addEventListener("mouseenter", () => cur?.classList.add("hover"));
    el.addEventListener("mouseleave", () => cur?.classList.remove("hover"));
  });
}
bindHover();
if (hasGSAP && matchMedia("(pointer:fine)").matches && !reduce) {
  $$(".btn:not(.sm),.icon-btn").forEach(b => {
    b.addEventListener("mousemove", e => {
      const r = b.getBoundingClientRect();
      gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * .25, y: (e.clientY - r.top - r.height / 2) * .35, duration: .3 });
    });
    b.addEventListener("mouseleave", () => gsap.to(b, { x: 0, y: 0, duration: .6, ease: "elastic.out(1,.4)" }));
  });
  // 3D tilt on category cards
  $$(".cat").forEach(c => {
    c.addEventListener("mousemove", e => {
      const r = c.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      c.style.setProperty("--mx", px * 100 + "%"); c.style.setProperty("--my", py * 100 + "%");
      gsap.to(c, { rotateY: (px - .5) * 18, rotateX: (.5 - py) * 18, duration: .4, transformPerspective: 900 });
    });
    c.addEventListener("mouseleave", () => gsap.to(c, { rotateX: 0, rotateY: 0, duration: .7, ease: "elastic.out(1,.5)" }));
  });
}

/* ---------- animations ---------- */
function splitWords(el) {
  const html = el.innerHTML.trim().split(/(<em>.*?<\/em>|\s+)/).filter(s => s && !/^\s+$/.test(s));
  el.innerHTML = html.map(w => `<span class="split-line" style="display:inline-block;overflow:hidden;vertical-align:top"><span class="w" style="display:inline-block">${w}&nbsp;</span></span>`).join("");
  return $$(".w", el);
}
let inited = false;
function initAnimations() {
  if (inited) return; inited = true;
  if (!hasGSAP) return;
  gsap.registerPlugin(ScrollTrigger);

  // smooth scroll
  if (typeof Lenis !== "undefined" && !reduce) {
    window.lenis = new Lenis({ lerp: .09, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  if (reduce) { $$("[data-reveal]").forEach(e => e.style.cssText = "opacity:1;transform:none"); return; }

  // hero intro
  const h1 = $(".hero h1");
  if (h1) {
    const words = splitWords(h1);
    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
    tl.from(".hero .status", { y: 20, opacity: 0, duration: .7 })
      .from(words, { yPercent: 115, rotate: 4, duration: 1, stagger: .07 }, "-=.4")
      .from(".hero .lead", { y: 24, opacity: 0, duration: .8 }, "-=.6")
      .from(".hero .cta > *", { y: 24, opacity: 0, duration: .7, stagger: .12 }, "-=.6")
      .from(".hero-art .plate", { scale: .2, opacity: 0, duration: 1.2, ease: "elastic.out(1,.55)" }, 0.2)
      .from(".hero-art .logo", { scale: 0, rotate: -200, duration: 1.2 }, 0.5)
      .from(".float", { scale: 0, opacity: 0, duration: .9, stagger: .09, ease: "back.out(2.2)" }, 0.7);
    // endless float
    $$(".float").forEach((f, i) => gsap.to(f, { y: (i % 2 ? -1 : 1) * (14 + i * 3), rotate: (i % 2 ? 1 : -1) * 14, duration: 2.4 + i * .3, repeat: -1, yoyo: true, ease: "sine.inOut" }));
    // mouse parallax
    const art = $(".hero-art");
    addEventListener("mousemove", e => {
      const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
      gsap.to(".float", { x: i => x * (30 + i * 12), duration: 1, overwrite: "auto" });
      gsap.to(".hero-art .plate,.hero-art .logo", { x: x * -18, y: y * -18, duration: 1.2 });
      gsap.to(".blob.b1", { x: x * -60, y: y * -40, duration: 2 });
      gsap.to(".blob.b2", { x: x * 70, y: y * 50, duration: 2 });
    });
    // blobs drift
    gsap.to(".blob.b3", { x: 120, y: -80, duration: 9, repeat: -1, yoyo: true, ease: "sine.inOut" });
    // hero scroll parallax
    gsap.to(".hero .grid", { yPercent: 14, opacity: .25, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
  }

  // page head intro
  const ph = $(".page-head h1");
  if (ph) {
    const words = splitWords(ph);
    gsap.timeline({ defaults: { ease: "power4.out" } })
      .from(words, { yPercent: 115, duration: .9, stagger: .07, delay: .1 })
      .from(".page-head p", { y: 20, opacity: 0, duration: .7 }, "-=.4");
    gsap.to(".page-head .blob", { y: 80, ease: "none", scrollTrigger: { trigger: ".page-head", start: "top top", end: "bottom top", scrub: true } });
  }

  // generic reveals
  ScrollTrigger.batch("[data-reveal]", {
    start: "top 88%",
    onEnter: els => gsap.to(els, { opacity: 1, y: 0, duration: .9, stagger: .1, ease: "power3.out" })
  });

  // counters
  $$("[data-count]").forEach(el => {
    const end = +el.dataset.count, o = { v: 0 };
    ScrollTrigger.create({ trigger: el, start: "top 90%", once: true,
      onEnter: () => gsap.to(o, { v: end, duration: 1.8, ease: "power2.out", onUpdate: () => el.textContent = Math.round(o.v) + (el.dataset.suffix || "") }) });
  });

  // timeline line draws with scroll
  const tl = $(".timeline");
  if (tl) {
    gsap.to(".timeline .fill", { height: "100%", ease: "none", scrollTrigger: { trigger: tl, start: "top 70%", end: "bottom 70%", scrub: true } });
    $$(".t-item").forEach(it => gsap.from(it, { x: 60, opacity: 0, duration: .8, ease: "power3.out", scrollTrigger: { trigger: it, start: "top 85%" } }));
  }

  // parallax images
  $$(".photo img").forEach(img => gsap.fromTo(img, { yPercent: -3 }, { yPercent: 3, ease: "none", scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true } }));

  // footer big word
  const big = $("footer .big");
  if (big) gsap.from(big, { yPercent: 60, opacity: 0, ease: "none", scrollTrigger: { trigger: big, start: "top 100%", end: "top 70%", scrub: true } });

  // night section stars + moon
  $$(".stars i").forEach(s => { s.style.left = Math.random() * 100 + "%"; s.style.top = Math.random() * 100 + "%"; s.style.animationDelay = Math.random() * 3 + "s"; });
}

/* ---------- preloader → start ---------- */
function start() {
  const L = $("#loader");
  const go = () => { initAnimations(); L && L.remove(); };
  if (!L || !hasGSAP || reduce || sessionStorage.getItem("skm_seen")) { L && L.remove(); initAnimations(); return; }
  sessionStorage.setItem("skm_seen", "1");
  gsap.timeline()
    .to("#loader .bar i", { width: "100%", duration: 1.1, ease: "power2.inOut" })
    .to("#loader .in", { scale: .8, opacity: 0, duration: .4 })
    .to("#loader", { yPercent: -100, duration: .8, ease: "power4.inOut", onStart: initAnimations })
    .call(() => L.remove());
}
document.readyState === "complete" ? start() : addEventListener("load", start);
// safety: never leave the loader up if something fails
setTimeout(() => { const L = $("#loader"); if (L) L.remove(); initAnimations(); }, 5000);
