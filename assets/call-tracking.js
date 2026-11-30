/* ===========================================================
   Badass Logistics — phone-tap signal for the ad landing pages.

   WHY THIS EXISTS (2026-11-29 ads audit):
   Every quote page carries tap-to-call links and Sam takes a lot of
   calls, but no call was ever recorded against an ad, so phone visitors
   looked like pure waste. This records each tap
   on the phone number so mobile can be judged on real behaviour.

   WHAT IT DOES NOT DO — Sam's rule, 2026-11-29:
   No Google forwarding number, no number swapping, no redirect. The page
   always shows (307) 284-1332 and the call goes straight to it. This
   script only tells Google "a tap happened"; it never touches the link.

   The conversion action is SECONDARY in Google Ads (observation only, in
   the "All conv." column) — a tap is not a call, so it never counts as a
   lead or steers bidding.

   Loaded only on quote-* pages: they are the only pages that load gtag,
   and they are where the ads land. Must load AFTER the inline gtag block.
   =========================================================== */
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
