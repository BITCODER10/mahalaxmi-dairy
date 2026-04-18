// Minimal, reliable vanilla JS

// 1) Current year in footer
(function () {
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();

// 2) Fetch products and render grid
let allProducts = [];

async function loadProducts() {
  try {
    const res = await fetch('data/products.json', { cache: 'no-store' });
    allProducts = await res.json();
    renderProducts(allProducts);
    initScrollAnimations();
    initSearch();
    
    // Hide loader smoothly
    setTimeout(() => {
      const loader = document.getElementById('globalLoader');
      if (loader) loader.classList.add('hide-loader');
    }, 1500);
  } catch (err) {
    console.error('Failed to load products', err);
  }
}

function money(n) {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);
}

function renderProducts(items) {
  const grid = document.getElementById('productGrid');
  if (!grid) return;

  grid.innerHTML = items.map(p => `
    <article class="product-card fade-in-on-scroll">
      <div class="card-image-wrapper">
        <img class="card-image" src="${p.image}" alt="${p.name}" loading="lazy" />
      </div>
      <div class="card-content">
        <div>
          <h3 class="card-title">${p.name}</h3>
          <p class="card-desc">${p.desc || ''}</p>
        </div>
        <div class="card-footer">
          <div class="prices">
            ${p.variants && p.variants.length ? p.variants.map(v => `<span class="price-tag">${v.size} · ${money(v.price)}</span>`).join('') : ''}
          </div>
          <a class="lab-report" href="${p.report}" target="_blank" rel="noopener noreferrer">Lab Report ↗</a>
        </div>
      </div>
    </article>
  `).join('');
}

// 3) IntersectionObserver for fade-in animations
function initScrollAnimations() {
  const els = document.querySelectorAll('.fade-in-on-scroll');
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  els.forEach(el => io.observe(el));
}

// 4) Visitor Counter
async function initVisitorCount() {
  const counterEl = document.getElementById('visitor-counter');
  const countSpan = document.getElementById('visits-count');

  if (!counterEl || !countSpan) return;

  try {
    // Using counterapi.dev as it is more reliable
    const res = await fetch('https://api.counterapi.dev/v1/mahalaxmi_dairy/visits/up');
    const data = await res.json();

    if (data.count) {
      countSpan.textContent = new Intl.NumberFormat('en-IN').format(data.count);
      counterEl.style.display = 'inline-flex';
    }
  } catch (err) {
    console.warn('Could not fetch visitor count', err);
    // Keep it hidden if it fails
  }
}

// 5) Search Functionality
function initSearch() {
  const searchInput = document.getElementById('searchInput');
  if (!searchInput) return;

  searchInput.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = allProducts.filter(p =>
      p.name.toLowerCase().includes(term) ||
      (p.desc && p.desc.toLowerCase().includes(term))
    );
    renderProducts(filtered);
    // Re-init animations for new elements
    initScrollAnimations();
  });
}

// Kick-off
loadProducts();
initVisitorCount();