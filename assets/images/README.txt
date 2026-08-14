This build uses labeled placeholder blocks instead of real images, so nothing
is broken before real assets are ready. Every placeholder is tagged with the
exact shot it should become, e.g.:

  <span class="tag">Reel 1 @ 0:14</span>Villa exterior, warm interior lights

That tag corresponds directly to the timestamps in the AR Prime City build
spec's "Asset Library" section (§3), so swapping in real media is a 1-for-1
match — pull the still at that timestamp, or use the still already supplied,
and drop it in.

HOW TO SWAP A PLACEHOLDER FOR A REAL IMAGE
Find the placeholder block, e.g.:
  <div class="placeholder-block"><span>...</span></div>
Replace it with:
  <img src="assets/images/your-file.jpg" alt="Descriptive text">
Keep the same wrapping element/class (e.g. villa-card, amenity-card,
gallery-item) so sizing and hover effects still work.

RECOMMENDED FILE SIZES
- Hero backgrounds / video posters: 1920x1080 or larger, landscape, under ~300KB (WebP preferred)
- Gallery / amenity / villa tiles: at least 1200x900, ~4:3 ratio
- Master plan background: redraw JAMMU2.pdf as a clean SVG (see master-plan.html dev note) rather than embedding the CAD file directly

FOUNDER PORTRAIT — ACTION NEEDED
index.html and about.html both already reference:
  assets/images/founder-portrait.jpg
Save the founder's photo into this folder with exactly that filename and it
will appear on both pages automatically — no code changes needed. Recommended
around 1200x1600 (3:4 portrait ratio) or larger; the CSS crops/fits it
automatically at any size.

FIX BEFORE ANY VIDEO ASSET GOES LIVE
Reel 2's on-screen title card currently reads "VIJAYANAGARAM" — it must read
"VIZIANAGARAM" before that reel is embedded anywhere on the site.
