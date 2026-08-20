/* =========================================================
   Shared site config + header/footer/CTA partials.
   Injected on every page from a single source, so contact
   details, nav, and legal/brochure links only need updating
   here once construction facts are finalized.
   ========================================================= */
(function () {
  'use strict';

  window.SITE = {
    phoneDisplay: '+91 97052 13555',
    phoneTel: 'tel:+919705213555',
    whatsappUrl: 'https://wa.me/919705213555?text=' + encodeURIComponent("Hi, I'm interested in AR Prime City villas"),
    brochurePath: 'brochure/AR-Prime-City-Brochure.pdf',
    email: 'sales@arprimecity.com',
    address: '100 Ft Ring Road, opp. Varun Motors, Shirdi Sai Nagar, Vizianagaram, Andhra Pradesh 535002',
    mapsUrl: 'https://maps.app.goo.gl/NzHhYAjCpSfWXMPW6'
  };

  var NAV_ITEMS = [
    { href: 'index.html', label: 'Home', page: 'home' },
    { href: 'villas.html', label: 'The Villas', page: 'villas' },
    { href: 'amenities.html', label: 'Amenities', page: 'amenities' },
    { href: 'location.html', label: 'Location', page: 'location' },
    { href: 'master-plan.html', label: 'Master Plan', page: 'master-plan' },
    { href: 'about.html', label: 'About', page: 'about' },
    { href: 'gallery.html', label: 'Gallery', page: 'gallery' },
    { href: 'contact.html', label: 'Contact', page: 'contact' }
  ];

  function headerHTML(activePage) {
    var links = NAV_ITEMS.map(function (item) {
      var cls = 'nav-link' + (item.page === activePage ? ' active' : '');
      return '<li><a href="' + item.href + '" class="' + cls + '">' + item.label + '</a></li>';
    }).join('');

    return (
      '<div class="container header-inner">' +
        '<a href="index.html" class="logo">' +
          '<span class="logo-mark">AR</span>' +
          '<span class="logo-text">AR Prime City<br><small>Premium Duplex Villas</small></span>' +
        '</a>' +
        '<nav class="main-nav" id="main-nav"><ul>' + links + '</ul></nav>' +
        '<div class="header-actions">' +
          '<a href="' + window.SITE.phoneTel + '" class="header-phone">' +
            '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>' +
            '<span>' + window.SITE.phoneDisplay + '</span>' +
          '</a>' +
          '<a href="contact.html" class="btn btn-gold btn-sm">Book Site Visit</a>' +
        '</div>' +
        '<button class="nav-toggle" id="nav-toggle" aria-label="Toggle navigation" aria-expanded="false"><span></span><span></span><span></span></button>' +
      '</div>'
    );
  }

  function footerHTML() {
    return (
      '<div class="container footer-inner">' +
        '<div class="footer-brand">' +
          '<span class="logo-mark">AR</span>' +
          '<span class="logo-text">AR Prime City</span>' +
          '<p>Premium duplex villas on Ring Road, Vizianagaram. With the blessing of SMR Estates. Developed by [Company Name]. All information is subject to change without notice.</p>' +
        '</div>' +
        '<nav class="footer-links">' +
          '<a href="villas.html">The Villas</a>' +
          '<a href="amenities.html">Amenities</a>' +
          '<a href="master-plan.html">Master Plan</a>' +
          '<a href="location.html">Location</a>' +
          '<a href="gallery.html">Gallery</a>' +
          '<a href="legal.html">Approvals &amp; RERA</a>' +
        '</nav>' +
        '<div class="footer-contact">' +
          '<p><a href="' + window.SITE.phoneTel + '">' + window.SITE.phoneDisplay + '</a></p>' +
          '<p><a href="mailto:' + window.SITE.email + '">' + window.SITE.email + '</a></p>' +
          '<p><a href="' + window.SITE.mapsUrl + '" target="_blank" rel="noopener">' + window.SITE.address + '</a></p>' +
        '</div>' +
      '</div>' +
      '<div class="footer-bottom"><p>&copy; <span id="year"></span> AR Prime City. All rights reserved.</p></div>'
    );
  }

  function mobileCtaHTML() {
    return (
      '<div class="mobile-cta-bar-inner">' +
        '<a href="' + window.SITE.phoneTel + '" class="cta-call">' +
          '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>' +
          'Call' +
        '</a>' +
        '<a href="' + window.SITE.whatsappUrl + '" class="cta-whatsapp" target="_blank" rel="noopener">' +
          '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M17.6 6.32A8.86 8.86 0 0 0 12.05 4C7.29 4 3.42 7.87 3.42 12.63c0 1.5.39 2.96 1.14 4.25L3.35 21l4.23-1.11a9.1 9.1 0 0 0 4.46 1.14h.01c4.76 0 8.63-3.87 8.63-8.63a8.6 8.6 0 0 0-2.68-6.08zM12.05 19.4a7.4 7.4 0 0 1-3.78-1.04l-.27-.16-2.5.66.67-2.44-.18-.25a7.42 7.42 0 0 1-1.15-3.94c0-4.1 3.34-7.44 7.45-7.44a7.4 7.4 0 0 1 5.27 2.19 7.4 7.4 0 0 1 2.18 5.26c0 4.1-3.34 7.44-7.45 7.44z"/></svg>' +
          'WhatsApp' +
        '</a>' +
      '</div>'
    );
  }

  function whatsappBubbleHTML() {
    return (
      '<a href="' + window.SITE.whatsappUrl + '" class="float-btn whatsapp-btn" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">' +
        '<svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor"><path d="M17.6 6.32A8.86 8.86 0 0 0 12.05 4C7.29 4 3.42 7.87 3.42 12.63c0 1.5.39 2.96 1.14 4.25L3.35 21l4.23-1.11a9.1 9.1 0 0 0 4.46 1.14h.01c4.76 0 8.63-3.87 8.63-8.63a8.6 8.6 0 0 0-2.68-6.08zM12.05 19.4a7.4 7.4 0 0 1-3.78-1.04l-.27-.16-2.5.66.67-2.44-.18-.25a7.42 7.42 0 0 1-1.15-3.94c0-4.1 3.34-7.44 7.45-7.44a7.4 7.4 0 0 1 5.27 2.19 7.4 7.4 0 0 1 2.18 5.26c0 4.1-3.34 7.44-7.45 7.44z"/></svg>' +
      '</a>' +
      '<button class="float-btn back-to-top" id="back-to-top" aria-label="Back to top">' +
        '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>' +
      '</button>'
    );
  }

  document.addEventListener('DOMContentLoaded', function () {
    var activePage = document.body.getAttribute('data-page') || '';

    var headerEl = document.getElementById('site-header');
    if (headerEl) headerEl.innerHTML = headerHTML(activePage);

    var footerEl = document.getElementById('site-footer');
    if (footerEl) footerEl.innerHTML = footerHTML();

    var ctaEl = document.getElementById('mobile-cta-bar');
    if (ctaEl) ctaEl.innerHTML = mobileCtaHTML();

    var floatEl = document.getElementById('float-buttons');
    if (floatEl) floatEl.innerHTML = whatsappBubbleHTML();

    document.querySelectorAll('[data-whatsapp-href]').forEach(function (el) {
      el.setAttribute('href', window.SITE.whatsappUrl);
    });
    document.querySelectorAll('[data-tel-href]').forEach(function (el) {
      el.setAttribute('href', window.SITE.phoneTel);
    });
    document.querySelectorAll('[data-brochure-href]').forEach(function (el) {
      el.setAttribute('href', window.SITE.brochurePath);
    });
    document.querySelectorAll('[data-maps-href]').forEach(function (el) {
      el.setAttribute('href', window.SITE.mapsUrl);
    });

    document.dispatchEvent(new CustomEvent('partials:ready'));
  });
})();
