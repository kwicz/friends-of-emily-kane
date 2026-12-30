/*
  Until generated art is saved into /images, any <img data-slot="..."> whose file
  is missing gets a poster-style placeholder showing the filename it expects.
  Drop the real file in with the same name and the placeholder disappears.
*/
(function () {
  var CAMPER = { sky: "#EAF3F2", glacier: "#64A7A3", lake: "#0D90D9", summit: "#031E42", pine: "#848558", sun: "#EAE078", ember: "#E38426" };
  var P = { sky: "#EEF4F8", glacier: "#85B6C5", lake: "#2F6E9E", summit: "#34506F", pine: "#3F6B5C", sun: "#F7CD6B", ember: "#C44B20" };

  if (document.documentElement.getAttribute("data-palette") === "camper") P = CAMPER;

  function scene(label) {
    var svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000" preserveAspectRatio="xMidYMid slice">' +
      '<rect width="800" height="1000" fill="' + P.sky + '"/>' +
      '<rect y="0" width="800" height="420" fill="' + P.sun + '" opacity=".55"/>' +
      '<circle cx="560" cy="360" r="120" fill="' + P.sun + '"/>' +
      '<path d="M0 560 L140 380 L260 500 L400 300 L540 470 L660 360 L800 520 V1000 H0Z" fill="' + P.glacier + '"/>' +
      '<path d="M0 680 L180 520 L320 640 L480 500 L640 640 L800 560 V1000 H0Z" fill="' + P.lake + '"/>' +
      '<path d="M0 800 Q200 720 400 790 T800 770 V1000 H0Z" fill="' + P.summit + '"/>' +
      '<path d="M0 900 Q260 850 520 900 T800 890 V1000 H0Z" fill="' + P.pine + '"/>' +
      '<rect x="40" y="40" width="720" height="64" fill="#fff" opacity=".85"/>' +
      '<text x="400" y="82" text-anchor="middle" font-family="Saira Semi Condensed, Arial Narrow, sans-serif" font-weight="700" font-size="24" letter-spacing="3" fill="' + P.summit + '">IMAGE SLOT: ' + label.toUpperCase() + '</text>' +
      "</svg>";
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }

  document.querySelectorAll("img[data-slot]").forEach(function (img) {
    function fallback() {
      img.onerror = null;
      img.setAttribute("data-placeholder", "");
      img.src = scene(img.getAttribute("data-slot"));
    }
    img.onerror = fallback;
    if (img.complete && img.naturalWidth === 0) fallback();
  });
})();
