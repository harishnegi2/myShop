const PRODUCTS = [
  { id:0, name:'Celestine Diamond Ring', brand:'Maison Lumière', price:12400, category:'jewellery', icon:'💍', badge:'limited', color:'#2E1F08', rating:4.9, reviews:28 },
  { id:1, name:'Noir Silk Tote', brand:'Atelier Venn', price:890, category:'bags', icon:'👜', badge:'new', color:'#081020', rating:4.7, reviews:54 },
  { id:2, name:'Oud & Amber Parfum', brand:'Maison Olfact', price:320, category:'fragrance', icon:'🌸', badge:'', color:'#1A0A18', rating:4.8, reviews:41 },
  { id:3, name:'Tourbillon Watch', brand:'Horlogerie V', price:8700, category:'watches', icon:'⌚', badge:'limited', color:'#0A180A', rating:5.0, reviews:12 },
  { id:4, name:'Pearl Cascade Necklace', brand:'Maison Lumière', price:2400, category:'jewellery', icon:'📿', badge:'new', color:'#1A1510', rating:4.6, reviews:33 },
  { id:5, name:'Croc-Embossed Clutch', brand:'Atelier Venn', price:1150, category:'bags', icon:'👝', badge:'sale', origPrice:1650, color:'#0E1C10', rating:4.5, reviews:19 },
  { id:6, name:'White Oud Cologne', brand:'Maison Olfact', price:245, category:'fragrance', icon:'🕯️', badge:'', color:'#18101A', rating:4.7, reviews:67 },
  { id:7, name:'18K Gold Bracelet', brand:'Maison Lumière', price:3600, category:'jewellery', icon:'✨', badge:'new', color:'#201508', rating:4.9, reviews:22 },
  { id:8, name:'Travel Weekender Bag', brand:'Atelier Venn', price:1480, category:'bags', icon:'🧳', badge:'', color:'#101820', rating:4.6, reviews:38 },
  { id:9, name:'Neroli & Cedar EDP', brand:'Maison Olfact', price:280, category:'fragrance', icon:'🌿', badge:'sale', origPrice:380, color:'#0A180E', rating:4.8, reviews:89 },
  { id:10, name:'Automatic Diver', brand:'Horlogerie V', price:4200, category:'watches', icon:'🕰️', badge:'new', color:'#101018', rating:4.7, reviews:15 },
  { id:11, name:'Leather Card Holder', brand:'Atelier Venn', price:185, category:'accessories', icon:'🃏', badge:'', color:'#1A1008', rating:4.4, reviews:72 },
];

let cart = [];
let activeFilter = 'all';

function renderProducts(filter = 'all') {
  activeFilter = filter;
  const grid = document.getElementById('productsGrid');
  const filtered = filter === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.category === filter);
  grid.innerHTML = '';
  filtered.forEach((p, i) => {
    const stars = '★'.repeat(Math.floor(p.rating)) + (p.rating % 1 ? '½' : '');
    const badgeHtml = p.badge ? `<span class="product-badge badge-${p.badge}">${p.badge.toUpperCase()}</span>` : '';
    const priceHtml = p.origPrice
      ? `<span class="product-price">$${p.price.toLocaleString()}</span><span class="product-price-old">$${p.origPrice.toLocaleString()}</span>`
      : `<span class="product-price">$${p.price.toLocaleString()}</span>`;
    grid.innerHTML += `
      <div class="product-card reveal" style="animation-delay:${i*0.05}s">
        <div class="product-img-wrap">
          <div class="product-visual">
            <div class="product-color-accent" style="background:${p.color}"></div>
            <span class="product-icon-bg">${p.icon}</span>
            <span style="font-size:56px;position:relative;z-index:1;">${p.icon}</span>
          </div>
          ${badgeHtml}
          <div class="product-actions">
            <button class="btn-add-cart" onclick="addToCartById(${p.id})">Add to Bag</button>
            <button class="btn-wishlist" title="Wishlist">♡</button>
          </div>
        </div>
        <div class="product-info">
          <p class="product-brand">${p.brand}</p>
          <h3 class="product-name display-font">${p.name}</h3>
          <div class="product-price-row">${priceHtml}</div>
          <div class="product-rating">
            <span class="stars">${stars}</span>
            <span class="rating-count">(${p.reviews})</span>
          </div>
        </div>
      </div>`;
  });
  observeReveal();
}

function filterProducts(cat) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  const map = { all:'All Pieces', jewellery:'Jewellery', bags:'Bags', fragrance:'Fragrance', watches:'Watches', accessories:'Accessories' };
  document.querySelectorAll('.filter-btn').forEach(b => { if(b.textContent.trim() === (map[cat]||'All Pieces')) b.classList.add('active'); });
  renderProducts(cat);
  document.getElementById('products').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function addToCartById(id) {
  const product = PRODUCTS.find(p => p.id === id);
  const existing = cart.find(i => i.id === id);
  if (existing) existing.qty++;
  else cart.push({ ...product, qty: 1 });
  updateCartUI();
  showToast(`${product.name} added to bag`);
}

function updateCartUI() {
  const count = cart.reduce((s, i) => s + i.qty, 0);
  document.getElementById('cartCount').textContent = count;
  const itemsEl = document.getElementById('cart-items');
  const footer = document.getElementById('cartFooter');
  if (cart.length === 0) {
    itemsEl.innerHTML = `<div class="cart-empty"><div class="cart-empty-icon">🛍️</div><p style="color:var(--muted);font-size:14px;">Your bag is empty</p></div>`;
    footer.style.display = 'none';
    return;
  }
  footer.style.display = 'block';
  itemsEl.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-thumb">${item.icon}</div>
      <div class="cart-item-info">
        <p class="cart-item-name display-font">${item.name}</p>
        <p class="cart-item-meta">${item.brand}</p>
        <div class="cart-item-qty">
          <button class="qty-btn" onclick="changeQty(${item.id},-1)">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id},1)">+</button>
        </div>
      </div>
      <span class="cart-item-price">$${(item.price * item.qty).toLocaleString()}</span>
    </div>`).join('');
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  document.getElementById('cartTotal').textContent = '$' + total.toLocaleString();
}

function changeQty(id, delta) {
  const idx = cart.findIndex(i => i.id === id);
  if (idx < 0) return;
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) cart.splice(idx, 1);
  updateCartUI();
}

function openCart() {
  document.getElementById('cart-overlay').classList.add('open');
  document.getElementById('cart-sidebar').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeCart() {
  document.getElementById('cart-overlay').classList.remove('open');
  document.getElementById('cart-sidebar').classList.remove('open');
  document.body.style.overflow = '';
}

function showToast(msg) {
  const t = document.getElementById('toast');
  document.getElementById('toastText').textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3000);
}

function toggleMobile() {
  const menu = document.getElementById('mobileMenu');
  menu.classList.toggle('open');
  document.body.style.overflow = menu.classList.contains('open') ? 'hidden' : '';
}
function closeMobile() {
  document.getElementById('mobileMenu').classList.remove('open');
  document.body.style.overflow = '';
}

function handleNewsletter(e) {
  e.preventDefault();
  showToast('Welcome to the Inner Circle ✦');
  e.target.reset();
}

// Scroll effects
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  nav.classList.toggle('scrolled', window.scrollY > 60);
});

// Reveal on scroll
function observeReveal() {
  const els = document.querySelectorAll('.reveal:not(.visible)');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('visible'), i * 80);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.08 });
  els.forEach(el => obs.observe(el));
}

// Init
renderProducts('all');
observeReveal();
updateCartUI();