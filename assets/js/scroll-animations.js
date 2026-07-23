/* ============================================================
   GBCAM SARL — scroll-animations.js
   Apparitions au scroll (Intersection Observer), compteurs
   animés, révélation de la chaîne de valeur.
   ============================================================ */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---- Apparition générique au scroll ----
  var revealEls = document.querySelectorAll("[data-reveal]");
  if (reduceMotion) {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  } else if ("IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry, i) {
          if (entry.isIntersecting) {
            var delay = entry.target.dataset.revealDelay || i * 90;
            setTimeout(function () {
              entry.target.classList.add("is-visible");
            }, delay);
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  // ---- Chaîne de valeur : révélation de la ligne + étapes ----
  var chain = document.querySelector(".chain");
  if (chain) {
    if (reduceMotion || !("IntersectionObserver" in window)) {
      chain.classList.add("is-visible");
    } else {
      var chainObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              chain.classList.add("is-visible");
              chainObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.3 }
      );
      chainObserver.observe(chain);
    }
  }

  // ---- Compteurs animés ----
  var counters = document.querySelectorAll("[data-counter]");
  function animateCounter(el) {
    var target = parseInt(el.getAttribute("data-counter"), 10);
    if (isNaN(target)) return; // Valeurs "À DÉFINIR" non numériques : ignorées
    var suffix = el.getAttribute("data-counter-suffix") || "";
    var duration = 1600;
    var startTime = null;

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
      el.textContent = Math.floor(eased * target) + suffix;
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        el.textContent = target + suffix;
      }
    }
    window.requestAnimationFrame(step);
  }

  if (counters.length) {
    if (reduceMotion || !("IntersectionObserver" in window)) {
      counters.forEach(function (el) {
        var target = parseInt(el.getAttribute("data-counter"), 10);
        if (!isNaN(target)) el.textContent = target + (el.getAttribute("data-counter-suffix") || "");
      });
    } else {
      var counterObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              animateCounter(entry.target);
              counterObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.5 }
      );
      counters.forEach(function (el) { counterObserver.observe(el); });
    }
  }
})();
