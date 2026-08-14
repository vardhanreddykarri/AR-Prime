# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A static marketing website for AR Prime City, a real-estate villa project in Vizianagaram, Andhra Pradesh. Plain HTML/CSS/JS, no build tools, no package.json, no framework — every page is opened directly by a browser (`file://` or any static host) with zero compilation step.

## Commands

There is no build, lint, or test tooling in this repo. The only useful checks:

- **Syntax-check a JS file:** `node --check js/script.js` (also run against `js/partials.js` after editing it)
- **Preview a page:** open the `.html` file directly, e.g. `start index.html` (Windows) — no dev server needed or expected

## Deployment

- Git remote `origin` → `https://github.com/vardhanreddykarri/AR-Prime.git`, branch `main`
- Connected to Vercel for auto-deploy on every push to `main` (static site, no build command configured)
- Workflow: edit files → `git add -A` → commit → `git push` → Vercel redeploys automatically, same live URL

## Architecture

**Multi-page, shared-partials pattern (no server-side includes).** Each top-level page (`index.html`, `villas.html`, `amenities.html`, `location.html`, `master-plan.html`, `about.html`, `gallery.html`, `contact.html`, `legal.html`) is a standalone HTML file, but the header, footer, sticky mobile call/WhatsApp bar, and floating buttons are **not** duplicated in the markup. Instead:

- Every page has empty mount points: `<header id="site-header">`, `<footer id="site-footer">`, `<div id="mobile-cta-bar">`, `<div id="float-buttons">`
- `js/partials.js` builds that HTML from JS template strings and injects it into those mount points on `DOMContentLoaded`
- `window.SITE` in `js/partials.js` is the single source of truth for contact details — phone number, WhatsApp link/message, brochure file path, email. **Change contact info in exactly one place** (`js/partials.js`), not per-page.
- Nav active-state is driven by `<body data-page="...">` on each page, matched against the `page` key in `NAV_ITEMS` inside `js/partials.js`.
- After injecting, `partials.js` dispatches a custom `partials:ready` event. `js/script.js` waits for this event before wiring up any interactivity (mobile nav toggle, scroll-reveal, gallery lightbox, FAQ accordion, amenity tabs, master-plan pins, contact form validation) — **anything that touches the injected header/footer must run after `partials:ready`, not `DOMContentLoaded`**, since the header doesn't exist in the DOM until partials.js populates it.
- Elements can also opt into SITE-driven attributes via data attributes instead of hardcoding: `data-tel-href`, `data-whatsapp-href`, `data-brochure-href` get their `href` set from `window.SITE` automatically.

**Illustration system instead of real photography.** The project's real photos/videos/brochure don't exist yet, so every image slot is a `<div class="placeholder-block">` with a second class like `pb-villa`, `pb-pool`, `pb-temple`, etc. Each `pb-*` class (defined in `css/style.css`) points to a hand-drawn SVG in `assets/images/illustrations/` via `background-image`. To swap in a real photo later: replace the SVG file, or replace the `pb-*` class with an actual `<img>` — no other markup changes needed. Caption/tag text inside these blocks is present in the DOM (`.placeholder-block > span`) but hidden via CSS (`display: none`) — it's kept as an inline dev note (which real shot/timestamp should replace the illustration) without being visible to site visitors.

**Design tokens live in `css/style.css` `:root`.** Brand palette (maroon/gold/cream), fonts (Fraunces + Inter, loaded from Google Fonts), spacing, and radius are all CSS custom properties — re-theming is a one-file edit.

**Placeholder content convention.** Real business facts that weren't available when the site was built (RERA number, founder's years of experience, villa square footage, drive times, etc.) are left as bracketed placeholders directly in the HTML, e.g. `[X]`, `[REQUIRED BEFORE LAUNCH]`, `[NEEDS: sq. yd, built-up sq. ft]`. When filling these in, replace the bracketed text in place — don't invent numbers.

**Master plan page interactivity** (`master-plan.html` + `initMasterPlanPins()` in `js/script.js`): numbered `.map-pin` buttons are positioned with inline `left`/`top` percentages over a placeholder township graphic; clicking one toggles a matching `.pin-popup` by id. A `.map-toggle` pair of buttons swaps between `.master-plan-view[data-view="plan"]` and `[data-view="today"]`. Pin positions are illustrative placeholders — see the dev note in `master-plan.html` about redrawing from the real layout PDF and repositioning pins to true coordinates.

**Gallery lightbox** (`gallery.html` + `initGalleryLightbox()`): clicking a `.gallery-item` opens `#lightbox` and copies that item's `pb-*` illustration class onto `#lightbox-content` so the enlarged view matches the thumbnail (see `showImage()` in `js/script.js`).
