window.RefugeSite = window.RefugeSite || {};

window.RefugeSite.initializeGetInvolved = function () {
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var progress = document.getElementById("involved-progress");
  var heroMedia = document.querySelector(".involved-hero__media");
  var heroContent = document.querySelector(".involved-hero__content");
  var ticking = false;

  function updateScrollEffects() {
    var scrollY = window.scrollY;
    var scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;

    if (!reduceMotion) {
      if (progress) {
        progress.style.transform = "scaleX(" + (scrollableHeight > 0 ? Math.min(scrollY / scrollableHeight, 1) : 0) + ")";
      }

      if (scrollY < window.innerHeight * 1.2) {
        if (heroMedia) {
          heroMedia.style.transform = "translate3d(0, " + (scrollY * 0.18) + "px, 0)";
        }
        if (heroContent) {
          heroContent.style.transform = "translate3d(0, " + (scrollY * -0.1) + "px, 0)";
          heroContent.style.opacity = String(Math.max(0.35, 1 - scrollY / (window.innerHeight * 0.8)));
        }
      }
    }

    ticking = false;
  }

  window.addEventListener("scroll", function () {
    if (!ticking) {
      window.requestAnimationFrame(updateScrollEffects);
      ticking = true;
    }
  }, { passive: true });

  updateScrollEffects();

  var revealElements = document.querySelectorAll(".involved-reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealElements.forEach(function (element) {
      element.classList.add("is-visible");
    });
    return;
  }

  document.documentElement.classList.add("get-involved-motion-ready");
  var observer = new IntersectionObserver(function (entries, activeObserver) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        var delay = entry.target.getAttribute("data-delay");
        if (delay) {
          entry.target.style.transitionDelay = delay + "ms";
        }
        entry.target.classList.add("is-visible");
        activeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -24px 0px" });

  revealElements.forEach(function (element) {
    observer.observe(element);
  });
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", window.RefugeSite.initializeGetInvolved, { once: true });
} else {
  window.RefugeSite.initializeGetInvolved();
}