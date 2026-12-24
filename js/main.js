function initializeSite() {
  window.RefugeSite.renderNavigation();
  window.RefugeSite.renderFooter();

  var header = document.querySelector(".site-header");
  var isTransparentHeaderPage = ["home", "resources", "get-involved", "visit"].includes(document.body.dataset.page);

  function updateHeader() {
    header.classList.toggle("is-scrolled", !isTransparentHeaderPage || window.scrollY > 24);
  }

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });
  window.RefugeSite.initializeMobileMenu();
  window.RefugeSite.initializeAnimations();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeSite, { once: true });
} else {
  initializeSite();
}