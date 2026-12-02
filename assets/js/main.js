/* Opens Timma booking in a dialog on the page. Without JS (or <dialog> support) the links open Timma in a new tab. */
(function () {
  'use strict';

  var year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();

  // Today's opening hours, in Danish time. Keep in sync with the hours in the footer.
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
        todayEl.innerHTML = mins >= toMin(h[0])
          ? '<span class="is-open">Åbent nu</span> til ' + h[1]
          : 'Åbner i dag kl. ' + h[0];
      } else {
        var next = (day + 1) % 7;
        while (!HOURS[next]) next = (next + 1) % 7;
        todayEl.textContent = 'Lukket nu. Åbner ' + (next === (day + 1) % 7 ? 'i morgen' : DAYS[next]) + ' kl. ' + HOURS[next][0];
      }
    } catch (e) { /* keep the static weekly hours */ }
  }

  var dialog = document.getElementById('booking');
  if (!dialog || typeof dialog.showModal !== 'function') return;

  var frame = dialog.querySelector('[data-booking-frame]');
  var newTab = dialog.querySelector('[data-booking-newtab]');
  var lastTrigger = null;

  document.querySelectorAll('[data-book]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return; // let "open in new tab" work
      e.preventDefault();
      lastTrigger = link;
      if (frame.getAttribute('src') !== link.href) frame.setAttribute('src', link.href);
      newTab.href = link.href;
      dialog.showModal();
      document.documentElement.classList.add('booking-open');
    });
  });

  dialog.querySelector('[data-booking-close]').addEventListener('click', function () { dialog.close(); });
  dialog.addEventListener('click', function (e) { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('close', function () {
    document.documentElement.classList.remove('booking-open');
    if (lastTrigger) lastTrigger.focus();
  });
})();
