/*
  GA4 for Friends of Emily Kane
  Property: "Emily Kane for City Council - Website" (account: Friends of Emily Kane)
  Measurement ID: G-EWTFF5LLGT

  Campaign events (mark them as Key events in GA4 Admin > Events):
    donate_click      any element with data-track="donate"   (param: amount)
    volunteer_signup  the #join signup form submit
    outbound_actblue  any click to an actblue.com link
*/
(function () {
  var GA_ID = "G-EWTFF5LLGT";

  // Skip local previews so test traffic stays out of reports.
  var host = location.hostname;
  var isLocal = host === "localhost" || host === "127.0.0.1" || host === "" || host.endsWith(".local");
  var debug = /[?&]ga_debug=1/.test(location.search);

  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  window.gtag = gtag;

  if (isLocal && !debug) {
    window.gtag = function () { console.info("[ga4 skipped on localhost]", arguments[1], arguments[2] || ""); };
    gtag = window.gtag;
  } else {
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
    document.head.appendChild(s);
    gtag("js", new Date());
    gtag("config", GA_ID, debug ? { debug_mode: true } : {});
  }

  document.addEventListener("click", function (e) {
    var el = e.target.closest("a, button");
    if (!el) return;

    if (el.dataset.track === "donate") {
      gtag("event", "donate_click", { amount: el.dataset.amount || "other", location: el.dataset.location || "" });
    }

    if (el.href && /(^|\.)actblue\.com$/.test(new URL(el.href, location.href).hostname)) {
      gtag("event", "outbound_actblue", { link_url: el.href });
    }
  });

  document.addEventListener("submit", function (e) {
    if (e.target.matches("[data-track='volunteer']")) {
      gtag("event", "volunteer_signup", { form: "join" });
    }
  });
})();
