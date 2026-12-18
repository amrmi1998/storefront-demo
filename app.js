// Storefront demo: product grid + filter + cart state (vanilla JS, RTL)
const PRODUCTS = [
  { id: 1, name: "عطر العود الملكي", cat: "عطور", price: 1450, icon: "🪔" },
  { id: 2, name: "مسك الطهارة", cat: "عطور", price: 620, icon: "🌿" },
  { id: 3, name: "سماعات لاسلكية", cat: "إلكترونيات", price: 1899, icon: "🎧" },
  { id: 4, name: "ساعة ذكية", cat: "إلكترونيات", price: 3299, icon: "⌚" },
  { id: 5, name: "تمر سكري فاخر 1كجم", cat: "أغذية", price: 340, icon: "🌴" },
  { id: 6, name: "عسل سدر طبيعي", cat: "أغذية", price: 780, icon: "🍯" },
  { id: 7, name: "حقيبة جلد طبيعي", cat: "أزياء", price: 2150, icon: "👜" },
  { id: 8, name: "نظارة شمسية", cat: "أزياء", price: 940, icon: "🕶️" },
];

const money = new Intl.NumberFormat("ar-EG", { style: "currency", currency: "EGP", maximumFractionDigits: 0 });
const cart = new Map(); // id -> qty
let activeCat = "الكل";

const $ = (s) => document.querySelector(s);

function renderFilters() {
  const cats = ["الكل", ...new Set(PRODUCTS.map((p) => p.cat))];
  $("#filters").innerHTML = cats
    .map((c) => `<button class="${c === activeCat ? "active" : ""}" data-cat="${c}">${c}</button>`)
    .join("");
  document.querySelectorAll("#filters button").forEach((b) =>
    b.addEventListener("click", () => { activeCat = b.dataset.cat; renderFilters(); renderGrid(); })
  );
}

function renderGrid() {
  const items = PRODUCTS.filter((p) => activeCat === "الكل" || p.cat === activeCat);
  $("#grid").innerHTML = items.map((p) => `
    <article class="card">
      <div class="thumb">${p.icon}</div>
      <div class="body">
        <div class="cat">${p.cat}</div>
        <h3>${p.name}</h3>
        <div class="row"><span class="price">${money.format(p.price)}</span>
        <button class="add" data-add="${p.id}">أضف للسلة</button></div>
      </div>
    </article>`).join("");
  document.querySelectorAll("[data-add]").forEach((b) =>
    b.addEventListener("click", () => { addToCart(+b.dataset.add); openDrawer(true); })
  );
}

function addToCart(id) { cart.set(id, (cart.get(id) || 0) + 1); renderCart(); }
function setQty(id, qty) { qty <= 0 ? cart.delete(id) : cart.set(id, qty); renderCart(); }

function renderCart() {
  const entries = [...cart.entries()];
  const count = entries.reduce((s, [, q]) => s + q, 0);
  const total = entries.reduce((s, [id, q]) => s + PRODUCTS.find((p) => p.id === id).price * q, 0);
  $("#cartCount").textContent = count;
  $("#cartTotal").textContent = money.format(total);
  $("#cartItems").innerHTML = entries.length
    ? entries.map(([id, q]) => {
        const p = PRODUCTS.find((x) => x.id === id);
        return `<li><span>${p.icon} ${p.name}<br><small>${money.format(p.price * q)}</small></span>
          <span class="qty"><button data-dec="${id}">−</button> ${q} <button data-inc="${id}">+</button></span></li>`;
      }).join("")
    : "<li>السلة فارغة</li>";
  document.querySelectorAll("[data-inc]").forEach((b) => b.onclick = () => setQty(+b.dataset.inc, cart.get(+b.dataset.inc) + 1));
  document.querySelectorAll("[data-dec]").forEach((b) => b.onclick = () => setQty(+b.dataset.dec, cart.get(+b.dataset.dec) - 1));
}

function openDrawer(open) {
  $("#drawer").classList.toggle("open", open);
  $("#drawer").setAttribute("aria-hidden", String(!open));
  $("#scrim").classList.toggle("show", open);
}

$("#cartBtn").onclick = () => openDrawer(true);
$("#closeDrawer").onclick = () => openDrawer(false);
$("#scrim").onclick = () => openDrawer(false);
$("#checkoutBtn").onclick = () => alert("ده متجر تجريبي — مفيش دفع حقيقي هنا 🙂");

renderFilters(); renderGrid(); renderCart();
