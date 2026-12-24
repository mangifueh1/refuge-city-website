window.RefugeSite = window.RefugeSite || {};

window.RefugeSite.initializeAnimations = function () {
  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  var elements = document.querySelectorAll(
    ".welcome__copy, .welcome__image, .service-info__item, .story__image, .story__copy, " +
    ".gathering-card, .featured__panel, .event-card, .closing-invite__content, " +
    ".about-story__image, .about-story__copy, .about-statement__copy, " +
    ".about-beliefs .about-section-intro, .about-beliefs__item, " +
    ".about-leadership__heading > *, .about-leader, " +
    ".about-values .about-section-intro, .about-value, .about-invite__content, " +
    ".resources-featured__media, .resources-featured__copy, .resources-section-heading, " +
    ".resources-empty-state, .resources-audio__media, .resources-audio__copy, " +
    ".resources-reflections__panel, .resources-study__panel, " +
    ".visit-section-heading, .visit-location__details, .visit-location-card, " +
    ".visit-contact__intro, .visit-form, .visit-social__message, " +
    ".visit-invitation__media, .visit-invitation__content"
  );

  var observer = new IntersectionObserver(function (entries, activeObserver) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        activeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  elements.forEach(function (element) {
    element.classList.add("reveal-on-scroll");
    observer.observe(element);
  });
};