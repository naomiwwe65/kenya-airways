/* ============================================================
   Kenya Airways Duty-Free — shared client logic
   - cart (localStorage)
   - currency toggle (KES / USD) with live rate ~ KES 130 = $1
   - theme tweak (light/dark) via Tweaks toggle
   - shared header/footer rendering
   ============================================================ */

const KQ_KEYS = {
  cart: "kq.cart",
  fav:  "kq.fav",
  cur:  "kq.currency",
  theme:"kq.theme",
  user: "kq.user",
  orders:"kq.orders"
};
const KQ_RATE = 129.5; // KES per USD
const SVG_NS = "http://www.w3.org/2000/svg";

// ---- storage helpers ----
function kqGet(k, def) {
  try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : def; }
  catch { return def; }
}
function kqSet(k, v) { localStorage.setItem(k, JSON.stringify(v)); }

// ---- cart ----
function getCart() { return kqGet(KQ_KEYS.cart, []); }
function setCart(c) { kqSet(KQ_KEYS.cart, c); updateCartCount(); }
function addToCart(id, qty = 1) {
  const cart = getCart();
  const found = cart.find(i => i.id === id);
  if (found) found.qty += qty; else cart.push({ id, qty });
  setCart(cart);
  toast("Added to bag");
}
function removeFromCart(id) { setCart(getCart().filter(i => i.id !== id)); }
function setQty(id, qty) {
  const cart = getCart();
  const item = cart.find(i => i.id === id);
  if (!item) return;
  if (qty <= 0) return removeFromCart(id);
  item.qty = qty;
  setCart(cart);
}
function cartCount() { return getCart().reduce((s, i) => s + i.qty, 0); }
function cartSubtotalUSD() {
  const products = window.KQ_PRODUCTS || [];
  return getCart().reduce((s, i) => {
    const p = products.find(p => p.id === i.id);
    return p ? s + p.price * i.qty : s;
  }, 0);
}

// ---- favorites ----
function getFavs() { return kqGet(KQ_KEYS.fav, []); }
function toggleFav(id) {
  const f = getFavs();
  const i = f.indexOf(id);
  if (i >= 0) f.splice(i, 1); else f.push(id);
  kqSet(KQ_KEYS.fav, f);
  return f.includes(id);
}
function isFav(id) { return getFavs().includes(id); }

// ---- currency ----
function getCurrency() { return kqGet(KQ_KEYS.cur, "USD"); }
function setCurrency(c) { kqSet(KQ_KEYS.cur, c); applyCurrency(); }
function fmtMoney(usd, currency) {
  currency = currency || getCurrency();
  if (currency === "KES") {
    const kes = Math.round(usd * KQ_RATE / 10) * 10;
    return "KES " + kes.toLocaleString();
  }
  return "$" + usd.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 });
}
function applyCurrency() {
  const cur = getCurrency();
  document.querySelectorAll("[data-price]").forEach(el => {
    const usd = parseFloat(el.dataset.price);
    el.textContent = fmtMoney(usd, cur);
  });
  document.querySelectorAll(".js-currency-pill").forEach(b => {
    b.classList.toggle("active", b.dataset.cur === cur);
  });
}

// ---- theme ----
function getTheme() { return kqGet(KQ_KEYS.theme, "light"); }
function setTheme(t) {
  kqSet(KQ_KEYS.theme, t);
  document.documentElement.setAttribute("data-theme", t);
  document.querySelectorAll(".js-theme-switch").forEach(s => s.classList.toggle("on", t === "dark"));
}
(function applyThemeEarly(){
  // Run before DOMContentLoaded to avoid flash
  const t = kqGet(KQ_KEYS.theme, "light");
  if (document.documentElement) document.documentElement.setAttribute("data-theme", t);
})();

// ---- user / auth ----
function getUser() { return kqGet(KQ_KEYS.user, null); }
function setUser(u) { kqSet(KQ_KEYS.user, u); }
function logout() { localStorage.removeItem(KQ_KEYS.user); location.href = "index.html"; }

// ---- orders ----
function getOrders() {
  const stored = kqGet(KQ_KEYS.orders, null);
  if (stored) return stored;
  // seed two example orders so account page isn't empty
  const seed = [
    { id: "KQ-DF-7281", date: "2026-04-12", status: "Delivered",
      items: [{ id: "p-creed-aventus", qty: 1 }, { id: "e-airpods-pro", qty: 1 }],
      total: 604, flight: "KQ102 LHR-NBO" },
    { id: "KQ-DF-7104", date: "2026-02-28", status: "Delivered",
      items: [{ id: "p-chanel-no5", qty: 1 }],
      total: 168, flight: "KQ764 NBO-CDG" }
  ];
  kqSet(KQ_KEYS.orders, seed);
  return seed;
}

// ---- icons ----
const ICON = {
  search: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  user:   '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/></svg>',
  bag:    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 8h14l-1.2 11.4A2 2 0 0 1 15.8 21H8.2a2 2 0 0 1-2-1.6L5 8z"/><path d="M9 8V6a3 3 0 1 1 6 0v2"/></svg>',
  heart:  '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 21s-7-4.5-9.5-9.5C.8 8.5 2.7 5 6 5c2 0 3.5 1.2 4 2.5C10.5 6.2 12 5 14 5c3.3 0 5.2 3.5 3.5 6.5C19 16.5 12 21 12 21z"/></svg>',
  heartFill: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-7-4.5-9.5-9.5C.8 8.5 2.7 5 6 5c2 0 3.5 1.2 4 2.5C10.5 6.2 12 5 14 5c3.3 0 5.2 3.5 3.5 6.5C19 16.5 12 21 12 21z"/></svg>',
  close:  '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 6l12 12M6 18 18 6"/></svg>',
  arrow:  '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 12h14M13 5l7 7-7 7"/></svg>',
  plane:  '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1L15 22v-1.5L13 19v-5.5L21 16z"/></svg>',
  star:   '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="m12 2 2.9 6.6 7.1.6-5.4 4.7 1.7 7-6.3-3.8L5.7 21l1.7-7L2 9.2l7.1-.6L12 2z"/></svg>',
  cog:    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="3"/><path d="M19 12c0 .5 0 .9-.1 1.3l2 1.6-2 3.5-2.4-.8c-.6.5-1.4.9-2.1 1.2L14 21h-4l-.4-2.2c-.7-.3-1.5-.7-2.1-1.2l-2.4.8-2-3.5 2-1.6c-.1-.4-.1-.8-.1-1.3s0-.9.1-1.3l-2-1.6 2-3.5 2.4.8c.6-.5 1.4-.9 2.1-1.2L10 3h4l.4 2.2c.7.3 1.5.7 2.1 1.2l2.4-.8 2 3.5-2 1.6c.1.4.1.8.1 1.3z"/></svg>'
};

// ---- header / footer ----
function renderHeader(active) {
  const cur = getCurrency();
  const fav = getFavs().length;
  const cnt = cartCount();
  const user = getUser();

  return `
  <div class="kq-topbar">
    <div class="container">
      <div style="display:flex; gap:var(--s-3); align-items:center;">
        ${ICON.plane}
        <span style="text-transform:uppercase; letter-spacing:0.18em;">Kenya Airways · Duty-Free</span>
      </div>
      <div class="marquee">Shop in-flight or pre-order for airport pickup · <b>0% VAT, 0% duty</b> on all orders</div>
      <div class="ctrls">
        <button class="js-currency-pill pill ${cur === "USD" ? "active" : ""}" data-cur="USD">USD</button>
        <button class="js-currency-pill pill ${cur === "KES" ? "active" : ""}" data-cur="KES">KES</button>
        <span class="sep"></span>
        <a href="account.html" style="text-transform:uppercase; letter-spacing:0.1em; font-size:11px; color:#fff;">${user ? user.name.split(" ")[0] : "Sign in"}</a>
      </div>
    </div>
  </div>

  <header class="kq-header">
    <div class="kq-header-inner">
      <div class="flex items-center gap-5">
        <a href="index.html" class="kq-logo" aria-label="Kenya Airways Duty-Free home">
          <img src="assets/kq-logo.png" alt="Kenya Airways — The Pride of Africa" class="kq-logo-img"/>
          <span class="lock kq-logo-sub">
            <span class="b">Duty-Free Store</span>
          </span>
        </a>
      </div>

      <nav class="kq-nav" aria-label="Primary">
        <a href="index.html"     ${active === "home"        ? 'class="active"' : ""}>Home</a>
        <a href="perfumes.html"  ${active === "perfumes"    ? 'class="active"' : ""}>Perfumes</a>
        <a href="electronics.html" ${active === "electronics" ? 'class="active"' : ""}>Electronics</a>
        <a href="about.html"     ${active === "about"       ? 'class="active"' : ""}>Duty-Free</a>
      </nav>

      <div class="kq-actions">
        <div class="kq-search-inline" role="search" style="display:none;" id="kq-search-inline">
          ${ICON.search}
          <input id="kq-search-input" type="search" placeholder="Search…" aria-label="Search products"/>
        </div>
        <button class="kq-icon-btn" id="kq-search-btn" aria-label="Search">${ICON.search}</button>
        <a href="account.html" class="kq-icon-btn" aria-label="Account">${ICON.user}</a>
        <a href="account.html#wishlist" class="kq-icon-btn" aria-label="Wishlist">
          ${ICON.heart}${fav ? `<span class="count">${fav}</span>` : ""}
        </a>
        <a href="cart.html" class="kq-icon-btn" aria-label="Bag" id="kq-bag-btn">
          ${ICON.bag}${cnt ? `<span class="count" id="kq-bag-count">${cnt}</span>` : `<span class="count" id="kq-bag-count" style="display:none;"></span>`}
        </a>
      </div>
    </div>
  </header>`;
}

function renderFooter() {
  return `
  <footer class="kq-footer">
    <div class="container">
      <div class="kq-footer-grid">
        <div class="brandcol">
          <div class="kq-logo" style="color:#fff;">
            <img src="assets/kq-logo.png" alt="Kenya Airways" style="height:48px; width:auto; display:block;"/>
          </div>
          <div style="font-size:11px; letter-spacing:0.22em; text-transform:uppercase; color:#8a8784; margin-top:8px;">Duty-Free Store</div>
          <p class="mt-4">The official duty-free shop of Kenya Airways. Pre-order online, collect on board or at JKIA — always tax-free for travelers.</p>
          <form class="signup" onsubmit="event.preventDefault(); this.querySelector('input').value=''; toast('Subscribed — see you in your inbox');">
            <input type="email" placeholder="Email for journal & offers" required />
            <button type="submit">Join</button>
          </form>
        </div>

        <div>
          <h4>Shop</h4>
          <ul>
            <li><a href="perfumes.html">Perfumes</a></li>
            <li><a href="electronics.html">Electronics</a></li>
            <li><a href="perfumes.html?filter=new">New arrivals</a></li>
            <li><a href="perfumes.html?filter=sale">On sale</a></li>
            <li><a href="search.html">Search catalogue</a></li>
          </ul>
        </div>

        <div>
          <h4>Service</h4>
          <ul>
            <li><a href="about.html">About duty-free</a></li>
            <li><a href="about.html#allowances">Travel allowances</a></li>
            <li><a href="about.html#pickup">Airport pickup</a></li>
            <li><a href="about.html#returns">Returns &amp; refunds</a></li>
            <li><a href="about.html#contact">Contact</a></li>
          </ul>
        </div>

        <div>
          <h4>Account</h4>
          <ul>
            <li><a href="login.html">Sign in</a></li>
            <li><a href="login.html#signup">Create account</a></li>
            <li><a href="account.html">Order history</a></li>
            <li><a href="account.html#wishlist">Wishlist</a></li>
            <li><a href="account.html#flying-blue">Flying Blue miles</a></li>
          </ul>
        </div>

        <div>
          <h4>Fly with KQ</h4>
          <ul>
            <li><a href="https://www.kenya-airways.com/en-ke/" target="_blank" rel="noopener">Book a flight</a></li>
            <li><a href="https://www.kenya-airways.com/en-ke/" target="_blank" rel="noopener">Manage booking</a></li>
            <li><a href="https://www.kenya-airways.com/en-ke/" target="_blank" rel="noopener">Check-in</a></li>
            <li><a href="https://www.kenya-airways.com/en-ke/" target="_blank" rel="noopener">Flight status</a></li>
          </ul>
        </div>
      </div>

      <div class="kq-footer-bottom">
        <span>© 2026 Kenya Airways PLC · The Pride of Africa</span>
        <span style="display:flex; gap: 24px;">
          <a href="#">Privacy</a><a href="#">Terms</a><a href="#">Cookies</a>
          <a href="#" id="kq-tweaks-toggle">Display preferences</a>
        </span>
      </div>
    </div>
  </footer>

  <div class="kq-tweaks" id="kq-tweaks">
    <h5>Display
      <button id="kq-tweaks-close" aria-label="Close">×</button>
    </h5>
    <div class="row">
      <label for="kq-theme-switch">Dark mode</label>
      <button class="kq-switch js-theme-switch ${getTheme() === "dark" ? "on" : ""}" id="kq-theme-switch" aria-label="Toggle dark mode"></button>
    </div>
    <div class="row" style="border-top:1px solid var(--border); padding-top:var(--s-3); margin-top:var(--s-2);">
      <label>Currency</label>
      <div style="display:flex; gap:4px;">
        <button class="js-currency-pill btn btn-sm ${getCurrency() === "USD" ? "btn-primary" : "btn-outline"}" data-cur="USD">USD</button>
        <button class="js-currency-pill btn btn-sm ${getCurrency() === "KES" ? "btn-primary" : "btn-outline"}" data-cur="KES">KES</button>
      </div>
    </div>
  </div>`;
}

function updateCartCount() {
  const el = document.getElementById("kq-bag-count");
  if (!el) return;
  const c = cartCount();
  if (c > 0) { el.textContent = c; el.style.display = "grid"; }
  else { el.style.display = "none"; }
}

// ---- toast ----
function toast(msg) {
  let t = document.getElementById("kq-toast");
  if (!t) {
    t = document.createElement("div");
    t.id = "kq-toast";
    t.style.cssText = "position:fixed; bottom:24px; left:50%; transform:translateX(-50%) translateY(20px); background:var(--ink); color:#fff; padding:12px 24px; font-size:13px; letter-spacing:0.12em; text-transform:uppercase; z-index:1000; opacity:0; transition:all 240ms ease; pointer-events:none;";
    document.body.appendChild(t);
  }
  t.textContent = msg;
  requestAnimationFrame(() => {
    t.style.opacity = "1";
    t.style.transform = "translateX(-50%) translateY(0)";
  });
  clearTimeout(t._h);
  t._h = setTimeout(() => {
    t.style.opacity = "0";
    t.style.transform = "translateX(-50%) translateY(20px)";
  }, 1800);
}

// ---- product card render ----
function productCardHtml(p) {
  const usd = p.price;
  const wasUsd = p.was;
  return `
  <a class="product-card" href="product.html?id=${p.id}">
    <div class="imgwrap">
      <img src="${p.img}" alt="${p.brand} ${p.name}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=900'"/>
      ${p.tag ? `<span class="badge ${p.tag === 'New' || p.tag === 'Limited' ? 'red' : ''}">${p.tag}</span>` : ""}
      ${wasUsd ? `<span class="badge red" style="${p.tag ? 'top:38px;' : ''}">−${Math.round((1 - usd/wasUsd) * 100)}%</span>` : ""}
      <button class="fav ${isFav(p.id) ? 'active' : ''}" aria-label="Save" onclick="event.preventDefault(); event.stopPropagation(); const a=toggleFav('${p.id}'); this.classList.toggle('active', a); this.innerHTML = a ? \`${ICON.heartFill.replace(/`/g,'\\`')}\` : \`${ICON.heart.replace(/`/g,'\\`')}\`;">
        ${isFav(p.id) ? ICON.heartFill : ICON.heart}
      </button>
      <div class="quick">+ Add to bag</div>
    </div>
    <div class="meta">
      <span class="brand">${p.brand}</span>
      <span class="name">${p.name}</span>
      <span class="text-faint" style="font-size:var(--fs-xs);">${p.size}</span>
      <div class="price-row">
        <span class="price" data-price="${usd}">${fmtMoney(usd)}</span>
        ${wasUsd ? `<span class="price-was" data-price="${wasUsd}">${fmtMoney(wasUsd)}</span>` : ""}
      </div>
      <span class="tax-line">tax-free for travelers</span>
    </div>
  </a>`;
}

// ---- mount ----
function kqMount(active) {
  // Apply theme immediately to <html>
  setTheme(getTheme());

  // Header / footer mount points
  const headerMount = document.getElementById("kq-header");
  const footerMount = document.getElementById("kq-footer");
  if (headerMount) headerMount.innerHTML = renderHeader(active);
  if (footerMount) footerMount.innerHTML = renderFooter();

  // Currency toggles
  document.querySelectorAll(".js-currency-pill").forEach(b => {
    b.addEventListener("click", () => setCurrency(b.dataset.cur));
  });
  applyCurrency();

  // Theme switch
  document.querySelectorAll(".js-theme-switch").forEach(s => {
    s.addEventListener("click", () => setTheme(getTheme() === "dark" ? "light" : "dark"));
  });

  // Tweaks toggle
  const tweaksToggle = document.getElementById("kq-tweaks-toggle");
  const tweaksPanel = document.getElementById("kq-tweaks");
  const tweaksClose = document.getElementById("kq-tweaks-close");
  if (tweaksToggle && tweaksPanel) {
    tweaksToggle.addEventListener("click", e => { e.preventDefault(); tweaksPanel.classList.toggle("show"); });
  }
  if (tweaksClose && tweaksPanel) {
    tweaksClose.addEventListener("click", () => tweaksPanel.classList.remove("show"));
  }

  // Search
  const searchBtn = document.getElementById("kq-search-btn");
  const searchInline = document.getElementById("kq-search-inline");
  const searchInput = document.getElementById("kq-search-input");
  if (searchBtn) {
    searchBtn.addEventListener("click", () => {
      if (window.location.pathname.includes("search.html")) {
        document.getElementById("search-input")?.focus();
      } else {
        location.href = "search.html";
      }
    });
  }

  updateCartCount();

  // Edit-mode availability for the host's Tweaks toggle
  window.addEventListener("message", (e) => {
    if (!e.data) return;
    if (e.data.type === "__activate_edit_mode") {
      tweaksPanel?.classList.add("show");
    } else if (e.data.type === "__deactivate_edit_mode") {
      tweaksPanel?.classList.remove("show");
    }
  });
  try { window.parent.postMessage({ type: "__edit_mode_available" }, "*"); } catch {}
}
