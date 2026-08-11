// ===== RAGY 3D — carrito, íconos y checkout =====

// Datos de contacto donde llegan los pedidos.
// El número va sin + ni espacios. En Argentina, los celulares llevan un 9
// despues del 54 para que el link de WhatsApp funcione: 54 + 9 + 11 + numero.
const WHATSAPP_NUMBER = "5491131986598";
const CONTACT_EMAIL = "ragy3d@gmail.com";

const CART_KEY = "ragy3d_cart";

/* ---------- utilidades de carrito ---------- */

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch (e) {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartBadge();
}

function addToCart(id, qty) {
  qty = Math.max(1, parseInt(qty) || 1);
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) return;

  const cart = getCart();
  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id, qty });
  }
  saveCart(cart);
  showToast(`${product.name} agregado al pedido`);
}

function removeFromCart(id) {
  const cart = getCart().filter(item => item.id !== id);
  saveCart(cart);
  renderCart();
}

function setQty(id, qty) {
  qty = parseInt(qty);
  const cart = getCart();
  const item = cart.find(i => i.id === id);
  if (!item) return;
  if (qty <= 0) {
    removeFromCart(id);
    return;
  }
  item.qty = qty;
  saveCart(cart);
  renderCart();
}

function cartDetailed() {
  return getCart().map(item => {
    const product = PRODUCTS.find(p => p.id === item.id);
    return product ? { ...product, qty: item.qty } : null;
  }).filter(Boolean);
}

function cartCount() {
  return getCart().reduce((sum, i) => sum + i.qty, 0);
}

function cartTotal() {
  return cartDetailed().reduce((sum, i) => sum + i.price * i.qty, 0);
}

function formatPrice(n) {
  if (n === 0) return "A cotizar";
  return "$" + n.toLocaleString("es-AR");
}

function updateCartBadge() {
  const count = cartCount();
  document.querySelectorAll(".cart-badge").forEach(el => {
    el.textContent = count;
    el.style.display = count > 0 ? "flex" : "none";
  });
}

/* ---------- toast ---------- */

let toastTimeout;
function showToast(message) {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove("show"), 2600);
}

/* ---------- íconos SVG (formas geométricas tipo wireframe 3D) ---------- */

function icon(name) {
  const icons = {
    phone: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="14" y="8" width="26" height="44" rx="4"/><path d="M14 44 L44 30 L44 12 L14 26"/><circle cx="27" cy="46" r="1.6" fill="currentColor"/></svg>`,
    pot: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M18 22 L46 22 L40 52 L24 52 Z"/><path d="M14 22 L50 22 L46 14 L18 14 Z"/><path d="M24 52 L18 22 M40 52 L46 22 M32 22 L32 52" opacity=".5"/></svg>`,
    figure: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="32" cy="16" r="8"/><path d="M32 24 L32 42 M20 34 L32 30 L44 34 M22 56 L32 42 L42 56"/></svg>`,
    keychain: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="24" cy="16" r="8"/><path d="M24 24 L24 34" /><rect x="14" y="34" width="20" height="22" rx="3"/><path d="M20 44 L28 50 M28 44 L20 50" opacity=".6"/></svg>`,
    organizer: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="10" y="26" width="44" height="28" rx="3"/><path d="M10 26 L18 12 L46 12 L54 26 M24 26 L24 54 M40 26 L40 54"/></svg>`,
    lamp: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M20 14 L44 14 L36 32 L28 32 Z"/><path d="M32 32 L32 50 M20 56 L44 56 L32 50 Z"/><path d="M20 14 L44 14" opacity=".6"/></svg>`,
    gear: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="32" cy="32" r="10"/><circle cx="32" cy="32" r="4" fill="currentColor" stroke="none"/><path d="M32 12 L32 18 M32 46 L32 52 M12 32 L18 32 M46 32 L52 32 M18 18 L22 22 M46 46 L42 42 M46 18 L42 22 M18 46 L22 42"/></svg>`,
    custom: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M32 8 L54 20 L54 44 L32 56 L10 44 L10 20 Z"/><path d="M32 8 L32 32 M32 32 L54 20 M32 32 L10 20 M32 32 L32 56" opacity=".5"/></svg>`,
    image: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="8" y="14" width="48" height="36" rx="4"/><circle cx="22" cy="26" r="4"/><path d="M8 42 L22 31 L33 40 L44 29 L56 39"/></svg>`,
    box: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M32 6 L58 20 L58 44 L32 58 L6 44 L6 20 Z"/><path d="M32 6 L32 30 M6 20 L32 30 L58 20 M32 30 L32 58" opacity=".6"/></svg>`,
    empty: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="8" y="20" width="48" height="34" rx="4"/><path d="M8 28 L56 28 M20 20 L20 12 L44 12 L44 20"/><path d="M24 38 L40 46 M40 38 L24 46" opacity=".5"/></svg>`,
  };
  return icons[name] || icons.box;
}

/* ---------- render: catálogo ---------- */

function renderProducts(filter = "Todos") {
  const grid = document.getElementById("product-grid");
  if (!grid) return;

  const list = filter === "Todos" ? PRODUCTS : PRODUCTS.filter(p => p.category === filter);

  grid.innerHTML = list.map(p => `
    <div class="product-card">
      <div class="product-media">
        <span class="product-tag">${p.material}</span>
        ${icon(p.icon)}
      </div>
      <div class="product-body">
        <h3>${p.name}</h3>
        <p class="product-meta">${p.desc}</p>
        <div class="product-price">${formatPrice(p.price)}</div>
        <div class="product-actions">
          <input type="number" class="qty-input" id="qty-${p.id}" value="1" min="1" />
          <button class="btn btn-primary btn-sm btn-block" onclick="addToCart('${p.id}', document.getElementById('qty-${p.id}').value)">
            Agregar
          </button>
        </div>
      </div>
    </div>
  `).join("");
}

function renderFilters() {
  const bar = document.getElementById("filter-bar");
  if (!bar) return;
  bar.innerHTML = CATEGORIES.map((c, i) => `
    <button class="filter-btn ${i === 0 ? "active" : ""}" data-cat="${c}">${c}</button>
  `).join("");

  bar.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      bar.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderProducts(btn.dataset.cat);
    });
  });
}

/* ---------- render: carrito ---------- */

function renderCart() {
  const container = document.getElementById("cart-items");
  const summary = document.getElementById("cart-summary");
  const emptyState = document.getElementById("cart-empty");
  if (!container) return;

  const items = cartDetailed();

  if (items.length === 0) {
    container.style.display = "none";
    if (summary) summary.style.display = "none";
    if (emptyState) emptyState.style.display = "block";
    return;
  }

  container.style.display = "block";
  if (summary) summary.style.display = "block";
  if (emptyState) emptyState.style.display = "none";

  container.innerHTML = items.map(item => `
    <div class="cart-item">
      <div class="cart-item-thumb">${icon(item.icon)}</div>
      <div>
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">${formatPrice(item.price)} c/u &middot; ${item.material}</div>
      </div>
      <div class="cart-item-qty">
        <button class="qty-btn" onclick="setQty('${item.id}', ${item.qty - 1})">−</button>
        <span>${item.qty}</span>
        <button class="qty-btn" onclick="setQty('${item.id}', ${item.qty + 1})">+</button>
      </div>
      <button class="remove-btn" title="Quitar" onclick="removeFromCart('${item.id}')">✕</button>
    </div>
  `).join("");

  const total = cartTotal();
  const totalEl = document.getElementById("cart-total");
  const countEl = document.getElementById("cart-item-count");
  if (totalEl) totalEl.textContent = formatPrice(total);
  if (countEl) countEl.textContent = cartCount();
}

/* ---------- checkout ---------- */

function buildOrderText() {
  const items = cartDetailed();
  const name = document.getElementById("checkout-name")?.value.trim() || "";
  const phone = document.getElementById("checkout-phone")?.value.trim() || "";
  const address = document.getElementById("checkout-address")?.value.trim() || "";
  const notes = document.getElementById("checkout-notes")?.value.trim() || "";

  let lines = [];
  lines.push("PEDIDO — RAGY 3D");
  lines.push("");
  items.forEach(i => {
    lines.push(`• ${i.qty} x ${i.name} (${i.material}) — ${formatPrice(i.price)} c/u`);
  });
  lines.push("");
  lines.push(`Total estimado: ${formatPrice(cartTotal())}`);
  lines.push("");
  if (name) lines.push(`Nombre: ${name}`);
  if (phone) lines.push(`Teléfono: ${phone}`);
  if (address) lines.push(`Dirección/entrega: ${address}`);
  if (notes) lines.push(`Notas: ${notes}`);

  return lines.join("\n");
}

function validateCheckoutForm() {
  const name = document.getElementById("checkout-name");
  const phone = document.getElementById("checkout-phone");
  if (getCart().length === 0) {
    showToast("Tu pedido está vacío");
    return false;
  }
  if (name && !name.value.trim()) {
    showToast("Ingresá tu nombre para continuar");
    name.focus();
    return false;
  }
  if (phone && !phone.value.trim()) {
    showToast("Ingresá un teléfono o email de contacto");
    phone.focus();
    return false;
  }
  return true;
}

function sendOrderWhatsApp() {
  if (!validateCheckoutForm()) return;
  const text = encodeURIComponent(buildOrderText());
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank");
}

function sendOrderEmail() {
  if (!validateCheckoutForm()) return;
  const subject = encodeURIComponent("Nuevo pedido — Ragy 3D");
  const body = encodeURIComponent(buildOrderText());
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
}

function clearCart() {
  saveCart([]);
  renderCart();
  showToast("Pedido vaciado");
}

/* ---------- init ---------- */

document.addEventListener("DOMContentLoaded", () => {
  updateCartBadge();
  renderFilters();
  renderProducts();
  renderCart();
});
