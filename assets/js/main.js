/*! Portfolio Website Template by CodeWithSky — https://codewithsky.com | MIT License */

/*
  Everything here is plain JavaScript, no libraries.
  Each feature checks that its HTML exists first, so the same file works on every page.

  1. Theme toggle (dark / light)
  2. Mobile menu
  3. Header shadow on scroll
  4. Scroll-reveal animations
  5. Project filters (projects.html)
  6. Contact form (contact.html)
  7. Current year in the footer
*/
(function () {
  'use strict';

  var root = document.documentElement;

  /* ------------------------------------------------------------------
     1. Theme toggle
     The starting theme is set by a tiny inline script in each <head>
     (so there is no flash of the wrong theme). Here we only handle clicks.
     ------------------------------------------------------------------ */
  var themeToggle = document.querySelector('[data-theme-toggle]');

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (themeToggle) themeToggle.setAttribute('aria-pressed', String(theme === 'dark'));
  }

  if (themeToggle) {
    applyTheme(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');

    themeToggle.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try { localStorage.setItem('theme', next); } catch (e) { /* storage blocked: ignore */ }
    });

    // Follow the operating system setting until the visitor picks a theme.
    if (window.matchMedia) {
      var media = window.matchMedia('(prefers-color-scheme: dark)');
      var onSystemChange = function (event) {
        var saved = null;
        try { saved = localStorage.getItem('theme'); } catch (e) { /* ignore */ }
        if (!saved) applyTheme(event.matches ? 'dark' : 'light');
      };
      if (media.addEventListener) media.addEventListener('change', onSystemChange);
    }
  }

  /* ------------------------------------------------------------------
     2. Mobile menu — button toggles aria-expanded, Esc closes it
     ------------------------------------------------------------------ */
  var menuToggle = document.querySelector('[data-menu-toggle]');
  var nav = document.getElementById('site-nav');

  if (menuToggle && nav) {
    var setMenu = function (open) {
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.querySelector('.sr-only').textContent = open ? 'Close menu' : 'Open menu';
      nav.classList.toggle('is-open', open);
    };

    menuToggle.addEventListener('click', function () {
      setMenu(menuToggle.getAttribute('aria-expanded') !== 'true');
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        menuToggle.focus();
      }
    });

    // Close when clicking a link or anywhere outside the header.
    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) setMenu(false);
    });
    document.addEventListener('click', function (event) {
      if (!event.target.closest('.site-header')) setMenu(false);
    });

    // Reset the menu when the screen grows to desktop size.
    window.addEventListener('resize', function () {
      if (window.innerWidth >= 820) setMenu(false);
    });
  }

  /* ------------------------------------------------------------------
     3. Header border once the page is scrolled
     ------------------------------------------------------------------ */
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 8); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ------------------------------------------------------------------
     4. Scroll-reveal — add class="reveal" to any element to animate it.
     The CSS skips the animation for prefers-reduced-motion: reduce.
     ------------------------------------------------------------------ */
  var revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealItems.forEach(function (item) { observer.observe(item); });
  } else {
    revealItems.forEach(function (item) { item.classList.add('is-visible'); });
  }

  /* ------------------------------------------------------------------
     5. Project filters — buttons use data-filter, cards use data-category
     ------------------------------------------------------------------ */
  var filterButtons = document.querySelectorAll('[data-filter]');
  var projectCards = document.querySelectorAll('[data-category]');
  var filterCount = document.querySelector('[data-filter-count]');

  filterButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      var filter = button.getAttribute('data-filter');
      var shown = 0;

      filterButtons.forEach(function (b) { b.setAttribute('aria-pressed', String(b === button)); });

      projectCards.forEach(function (card) {
        var match = filter === 'all' || card.getAttribute('data-category') === filter;
        card.hidden = !match;
        if (match) {
          shown += 1;
          card.classList.add('is-visible');
        }
      });

      if (filterCount) {
        filterCount.textContent = 'Showing ' + shown + (shown === 1 ? ' project' : ' projects');
      }
    });
  });

  /* ------------------------------------------------------------------
     6. Contact form — sends to Formspree without leaving the page.
     Replace YOUR_FORM_ID in contact.html (see README).
     ------------------------------------------------------------------ */
  var form = document.querySelector('[data-contact-form]');
  if (form && window.fetch && window.FormData) {
    var status = form.querySelector('[data-form-status]');
    var submit = form.querySelector('[type="submit"]');

    var showStatus = function (message, type) {
      status.className = 'form-status is-' + type;
      status.textContent = message;
    };

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      // Demo mode: the form has not been connected to Formspree yet.
      if (form.action.indexOf('YOUR_FORM_ID') !== -1) {
        showStatus('Thanks! This is a demo form, so nothing was sent. Add your Formspree form ID to contact.html to start receiving messages.', 'info');
        form.reset();
        return;
      }

      submit.disabled = true;
      showStatus('Sending your message…', 'info');

      fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      })
        .then(function (response) {
          if (!response.ok) throw new Error('Request failed');
          showStatus('Thank you! Your message has been sent. I’ll get back to you within 1–2 working days.', 'success');
          form.reset();
        })
        .catch(function () {
          showStatus('Sorry, something went wrong. Please try again, or email me directly at hello@example.com.', 'error');
        })
        .then(function () {
          submit.disabled = false;
        });
    });
  }

  /* ------------------------------------------------------------------
     7. Current year in the footer
     ------------------------------------------------------------------ */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  console.log('%cBuilt with a free template from CodeWithSky → https://codewithsky.com', 'color:#2563EB;font-weight:600');
})();
