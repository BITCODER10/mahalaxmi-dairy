# Mahalakshmi Dairy

A zero-dependency, dark-themed static website for **Mahalakshmi Dairy** (Pune, Maharashtra), built with vanilla HTML, CSS, and JavaScript. It features a responsive full-screen preloader, a Bento-style product catalog powered by JSON, live client-side search, scroll-triggered reveal animations, and an animated SVG visitor counter with `localStorage` fallback.

---

## Application Flow

```mermaid
flowchart TD
    A["Page Load: index.html"] --> B["Load styles/main.css & scripts/app.js"]
    B --> C["Show Responsive Preloader (#globalLoader)"]
    B --> D["Set Footer Year (#year)"]
    B --> E["loadProducts()"]
    B --> F["initVisitorCount()"]

    subgraph Catalog["Product Catalog & Search Flow"]
        E --> G["Fetch data/products.json (no-store)"]
        G --> H["renderProducts(allProducts) into #productGrid"]
        H --> I["initScrollAnimations() via IntersectionObserver"]
        H --> J["initSearch() on #searchInput"]
        H --> K["Hide #globalLoader after 1500ms"]
        J -->|"User types query"| L["Filter allProducts by name & desc"]
        L --> M["Re-render #productGrid & re-init IntersectionObserver"]
    end

    subgraph Counter["Visitor Counter Flow"]
        F --> N["Fetch api.counterapi.dev (2000ms timeout)"]
        N -->|"Success (data.count)"| P["triggerCounterUI(visits)"]
        N -->|"Error / Timeout"| O["Fallback: increment localStorage (mx_visits_fallback)"]
        O --> P
        P --> Q["Compute BASE_COUNT (2573) + visits & show #visitor-counter"]
        Q --> R["IntersectionObserver watches #visitor-counter (threshold 0.5)"]
        R -->|"Scrolled into view"| S["Play SVG milk-drop & fill animation + tick up #visits-count"]
    end
```

---

## Screenshots

### 1. Hero Section & Sticky Navigation
Translucent sticky navigation bar (`Mahalakshmi Dairy`, `Products`, `Our Story`, `Contact`) and full-viewport hero with `"Pure. Simple. Divine."` headline and `"View Collection"` CTA.

![Hero Section](docs/screenshots/hero.png)

### 2. Product Collection (Top & Middle)
Responsive Bento grid (`#productGrid`) displaying 20 dairy products and traditional sweets loaded from `data/products.json`, with lazy-loaded imagery and INR pricing pills per variant.

![Product Grid Top](docs/screenshots/products-top.png)

![Product Grid Middle](docs/screenshots/products-middle.png)

### 3. Live Search Filtering
Typing in `#searchInput` filters products in real time across `name` and `desc` fields (shown filtering for `"Ghee"`).

![Search Filter](docs/screenshots/search-filter.png)

### 4. Story Section & Animated Visitor Counter
Brand transparency statement (`#story`) and footer (`#contact`) featuring the animated SVG milk-glass visitor counter (`#visitor-counter`).

![Story and Footer](docs/screenshots/story-footer.png)

---

## Project Structure

```text
mahalaxmi-dairy/
├── index.html                  # Main HTML document (loader, nav, hero, catalog, story, footer)
├── styles/
│   └── main.css                # Dark-mode theme, CSS variables, grid layout, animations
├── scripts/
│   └── app.js                  # Product fetching, search, IntersectionObserver, visitor counter
├── data/
│   └── products.json           # 20 dairy & sweet items with image paths and size/price variants
├── assets/
│   └── images/
│       ├── farmer_loading*.png # Responsive preloader images (400w–3000w)
│       └── products/           # Product photographs (20 items)
├── docs/
│   └── screenshots/            # Captured UI screenshots
└── README.md
```

---

## Run Locally

Because `scripts/app.js` fetches `data/products.json` via `fetch()`, serve the project over HTTP rather than opening `index.html` with `file://`.

### Option A: Python (built-in)
```bash
python3 -m http.server 5173
# Open http://localhost:5173
```

### Option B: Node (`http-server`)
```bash
npm i -g http-server
http-server -p 5173 -c-1
# Open http://localhost:5173
```

---

## Customization

- **Theme & Layout**: Edit CSS custom properties (`--bg-color`, `--text-color`, `--accent-color`, `--card-bg`, `--nav-bg`) in `styles/main.css` under `:root`.
- **Products**: Add or update items in `data/products.json` and place images in `assets/images/products/`. Each entry follows this schema:
  ```json
  {
    "name": "Cow Ghee",
    "desc": "Golden, aromatic, and pure — traditional bilona method.",
    "image": "assets/images/products/cow_ghee.jpg",
    "variants": [
      { "size": "1 kg", "price": 750 },
      { "size": "500 gm", "price": 390 }
    ]
  }
  ```
- **Deployment**: Deploy directly to any static host (GitHub Pages, Netlify, Vercel, Cloudflare Pages, or S3) with no build step required.
