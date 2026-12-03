(function () {
  var nav = document.getElementById("site-nav");
  var toggle = document.querySelector(".nav-toggle");
  var form = document.getElementById("contact-form");
  var statusEl = document.getElementById("form-status");

  function setNav(open) {
    if (!nav || !toggle) return;
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setNav(toggle.getAttribute("aria-expanded") !== "true");
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setNav(false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") setNav(false);
    });
  }

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!statusEl) return;
      statusEl.textContent =
        "Nothing was sent. This form is not connected yet. Please use the phone or email above once they are posted.";
      statusEl.classList.add("is-visible");
    });
  }
  // Before-and-after light-switch divider. Moves only when the visitor moves it.
  var stage = document.getElementById("switch-stage");
  var range = document.getElementById("switch-range");

  // Near either edge, snap fully to that edge so a thin leftover strip
  // cannot slice through "Your Shop" or the After label.
  // Left zone runs through the end of "Your Shop" on a phone (about 36% across).
  // Right zone starts before the After label on a phone (label begins about 78% across).
  var EDGE_LEFT = 37;
  var EDGE_RIGHT = 24;

  function visualPos(pos) {
    if (pos <= EDGE_LEFT) return 0;
    if (pos >= 100 - EDGE_RIGHT) return 100;
    return pos;
  }

  function setSplit() {
    if (!stage || !range) return;
    var pos = Number(range.value);
    var visual = visualPos(pos);
    stage.style.setProperty("--pos", visual + "%");
    stage.classList.toggle("is-lit", visual < 50);
    stage.classList.toggle("is-start", visual === 0);
    stage.classList.toggle("is-end", visual === 100);
    var after = 100 - visual;
    range.setAttribute(
      "aria-valuetext",
      visual === 0
        ? "Showing the corrected listing"
        : visual === 100
          ? "Showing the closed listing"
          : visual === 50
            ? "Divider in the middle: half before, half after"
            : visual + "% before, " + after + "% after"
    );
  }

  if (stage && range) {
    range.addEventListener("input", setSplit);
    range.addEventListener("keydown", function (event) {
      var pos = Number(range.value);
      var forward = event.key === "ArrowRight" || event.key === "ArrowUp";
      var back = event.key === "ArrowLeft" || event.key === "ArrowDown";
      if (forward && pos <= EDGE_LEFT) {
        event.preventDefault();
        range.value = String(EDGE_LEFT + 1);
        setSplit();
      } else if (back && pos >= 100 - EDGE_RIGHT) {
        event.preventDefault();
        range.value = String(100 - EDGE_RIGHT - 1);
        setSplit();
      }
    });
    setSplit();
  }

  // Subtle scroll reveal for the service cards, skipped for reduced motion.
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var cards = document.querySelectorAll(".service");
  if (!reduce && "IntersectionObserver" in window && cards.length) {
    document.documentElement.classList.add("reveal-ready");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          var t = entry.target;
          setTimeout(function () { t.style.transitionDelay = ""; }, 900);
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.15 });
    cards.forEach(function (card, i) {
      card.classList.add("reveal");
      card.style.transitionDelay = (i % 2) * 80 + "ms";
      io.observe(card);
    });
  }
})();
