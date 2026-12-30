/*
  Palette switch. Original palette is the default.
  ?palette=camper turns on Option B (Happier Camper); ?palette=original turns it off.
  The choice is remembered in this browser so you can click around the site.
  Load in <head> so the page never flashes the wrong colors.
*/
(function () {
  var KEY = "ek-palette";
  var root = document.documentElement;
  function apply(name) {
    if (name === "camper") root.setAttribute("data-palette", "camper");
    else root.removeAttribute("data-palette");
  }
  var fromUrl = new URLSearchParams(location.search).get("palette");
  try {
    if (fromUrl) localStorage.setItem(KEY, fromUrl);
    apply(fromUrl || localStorage.getItem(KEY));
  } catch (e) {
    apply(fromUrl);
  }
  window.setPalette = function (name) {
    try { localStorage.setItem(KEY, name); } catch (e) {}
    apply(name);
    document.dispatchEvent(new CustomEvent("palettechange", { detail: name }));
  };
})();
