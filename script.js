// Parking & Go — small enhancements (page works fully without JS)
(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js");

  var reduceMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Staggered entrance
  var items = document.querySelectorAll(".reveal");
  function reveal() {
    items.forEach(function (el, i) {
      setTimeout(function () { el.classList.add("is-visible"); }, reduceMotion ? 0 : 90 * i);
    });
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", reveal);
  } else {
    reveal();
  }

  // Tap ripple on buttons (navigation is untouched)
  if (!reduceMotion) {
    document.querySelectorAll(".btn").forEach(function (btn) {
      btn.addEventListener("pointerdown", function (e) {
        var rect = btn.getBoundingClientRect();
        var size = Math.max(rect.width, rect.height) * 2;
        var dot = document.createElement("span");
        dot.className = "ripple";
        dot.style.width = dot.style.height = size + "px";
        dot.style.left = (e.clientX - rect.left - size / 2) + "px";
        dot.style.top = (e.clientY - rect.top - size / 2) + "px";
        btn.appendChild(dot);
        dot.addEventListener("animationend", function () { dot.remove(); });
      });
    });
  }
})();
