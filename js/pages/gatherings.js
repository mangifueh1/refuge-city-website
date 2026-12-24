window.RefugeSite = window.RefugeSite || {};

window.RefugeSite.initializeGatherings = function () {
  var modal = document.getElementById("event-modal");
  var modalTitle = document.getElementById("event-modal-title");
  var modalDate = document.getElementById("event-modal-date");
  var modalDesc = document.getElementById("event-modal-desc");
  var modalLocation = document.getElementById("event-modal-location");
  var closeButton = document.getElementById("event-modal-close");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.querySelectorAll(".event-view").forEach(function (button) {
    button.addEventListener("click", function () {
      modalTitle.textContent = button.dataset.eventTitle;
      modalDate.textContent = button.dataset.eventDate;
      modalDesc.textContent = button.dataset.eventDesc;
      modalLocation.textContent = button.dataset.eventLocation;
      if (typeof modal.showModal === "function") {
        modal.showModal();
      } else {
        modal.setAttribute("open", "");
      }
    });
  });

  function closeModal() {
    if (typeof modal.close === "function") {
      modal.close();
    } else {
      modal.removeAttribute("open");
    }
  }

  closeButton.addEventListener("click", closeModal);
  modal.addEventListener("click", function (event) {
    if (event.target === modal) {
      closeModal();
    }
  });

  var heroImage = document.querySelector(".gatherings-hero__image");
  var heroContent = document.querySelector(".gatherings-hero__content");
  var ticking = false;

  function updateScrollEffects() {
    var y = window.scrollY;
    if (!reduceMotion && y < 900) {
      heroImage.style.transform = "scale(" + (1 + Math.min(y / 9000, 0.05)) + ")";
      heroContent.style.transform = "translateY(" + (y * -0.08) + "px)";
      heroContent.style.opacity = String(Math.max(0.35, 1 - y / 700));
    }
    ticking = false;
  }

  window.addEventListener("scroll", function () {
    if (!ticking) {
      window.requestAnimationFrame(updateScrollEffects);
      ticking = true;
    }
  }, { passive: true });

  if (reduceMotion || !("IntersectionObserver" in window)) {
    document.querySelectorAll(".gather-reveal").forEach(function (element) {
      element.classList.add("is-visible");
    });
    return;
  }

  var observer = new IntersectionObserver(function (entries, activeObserver) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        activeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });

  document.querySelectorAll(".gather-reveal").forEach(function (element, index) {
    element.style.transitionDelay = String(Math.min((index % 4) * 70, 210)) + "ms";
    observer.observe(element);
  });
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", window.RefugeSite.initializeGatherings, { once: true });
} else {
  window.RefugeSite.initializeGatherings();
}