# Tin Le Anh — Executive ESHS & Environmental Advisory Portfolio

A modern, responsive, print-friendly executive portfolio website built with clean HTML5, CSS design tokens, vanilla ES6 JavaScript, Lucide icons, and an interactive world map powered by `d3-geo`, `topojson-client`, and `world-atlas/countries-110m.json`.

All mapping libraries, TopoJSON geometry, and icon assets are vendored locally inside `vendor/` so the site works cleanly offline, over `file://`, or hosted on any static server (GitHub Pages, Netlify, Vercel, Cloudflare Pages, S3).

## Structure

- `index.html` — Semantic layout covering all 8 sections (Sticky Nav, Hero & Key Metrics, Core Expertise & Standards Ribbon, Interactive Global Footprint Map, Featured Projects Portfolio & Modal, Career Timeline, Education & Languages, Contact & Footer).
- `css/styles.css` — Deep Forest Green (`#0F3D2E`), Crisp White (`#FFFFFF`), Soft Off-White (`#F8FAFC`), Teal (`#0D9488` / `#14B8A6`), and restrained Muted Gold (`#B89648`) design system, responsive breakpoints, and `@media print` CV stylesheet.
- `js/data.js` — Exact structured data for all 13 project jurisdictions, 12 featured portfolio items, 6 career roles, education, languages, and international standards.
- `js/map.js` — Interactive `d3-geo` (`geoNaturalEarth1`) + `topojson-client` world map with zoom/focus controls, pulsing pins for Singapore, Los Angeles, and Ho Chi Minh City (Home Base), sticky hover tooltip with scroll support, click-to-pin card, mobile country pills, and a print-only full 13-jurisdiction matrix.
- `js/app.js` — Portfolio sector filtering, accessible detail modal, sticky navbar highlight, mobile drawer, scroll reveal animations, one-click email copy, contact form validation & confirmation, and Print/Save CV trigger.
- `vendor/` — Locally bundled `d3-array`, `d3-geo`, `topojson-client`, `world-atlas/countries-110m.json` (+ `countries-110m.js` wrapper for zero-CORS `file://` support), and `lucide`.

## Running Locally

Open `index.html` directly in a browser, or run a lightweight local server from this directory:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.
