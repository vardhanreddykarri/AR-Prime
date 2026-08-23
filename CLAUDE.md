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
- Elements can also opt into SITE-driven attributes via data attributes instead of hardcoding: `data-tel-href`, `data-whatsapp-href`, `data-brochure-href`, and `data-maps-href` get their `href` set from `window.SITE` automatically (phone, WhatsApp, brochure PDF, and the Google Maps share link, respectively).

**Illustration-to-photo migration, in progress.** The site was originally built entirely with hand-drawn SVG placeholders (still in `assets/images/illustrations/`, wired up via `pb-*` classes in `css/style.css` on a `<div class="placeholder-block">`). Most image slots have since been swapped for real photos by dropping an `<img>` inside the same `.placeholder-block` div and removing its `pb-*` class — sizing/cropping is handled by a generic `.placeholder-block img { width:100%; height:100%; object-fit:cover }` rule, so no other markup or CSS changes are needed per swap. Real photo files live flat in `assets/images/` (kebab-case, e.g. `villa-exterior-hero.jpeg`), not inside `illustrations/`. Only one `pb-*` usage remains in the HTML today — the default/fallback class on `gallery.html`'s `#lightbox-content`, overwritten by JS on open (see Gallery lightbox below). A `.placeholder-block.tbd` "Photo Coming Soon" hatch-pattern style also exists in `css/style.css` but is currently unused in any page — it's there if a slot needs to visibly show "pending" again instead of being left blank.

**Design tokens live in `css/style.css` `:root`.** Brand palette (maroon/gold/cream), fonts (Fraunces + Inter, loaded from Google Fonts), spacing, and radius are all CSS custom properties — re-theming is a one-file edit.

**Placeholder content convention.** Real business facts that weren't available when the site was built (RERA number, developer/company legal name, unit availability, drive times, kitchen-counter/window brand, water-heater provision, etc.) are left as bracketed placeholders directly in the HTML, e.g. `[X]`, `[REQUIRED BEFORE LAUNCH]`, `[Kitchen counter material and window brand — confirm]`. When filling these in, replace the bracketed text in place — don't invent numbers; only add facts sourced from something the user provided (a spec sheet, a brochure, a resolved Maps link), never guessed.

**Villa configurations are organized by facing, not BHK.** `villas.html` and the homepage's villa-preview grid list 8 real layouts (East/North/South/West duplex, two plot sizes each, 1,834–3,478 sq ft) sourced from an architect's elevation booklet — each is a 1-master + 1-child's-bedroom duplex, so there's no 2/3/4 BHK split on this site despite that being a common assumption for villa projects. The Specifications section on `villas.html` (structure, flooring, fittings, electrical, plumbing, painting, compound wall) is populated from that same booklet.

**Contact form has no backend.** `initContactForm()` in `js/script.js` does full client-side validation (name, phone regex) but the submit handler only shows a canned success message and resets the form — no request is ever sent anywhere, so no leads are currently captured. The code comment at the top of the form in `contact.html`/`index.html` notes the intended integration (Google Sheets via Apps Script/Make.com, or Tally.so/Fillout).

**Google Maps embeds must use a CID, not a raw lat/lng query.** All three map iframes (`index.html`, `location.html`, `contact.html`) use `https://www.google.com/maps?cid=<id>&output=embed`, where the CID is the decimal form of the hex ID after the `:` in a resolved place's `ftid` (e.g. from following a `maps.app.goo.gl` share link's redirect chain). A tempting alternative, `https://maps.google.com/maps?q=<lat>,<lng>&output=embed`, looks like it should drop a precise pin but Google's redirect actually treats a bare `"lat,lng"` string in `q=` as a **text search**, not coordinates — it can resolve to a completely unrelated place. If the pin ever needs updating again, resolve the new share link to get its `ftid`/CID rather than reusing the lat/lng-query approach.

**Master plan page interactivity** (`master-plan.html` + `initMasterPlanPins()` in `js/script.js`): numbered `.map-pin` buttons are positioned with inline `left`/`top` percentages over the map graphic; clicking one toggles a matching `.pin-popup` by id. A `.map-toggle` pair of buttons swaps between `.master-plan-view[data-view="plan"]` and `[data-view="today"]`. Pin positions are still illustrative placeholders (not yet mapped to true coordinates), and the main layout graphic plus the "Site Today" view are currently empty `<div class="placeholder-block">`s with no image — most individual pin popups have real photos, but the township-wide graphic itself doesn't exist yet.

**Gallery lightbox** (`gallery.html` + `initGalleryLightbox()`): clicking a `.gallery-item` opens `#lightbox`. `showImage()` in `js/script.js` checks the clicked tile for a child `<img>` — if present, it copies that `<img>`'s `src`/`alt` into a persistent `#lightbox-img` element and shows it; if absent, it falls back to copying the tile's `pb-*` illustration class onto `#lightbox-content` (today, no gallery tile still uses a `pb-*` class, so the `<img>` path is what actually runs). `#lightbox-caption` is a separate element updated independently of both paths — don't `innerHTML`-replace `#lightbox-content` wholesale, or you'll destroy that node.
