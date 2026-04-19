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

  function triggerCounterUI(visits) {
    const BASE_COUNT = 2573;
    const totalVisits = BASE_COUNT + visits;
    const prevVisits = totalVisits - 1; 
    
    // Show old count immediately
    countSpan.textContent = new Intl.NumberFormat('en-IN').format(prevVisits);
    counterEl.style.display = 'inline-flex';
    
    // Animate only when the counter scrolls into view
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        observer.disconnect();
        
        // Trigger SVG milk drop animation
        setTimeout(() => {
          counterEl.classList.add('animate');
        }, 300);

        // When milk drop hits (0.8s later), tick up the counter
        setTimeout(() => {
          countSpan.textContent = new Intl.NumberFormat('en-IN').format(totalVisits);
          countSpan.classList.add('updated');
          
          // Remove pulse after it finishes
          setTimeout(() => countSpan.classList.remove('updated'), 500);
        }, 1100);
      }
    }, { threshold: 0.5 });

    observer.observe(counterEl);
  }

  try {
    // Attempt fetch with short timeout to not leave UI hanging if API is down
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 2000);
    
    // Unique namespace to reset counter for this feature
    const res = await fetch('https://api.counterapi.dev/v1/mahalaxmi_dairy_milk_counter/visits/up', { signal: controller.signal });
    clearTimeout(timeoutId);
    
    const data = await res.json();
    if (data.count) {
      triggerCounterUI(data.count);
      return; // Success
    }
  } catch (err) {
    console.warn('Network counter failed, falling back to local.', err);
  }

  // Fallback to local storage if API fails or blocks
  let localCount = parseInt(localStorage.getItem('mx_visits_fallback') || '0', 10);
  localCount += 1;
  localStorage.setItem('mx_visits_fallback', localCount);
  triggerCounterUI(localCount);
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