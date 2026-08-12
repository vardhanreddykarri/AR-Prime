Place the real project brochure PDF in this folder and name it exactly:

  AR-Prime-City-Brochure.pdf

Every "Download Brochure" link across the site (all pages) already points to:
  brochure/AR-Prime-City-Brochure.pdf
(set once in js/partials.js as SITE.brochurePath)

Before uploading, fix the two brochure errors flagged in the build spec:
  1. "SHETTAL COURT" amenity tile -> should read "SHUTTLE COURT"
  2. Amenity count must match whatever is used on the website (currently set to 17)

To change the brochure filename or path later, edit SITE.brochurePath in
js/partials.js once — every page picks up the change automatically.
