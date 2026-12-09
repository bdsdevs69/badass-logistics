/* Phone-tap signal for the quote pages.
   Records a tap on a tel: link as an observation-only event. It never
   changes the link, the number or the call. Load after the gtag block. */
(function () {
  if (typeof window.gtag !== 'function') return;

  var PHONE_TAP = 'AW-18295250442/bBhFCMC3hcIdEIq87ZNE';   // "Phone tap on website (secondary)"

  // Capture phase so it runs even if another handler stops propagation.
  // It never calls preventDefault: the dialer opens exactly as before.
  document.addEventListener('click', function (e) {
    try {
      var el = e.target;
      while (el && el.nodeName !== 'A') el = el.parentNode;
      if (el && /^tel:/i.test(el.getAttribute('href') || '')) {
        gtag('event', 'conversion', { 'send_to': PHONE_TAP });
      }
    } catch (err) { /* tracking must never block the call */ }
  }, true);
})();
