/* Light theme is the default. The button switches to dark and back.
   The choice is kept in this browser only, and only after you press the button.
   No network requests, no cookies. */
(function () {
  "use strict";
  var key = "mpqr-theme", root = document.documentElement;
  var stored = null;
  try { stored = window.localStorage.getItem(key); } catch (e) { stored = null; }
  if (stored === "dark") root.setAttribute("data-theme", "dark");

  function isDark() { return root.getAttribute("data-theme") === "dark"; }
  function paint() {
    var b = document.getElementById("theme-toggle"), l = document.getElementById("theme-label");
    if (!b || !l) return;
    b.setAttribute("aria-pressed", isDark() ? "true" : "false");
    l.textContent = isDark() ? "Switch to light theme" : "Switch to dark theme";
  }
  document.addEventListener("DOMContentLoaded", function () {
    var b = document.getElementById("theme-toggle");
    if (!b) return;
    b.hidden = false;
    paint();
    b.addEventListener("click", function () {
      if (isDark()) root.removeAttribute("data-theme"); else root.setAttribute("data-theme", "dark");
      try { window.localStorage.setItem(key, isDark() ? "dark" : "light"); } catch (e) { /* storage may be unavailable */ }
      paint();
    });
  });
})();
