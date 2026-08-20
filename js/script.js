(function () {
  'use strict';

  document.addEventListener('partials:ready', init);

  function init() {
    var yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    initMobileNav();
    initActiveLinkOnScroll();
    initScrollReveal();
    initGalleryLightbox();
    initFaqAccordion();
    initBackToTop();
    initAmenityTabs();
    initMasterPlanPins();
    initContactForm();
  }

  /* ---------- Mobile nav toggle ---------- */
  function initMobileNav() {
    var navToggle = document.getElementById('nav-toggle');
    var mainNav = document.getElementById('main-nav');
    if (!navToggle || !mainNav) return;

    navToggle.addEventListener('click', function () {
      var isOpen = mainNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });
    mainNav.querySelectorAll('.nav-link').forEach(function (link) {
      link.addEventListener('click', function () {
        mainNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Active nav link on scroll (single-page sections only) ---------- */
  function initActiveLinkOnScroll() {
    var navLinks = document.querySelectorAll('.nav-link');
    var sections = Array.prototype.slice.call(document.querySelectorAll('main section[id]'));
    if (!sections.length) return;

    function setActiveLink() {
      var scrollPos = window.scrollY + 120;
      var current = sections[0];
      sections.forEach(function (section) {
        if (section.offsetTop <= scrollPos) current = section;
      });
      var hash = '#' + current.id;
      navLinks.forEach(function (link) {
        if (link.getAttribute('href') === hash) link.classList.add('active');
      });
    }
    window.addEventListener('scroll', setActiveLink, { passive: true });
  }

  /* ---------- Scroll reveal ---------- */
  function initScrollReveal() {
    var revealEls = document.querySelectorAll('.reveal');
    if (!revealEls.length) return;

    if ('IntersectionObserver' in window) {
      var revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15 });
      revealEls.forEach(function (el) { revealObserver.observe(el); });
    } else {
      revealEls.forEach(function (el) { el.classList.add('visible'); });
    }
  }

  /* ---------- Gallery lightbox ---------- */
  function initGalleryLightbox() {
    var galleryItems = Array.prototype.slice.call(document.querySelectorAll('.gallery-item'));
    var lightbox = document.getElementById('lightbox');
    if (!galleryItems.length || !lightbox) return;

    var lightboxContent = document.getElementById('lightbox-content');
    var lightboxCaption = document.getElementById('lightbox-caption');
    var lightboxClose = document.getElementById('lightbox-close');
    var lightboxPrev = document.getElementById('lightbox-prev');
    var lightboxNext = document.getElementById('lightbox-next');
    var currentIndex = 0;

    function showImage(index) {
      currentIndex = (index + galleryItems.length) % galleryItems.length;
      var item = galleryItems[currentIndex];
      lightboxCaption.textContent = item.dataset.caption || 'Image';
      if (lightboxContent) {
        var itemImg = item.querySelector('img');
        var lightboxImg = document.getElementById('lightbox-img');
        var pbClass = Array.prototype.find.call(item.classList, function (c) { return c.indexOf('pb-') === 0; });
        lightboxContent.className = 'lightbox-content placeholder-block' + (pbClass && !itemImg ? ' ' + pbClass : '');
        if (lightboxImg) {
          if (itemImg) {
            lightboxImg.src = itemImg.getAttribute('src');
            lightboxImg.alt = itemImg.getAttribute('alt') || '';
            lightboxImg.style.display = 'block';
          } else {
            lightboxImg.style.display = 'none';
            lightboxImg.removeAttribute('src');
          }
        }
      }
    }
    function openLightbox(index) {
      showImage(index);
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }
    function closeLightbox() {
      lightbox.classList.remove('open');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    galleryItems.forEach(function (item, index) {
      item.addEventListener('click', function () { openLightbox(index); });
    });
    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightboxPrev) lightboxPrev.addEventListener('click', function () { showImage(currentIndex - 1); });
    if (lightboxNext) lightboxNext.addEventListener('click', function () { showImage(currentIndex + 1); });
    lightbox.addEventListener('click', function (e) { if (e.target === lightbox) closeLightbox(); });
    document.addEventListener('keydown', function (e) {
      if (!lightbox.classList.contains('open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showImage(currentIndex - 1);
      if (e.key === 'ArrowRight') showImage(currentIndex + 1);
    });
  }

  /* ---------- FAQ accordion ---------- */
  function initFaqAccordion() {
    document.querySelectorAll('.faq-question').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var expanded = btn.getAttribute('aria-expanded') === 'true';
        var answer = btn.nextElementSibling;

        document.querySelectorAll('.faq-question').forEach(function (other) {
          if (other !== btn) {
            other.setAttribute('aria-expanded', 'false');
            other.nextElementSibling.style.maxHeight = null;
          }
        });

        btn.setAttribute('aria-expanded', String(!expanded));
        answer.style.maxHeight = expanded ? null : answer.scrollHeight + 'px';
      });
    });
  }

  /* ---------- Back to top ---------- */
  function initBackToTop() {
    var backToTop = document.getElementById('back-to-top');
    if (!backToTop) return;
    window.addEventListener('scroll', function () {
      backToTop.classList.toggle('visible', window.scrollY > 500);
    }, { passive: true });
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- Amenities page tabs (For your children / you / parents) ---------- */
  function initAmenityTabs() {
    var tabs = document.querySelectorAll('.amenity-tab');
    var groups = document.querySelectorAll('.amenity-group');
    if (!tabs.length || !groups.length) return;

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var target = tab.dataset.target;
        tabs.forEach(function (t) { t.classList.toggle('active', t === tab); });
        groups.forEach(function (group) {
          group.style.display = (target === 'all' || group.dataset.group === target) ? '' : 'none';
        });
      });
    });
  }

  /* ---------- Master plan interactive pins + Plan/Site Today toggle ---------- */
  function initMasterPlanPins() {
    var toggleButtons = document.querySelectorAll('.map-toggle button');
    var views = document.querySelectorAll('.master-plan-view');
    if (toggleButtons.length && views.length) {
      toggleButtons.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var target = btn.dataset.view;
          toggleButtons.forEach(function (b) { b.classList.toggle('active', b === btn); });
          views.forEach(function (v) { v.classList.toggle('active', v.dataset.view === target); });
        });
      });
    }

    var pins = document.querySelectorAll('.map-pin');
    pins.forEach(function (pin) {
      pin.addEventListener('click', function (e) {
        e.stopPropagation();
        var popup = document.getElementById(pin.dataset.popup);
        document.querySelectorAll('.pin-popup').forEach(function (p) {
          if (p !== popup) p.classList.remove('open');
        });
        if (popup) popup.classList.toggle('open');
      });
    });
    document.querySelectorAll('.pin-popup-close').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        btn.closest('.pin-popup').classList.remove('open');
      });
    });
    document.addEventListener('click', function () {
      document.querySelectorAll('.pin-popup').forEach(function (p) { p.classList.remove('open'); });
    });
  }

  /* ---------- Contact / visit-booking form validation ---------- */
  function initContactForm() {
    var form = document.getElementById('contact-form');
    var formStatus = document.getElementById('form-status');
    if (!form) return;

    function setError(fieldName, message) {
      var errorEl = form.querySelector('[data-error-for="' + fieldName + '"]');
      var row = errorEl ? errorEl.closest('.form-row') : null;
      if (errorEl) errorEl.textContent = message || '';
      if (row) row.classList.toggle('has-error', Boolean(message));
    }

    function isValidPhone(value) {
      return /^[+()\d][\d\s()+-]{6,}$/.test(value);
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.name.value.trim();
      var phone = form.phone.value.trim();
      var valid = true;

      if (!name) { setError('name', 'Please enter your name.'); valid = false; }
      else setError('name', '');

      if (!phone || !isValidPhone(phone)) { setError('phone', 'Please enter a valid phone number.'); valid = false; }
      else setError('phone', '');

      if (!valid) {
        formStatus.textContent = 'Please fix the errors above and try again.';
        formStatus.className = 'form-status';
        return;
      }

      // NOTE: No backend is wired up yet. Per the build spec, connect this
      // form to Google Sheets (via Apps Script/Make.com) or Tally.so/Fillout,
      // then replace this block with the real submission logic.
      formStatus.textContent = 'Thanks, ' + name.split(' ')[0] + '! This is a demo form — connect it to Sheets/Tally as noted in the spec to start receiving real visit requests.';
      formStatus.className = 'form-status success';
      form.reset();
    });
  }
})();
