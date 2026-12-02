/* Magic Touch: small progressive enhancements. Every booking link works without JS (opens Timma in a new tab). */
(function () {
  'use strict';

  var header = document.querySelector('[data-header]');
  var menuToggle = document.querySelector('[data-menu-toggle]');
  var mobileBar = document.querySelector('[data-mobile-bar]');
  var hero = document.querySelector('.hero');

  // Header: transparent over the hero, solid after scrolling. Mobile bar: shown once the hero is out of view.
  function onScroll() {
    var y = window.scrollY;
    header.classList.toggle('is-solid', y > 40);
    if (mobileBar && hero) mobileBar.classList.toggle('is-visible', y > hero.offsetHeight * 0.6);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile menu
  function setMenu(open) {
    header.classList.toggle('menu-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
  }
  menuToggle.addEventListener('click', function () {
    setMenu(menuToggle.getAttribute('aria-expanded') !== 'true');
  });
  document.querySelectorAll('.main-nav a').forEach(function (a) {
    a.addEventListener('click', function () { setMenu(false); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setMenu(false);
  });

  // Footer link to the cancellation policy opens the matching <details>
  document.querySelectorAll('[data-open-details]').forEach(function (a) {
    a.addEventListener('click', function () {
      var target = document.querySelector(a.getAttribute('href'));
      if (target && target.tagName === 'DETAILS') target.open = true;
    });
  });

  var year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();

  // Booking dialog: keeps visitors on the site. Falls back to the normal link if <dialog> is unsupported.
  var dialog = document.getElementById('booking');
  if (!dialog || typeof dialog.showModal !== 'function') return;

  var frame = dialog.querySelector('[data-booking-frame]');
  var body = dialog.querySelector('.booking-body');
  var hint = dialog.querySelector('[data-booking-hint]');
  var newTab = dialog.querySelector('[data-booking-newtab]');
  var lastTrigger = null;

  frame.addEventListener('load', function () {
    if (frame.getAttribute('src')) body.classList.add('is-loaded');
  });

  function openBooking(url, barber) {
    if (frame.getAttribute('src') !== url) {
      body.classList.remove('is-loaded');
      frame.setAttribute('src', url);
    }
    newTab.href = url;
    if (barber) {
      hint.textContent = 'Vælg ' + barber + ' som barber, når du har valgt ydelse.';
      hint.hidden = false;
    } else {
      hint.hidden = true;
    }
    dialog.showModal();
    document.documentElement.classList.add('booking-open');
    if (window.dataLayer) window.dataLayer.push({ event: 'booking_open', booking_url: url, barber: barber || null });
  }

  document.querySelectorAll('[data-book]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      // Let modified clicks (new tab, etc.) behave normally
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
      e.preventDefault();
      lastTrigger = link;
      setMenu(false);
      openBooking(link.href, link.getAttribute('data-barber'));
    });
  });

  function closeBooking() { dialog.close(); }
  dialog.querySelector('[data-booking-close]').addEventListener('click', closeBooking);
  dialog.addEventListener('click', function (e) {
    if (e.target === dialog) closeBooking(); // click on backdrop
  });
  dialog.addEventListener('close', function () {
    document.documentElement.classList.remove('booking-open');
    if (lastTrigger) lastTrigger.focus();
  });
})();
