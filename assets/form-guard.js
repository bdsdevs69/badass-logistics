// Bot guard for the quote and contact forms, plus the copy that feeds the
// ops portal.
//
// The FormSubmit endpoint is deliberately NOT in the page HTML: scrapers
// harvested it and posted fake quotes straight to it. It is attached here,
// at submit time, only when a real browser ran this script, the visitor
// spent a few seconds on the page, and the hidden honeypot is empty.
//
// A genuine submit also leaves a short-lived marker that /thanks reads, so
// the Google Ads "Request quote" conversion fires once per real submission
// rather than on every load of /thanks.
//
// THE PORTAL COPY IS ADDITIVE AND MUST STAY THAT WAY. The email through
// FormSubmit is the lead's guaranteed path and nothing here may delay or
// block it: the copy goes out with sendBeacon, which is fire-and-forget and
// survives the page unloading, wrapped so a portal that is down, slow or
// unreachable cannot cost a real enquiry.
(function () {
  var ENDPOINT = 'https://formsubmit.co/' + ['info', 'badasslogistics.com'].join('@');
  var PORTAL = 'https://ops.badasslogistics.com/api/leads';
  // Second delivery path. The beacon above now goes to a subdomain of this
  // site, so it is same-site and content blockers leave it alone — that is
  // the whole reason the portal was moved off its railway.app host. It is
  // still a request made by the visitor's browser though, so it dies with a
  // closed tab or a dropped connection. FormSubmit calls this from its own
  // server instead, so it survives anything happening in that browser.
  // FormSubmit publishes no signature, so the unguessable URL is the only
  // credential; it is assembled here at submit time rather than sitting in
  // the page HTML.
  var HOOK = 'https://ops.badasslogistics.com/api/fs/' + '6783f8097652275e550b81051741546e';
  var MIN_MS = 3000;
  var opened = Date.now();

  // One short reference per submission. It rides along in the beacon and
  // through FormSubmit into the webhook, and it is the only thing that lets
  // the two be recognised as the same enquiry — FormSubmit sends no id or
  // timestamp of its own. Short and readable because it also shows up in
  // the notification email, where it is useful for tracing a lead.
  function makeRef() {
    var s = '';
    try {
      var a = new Uint8Array(5); crypto.getRandomValues(a);
      for (var i = 0; i < a.length; i++) s += ('0' + a[i].toString(16)).slice(-2);
    } catch (err) { s = String(Date.now().toString(36)) + Math.random().toString(36).slice(2, 6); }
    return s;
  }
  function hidden(form, name, value) {
    var el = form.querySelector('input[name="' + name + '"]');
    if (!el) { el = document.createElement('input'); el.type = 'hidden'; el.name = name; form.appendChild(el); }
    el.value = value;
  }

  // Google's click id lands on the landing page, which is usually not the
  // page the form sits on. Remember it for the session so a lead can still
  // be attributed to a campaign two clicks later.
  function remember() {
    try {
      var p = new URLSearchParams(location.search);
      ['gclid', 'utm_source', 'utm_campaign'].forEach(function (k) {
        var v = p.get(k);
        if (v) sessionStorage.setItem('bl_' + k, v.slice(0, 200));
      });
      if (!sessionStorage.getItem('bl_ref') && document.referrer &&
          document.referrer.indexOf(location.host) === -1) {
        sessionStorage.setItem('bl_ref', document.referrer.slice(0, 300));
      }
    } catch (err) {}
  }
  function recall(k) { try { return sessionStorage.getItem('bl_' + k) || ''; } catch (err) { return ''; } }

  function toPortal(form) {
    try {
      if (!navigator.sendBeacon) return;
      var out = {
        source_page: location.pathname,
        gclid: recall('gclid'),
        utm_source: recall('utm_source'),
        utm_campaign: recall('utm_campaign'),
        referrer: recall('ref')
      };
      var fields = form.querySelectorAll('input[name], textarea[name], select[name]');
      for (var i = 0; i < fields.length; i++) {
        var nm = fields[i].name;
        if (!nm || nm.charAt(0) === '_') continue;     // FormSubmit's own controls
        if (fields[i].type === 'checkbox' && !fields[i].checked) continue;
        out[nm] = String(fields[i].value || '').slice(0, 4000);
      }
      // text/plain keeps this a simple cross-origin request: no preflight,
      // which sendBeacon could not satisfy anyway.
      navigator.sendBeacon(PORTAL, new Blob([JSON.stringify(out)], { type: 'text/plain;charset=UTF-8' }));
    } catch (err) {
      // Swallowed on purpose. The email is the lead's real path.
    }
  }

  function onSubmit(e) {
    var form = e.target;
    var btn = form.querySelector('[type="submit"]');
    var honey = form.querySelector('[name="_honey"]');
    if (honey && honey.value) { e.preventDefault(); return; }

    // Nothing visibly happens while the cross-origin post is in flight, so
    // people press again. On 2026-11-25 one enquiry arrived ten times from
    // /contact. Lock the form after the first genuine submit: it stops the
    // duplicates and, more importantly, it tells the visitor the press
    // registered instead of leaving them guessing on a page ads paid for.
    if (form.dataset.sent) { e.preventDefault(); return; }

    if (Date.now() - opened < MIN_MS) {
      e.preventDefault();
      if (btn) { btn.textContent = 'One moment, then press again →'; }
      return;
    }

    form.dataset.sent = '1';
    var ref = makeRef();
    hidden(form, 'ref', ref);
    hidden(form, '_webhook', HOOK);
    if (btn) {
      btn.textContent = 'Sending…';
      btn.setAttribute('aria-busy', 'true');
      // Disabled after the event, never during it: a disabled submit button
      // is not a successful control and the browser would drop its value.
      setTimeout(function () { btn.disabled = true; }, 0);
    }
    form.action = ENDPOINT;
    try { localStorage.setItem('bl_quote_sent', String(Date.now())); } catch (err) {}
    toPortal(form);
  }

  remember();
  var forms = document.querySelectorAll('form[data-guard]');
  for (var i = 0; i < forms.length; i++) forms[i].addEventListener('submit', onSubmit);
})();
