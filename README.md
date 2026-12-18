# Storefront Demo (RTL)

A responsive Arabic RTL storefront front-end demo: product grid, category filter, and a working cart drawer with quantities and totals — no framework, no build step.

**Live demo stores I built:** https://nexadigital.agency/demos/store/ · https://nexadigital.agency/demos/electronics/ · https://nexadigital.agency/demos/sweets/
*(Demo storefronts with sample products, built to show design range.)*

## Problem → Solution
Small retailers need a storefront that feels native in Arabic (true RTL layout, Arabic numerals where appropriate, mobile-first) without heavy tooling. This demo shows the core shopping UX — browse, filter, add to cart, review totals — in three static files.

## Stack
HTML · CSS (custom properties, grid) · Vanilla JavaScript (state + render, `Intl.NumberFormat` for EGP)

## Run it
Open `index.html` in any browser, or serve the folder:
```bash
python3 -m http.server 8000
```

## What's inside
- `index.html` — semantic RTL layout
- `styles.css` — design tokens, responsive grid, cart drawer
- `app.js` — product data, filtering, cart state, totals

By [Amr Mohamed Ibrahim](https://nexadigital.agency/amr/) — Full-Stack Developer & Designer.
