/* Magic Touch: small progressive enhancements. Every booking link works without JS (opens Timma in a new tab). */
(function () {
  'use strict';

  var header = document.querySelector('[data-header]');
  var menuToggle = document.querySelector('[data-menu-toggle]');
  var mobileBar = document.querySelector('[data-mobile-bar]');
  var hero = document.querySelector('.hero');

  // Header: transparent over the hero, solid after scrolling. Hides while scrolling down, comes back on the way up.
  // Mobile bar: shown once the hero is out of view.
  var lastY = window.scrollY;
  function onScroll() {
    var y = window.scrollY;
    var dy = y - lastY;
    header.classList.toggle('is-solid', y > 40);
    if (y < header.offsetHeight || header.classList.contains('menu-open')) header.classList.remove('is-hidden');
    else if (dy > 6) header.classList.add('is-hidden');
    else if (dy < -6) header.classList.remove('is-hidden');
    if (Math.abs(dy) > 6 || y < header.offsetHeight) lastY = y;
    if (mobileBar && hero) mobileBar.classList.toggle('is-visible', y > hero.offsetHeight * 0.6);
  }
  header.addEventListener('focusin', function () { header.classList.remove('is-hidden'); });
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Today's opening hours in Danish time. Keep in sync with the hours under "Find os".
  var HOURS = [null, ['9:30', '16'], ['9:30', '18'], ['9:30', '18'], ['9:30', '18'], ['9:30', '18'], ['9:30', '15']]; // Sun..Sat
  var DAYS = ['søndag', 'mandag', 'tirsdag', 'onsdag', 'torsdag', 'fredag', 'lørdag'];
  var todayEl = document.querySelector('[data-today]');
  if (todayEl) {
    try {
      var parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Copenhagen', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date());
      var get = function (t) { return parts.filter(function (p) { return p.type === t; })[0].value; };
      var day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
      var mins = parseInt(get('hour'), 10) * 60 + parseInt(get('minute'), 10);
      var toMin = function (h) { var x = h.split(':'); return parseInt(x[0], 10) * 60 + (parseInt(x[1], 10) || 0); };
      var h = HOURS[day];
      if (h && mins < toMin(h[1])) {
        todayEl.innerHTML = mins >= toMin(h[0]) ? '<span class="is-open">Åbent nu</span> til ' + h[1] : 'Åbner i dag kl. ' + h[0];
      } else {
        var next = (day + 1) % 7;
        while (!HOURS[next]) next = (next + 1) % 7;
        todayEl.textContent = 'Lukket nu. Åbner ' + (next === (day + 1) % 7 ? 'i morgen' : DAYS[next]) + ' kl. ' + HOURS[next][0];
      }
    } catch (e) { /* keep the static weekly hours */ }
  }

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

  /* ---------- Hero background video ----------
     Loads only when motion is allowed and the visitor is not saving data.
     The poster image stays visible until the video actually plays. */
  var heroVideo = document.querySelector('[data-hero-video]');
  if (heroVideo) {
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var saveData = navigator.connection && navigator.connection.saveData;
    if (!reduceMotion && !saveData) {
      var mobile = window.matchMedia('(max-width: 699px)').matches;
      heroVideo.src = heroVideo.getAttribute(mobile ? 'data-src-mobile' : 'data-src-desktop');
      heroVideo.addEventListener('playing', function () { heroVideo.classList.add('is-playing'); });
      var p = heroVideo.play();
      if (p && p.catch) p.catch(function () { /* autoplay blocked (e.g. iOS low power mode): poster stays */ });
    }
  }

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
