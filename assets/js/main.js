/* Opens Timma booking in a dialog on the page. Without JS (or <dialog> support) the links open Timma in a new tab. */
(function () {
  'use strict';

  var year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();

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
