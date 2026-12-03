/* QuNab Digital — visitor analytics (Google Analytics 4).
   Loads ONLY if analyticsId is filled in assets/config.js.
   Every click on a WhatsApp link is sent as the event "whatsapp_click",
   and every click on an Instagram message link as "instagram_click". */
(function () {
  var id = ((window.QUNAB || {}).analyticsId || '').trim();
  var on = /^G-[A-Z0-9]+$/i.test(id);
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  if (on) {
    window.gtag = gtag;
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
    document.head.appendChild(s);
    gtag('js', new Date());
    gtag('config', id, { anonymize_ip: true });
  }
  window.QTrack = function (name, params) {
    if (!on) return;
    params = params || {};
    params.page_language = document.documentElement.lang || 'en';
    params.page_path = location.pathname;
    gtag('event', name, params);
  };
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="wa.me/"], a[href*="api.whatsapp.com"], a[href*="whatsapp.com/send"]');
    if (!a) return;
    var label = (a.getAttribute('aria-label') || a.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 60);
    var where = a.classList.contains('wa-float') ? 'floating_button' : (a.closest('header') ? 'header' : a.closest('footer') ? 'footer' : 'page');
    window.QTrack('whatsapp_click', { button: label, location: where });
  }, true);
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="ig.me/"], a[href*="instagram.com/"]');
    if (!a) return;
    var where = a.classList.contains('ig-float') ? 'floating_button' : (a.closest('header') ? 'header' : a.closest('footer') ? 'footer' : 'page');
    window.QTrack('instagram_click', { location: where });
  }, true);
})();
