// Minimal, reliable vanilla JS — no frameworks.

// 1) Preloader handling
window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  preloader?.classList.add('hidden');
});

// 2) Current year in footer
(function(){
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();

// 3) Fetch products and render grid
async function loadProducts(){
  try{
    const res = await fetch('data/products.json', {cache: 'no-store'});
    const products = await res.json();
    renderProducts(products);
    revealOnScroll();
    lazyLoadImages();
  }catch(err){
    console.error('Failed to load products', err);
  }
}

function money(n){
  return new Intl.NumberFormat('en-IN', {style:'currency', currency:'INR', maximumFractionDigits:0}).format(n);
}

function renderProducts(items){
  const grid = document.getElementById('productGrid');
  grid.innerHTML = items.map(p => `
    <article class="card reveal" data-name="${p.name}">
      <img class="thumb" data-src="${p.image}" alt="${p.name}" loading="lazy" width="640" height="480"/>
      <div class="content">
        <h3>${p.name}</h3>
        <p class="desc">${p.desc || ''}</p>
        <div class="prices">
          <span class="price-chip">1 kg · ${money(p.price_kg)}</span>
          <span class="price-chip">½ kg · ${money(p.price_half)}</span>
        </div>
        <div class="actions">
          <a class="lab-link" href="${p.report}" target="_blank" rel="noopener noreferrer">Lab Test Report ↗</a>
          <span aria-hidden="true">🧪</span>
        </div>
      </div>
    </article>
  `).join('');
}

// 4) IntersectionObserver for reveal‑on‑scroll
function revealOnScroll(){
  const els = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach(e => {
      if(e.isIntersecting){
        e.target.classList.add('visible');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  els.forEach(el => io.observe(el));
}

// 5) Lazy‑load images with data‑src → src swap for stronger control
function lazyLoadImages(){
  const imgs = document.querySelectorAll('img[data-src]');
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach(e => {
      if(e.isIntersecting){
        const img = e.target;
        img.src = img.getAttribute('data-src');
        img.removeAttribute('data-src');
        obs.unobserve(img);
      }
    });
  }, { rootMargin: '200px 0px', threshold: 0.01 });
  imgs.forEach(img => io.observe(img));
}

// Kick‑off
loadProducts();