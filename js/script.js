/* ===== SKM Meal Station – shared script ===== */

// >>> EDIT THESE when the owner confirms the real details <<<
const CONFIG = {
  whatsapp: "910000000000",   // country code + number, digits only (placeholder)
  openHour: 9,                // 9:00 AM
  closeHour: 23               // 11:00 PM (extended during exams)
};

// ---------- mobile nav ----------
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
if (menuBtn && nav) {
  menuBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
  });
}

// ---------- open / closed status ----------
const statusEl = document.getElementById("status");
if (statusEl) {
  const h = new Date().getHours();
  const isOpen = h >= CONFIG.openHour && h < CONFIG.closeHour;
  statusEl.classList.add(isOpen ? "open" : "closed");
  statusEl.querySelector("span").textContent = isOpen
    ? "Open now · until 11 PM"
    : "Closed now · opens at 9 AM";
}

// ---------- menu data ----------
const MENU = [
  { n: "Maggi", c: "Hot & Fresh", e: "🍜", t: "Hot" },
  { n: "Rolls", c: "Hot & Fresh", e: "🌯", t: "Hot" },
  { n: "Sandwiches", c: "Hot & Fresh", e: "🥪", t: "Hot" },
  { n: "Bread Omelette", c: "Hot & Fresh", e: "🍳", t: "Hot" },
  { n: "Peri Peri Noodles", c: "Hot & Fresh", e: "🍝", t: "Hot" },
  { n: "Peri Peri Fries", c: "Hot & Fresh", e: "🍟", t: "Hot" },
  { n: "Puffs", c: "Bakery", e: "🥐" },
  { n: "Donuts", c: "Bakery", e: "🍩" },
  { n: "Cream Buns", c: "Bakery", e: "🥯" },
  { n: "Chips", c: "Packaged Snacks", e: "🥔" },
  { n: "Biscuits", c: "Packaged Snacks", e: "🍪" },
  { n: "Jams", c: "Packaged Snacks", e: "🍓" },
  { n: "Gems Chocolate", c: "Packaged Snacks", e: "🍫" },
  { n: "Ice Creams", c: "Cold Treats", e: "🍨" },
  { n: "Softies", c: "Cold Treats", e: "🍦" },
  { n: "Cold Drinks", c: "Cold Treats", e: "🥤" },
  { n: "Cup Noodles", c: "Instant", e: "🍲" }
];

const grid = document.getElementById("items");
if (grid) {
  const cats = ["All", ...new Set(MENU.map(m => m.c))];
  const filters = document.getElementById("filters");
  const search = document.getElementById("search");
  const empty = document.getElementById("empty");
  let active = "All";

  cats.forEach(c => {
    const b = document.createElement("button");
    b.className = "chip" + (c === "All" ? " on" : "");
    b.textContent = c;
    b.type = "button";
    b.addEventListener("click", () => {
      active = c;
      filters.querySelectorAll(".chip").forEach(x => x.classList.toggle("on", x === b));
      render();
    });
    filters.appendChild(b);
  });

  function render() {
    const q = search.value.trim().toLowerCase();
    const list = MENU.filter(m =>
      (active === "All" || m.c === active) && m.n.toLowerCase().includes(q));
    grid.innerHTML = list.map(m => `
      <article class="item">
        <div class="e" aria-hidden="true">${m.e}</div>
        <h3>${m.n}</h3>
        <small>${m.c}</small>
        ${m.t ? `<div><span class="tag">Freshly made</span></div>` : ""}
      </article>`).join("");
    empty.style.display = list.length ? "none" : "block";
  }
  search.addEventListener("input", render);
  render();
}

// ---------- contact / pre-order form ----------
const form = document.getElementById("orderForm");
if (form) {
  const show = (id, bad) => {
    document.getElementById(id).style.display = bad ? "block" : "none";
  };
  form.addEventListener("submit", ev => {
    ev.preventDefault();
    const name = form.name.value.trim();
    const room = form.room.value.trim();
    const msg = form.message.value.trim();
    let bad = false;
    show("eName", !name); bad = bad || !name;
    show("eRoom", !room); bad = bad || !room;
    show("eMsg", msg.length < 3); bad = bad || msg.length < 3;
    if (bad) return;

    const text = `Hi SKM Meal Station! I'm ${name} (Room ${room}). `
      + `Type: ${form.kind.value}. ${msg}`;
    document.getElementById("ok").style.display = "block";
    window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    form.reset();
  });
}

// ---------- footer year ----------
const y = document.getElementById("year");
if (y) y.textContent = new Date().getFullYear();
