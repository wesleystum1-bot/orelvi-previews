/* Visitor counts for the ORELVI site, through Vercel Web Analytics (free, no cookies).
   Only the live site is counted. To leave your own visits out, open
   https://getorelvi.com/?notrack=1 once in each browser you use; ?notrack=0 undoes it. */
(function () {
  var off = false;
  try {
    var q = new URLSearchParams(location.search).get('notrack');
    if (q === '1') localStorage.setItem('orelvi-notrack', '1');
    if (q === '0') localStorage.removeItem('orelvi-notrack');
    off = localStorage.getItem('orelvi-notrack') === '1';
  } catch (e) {}
  if (off || navigator.webdriver || location.hostname !== 'getorelvi.com') return;
  window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
  var s = document.createElement('script');
  s.defer = true;
  s.src = '/_vercel/insights/script.js';
  document.head.appendChild(s);
})();
