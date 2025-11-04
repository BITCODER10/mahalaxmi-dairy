# Mahalakshmi Dairy — Static Website

Ultra‑clean, Apple‑like static site with SVG preloader, lazy‑loaded product grid, and lab report links.

## Run locally


### Option B: Node (http‑server)
```bash
npm i -g http-server
cd mahalakshmi_dairy
http-server -p 5173 -c-1
# open http://localhost:5173
```

## Add your assets
- Place product images in `assets/images/products/` and keep names used in `data/products.json`.
- Place lab test PDFs in `assets/reports/` and keep file names used in the JSON.
- Update prices, descriptions, and file paths in `data/products.json` as needed.

## Customize
- Colors and spacing live in `styles/main.css` under `:root`.
- Add more products by appending to `data/products.json`.
- Each product supports: `name`, `desc`, `price_kg`, `price_half`, `image`, `report`.

## Deploy
Because it’s a pure static site, you can deploy to any static host (GitHub Pages, Netlify, Vercel, S3, etc.).
```

---

## Notes & Rationale
- **Reliability:** vanilla HTML/CSS/JS (no build step, no dependencies) for maximum portability.
- **Performance:** lazy‑loading images with `IntersectionObserver`, efficient SVG preloader, minimal JS, compressed DOM.
- **Aesthetic:** large clean typography, soft shadows, smooth reveal animations, translucent sticky header.
- **Accessibility:** descriptive `alt`, keyboard‑friendly links, reduced motion friendly (inherits user preferences).
