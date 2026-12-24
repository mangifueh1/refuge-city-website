window.RefugeSite = window.RefugeSite || {};

window.RefugeSite.renderFooter = function () {
  var mount = document.querySelector("[data-site-footer]");

  if (!mount) {
    throw new Error("Missing shared site footer mount.");
  }

  mount.innerHTML =
    '<div class="container site-footer__grid">' +
      '<div>' +
        '<a class="footer-brand" href="index.html" aria-label="Refuge City Church home">' +
          window.RefugeSite.brandMark() +
          '<span class="footer-brand__name">Refuge City Church</span>' +
        '</a>' +
        '<p class="site-footer__tagline">A Place to Find Hope. A Place to Belong.</p>' +
      '</div>' +
      '<div>' +
        '<h2 class="site-footer__heading">Navigation</h2>' +
        '<nav class="footer-nav" aria-label="Footer navigation">' +
          '<a href="index.html">Home</a><a href="about.html">About</a>' +
          '<a href="gatherings.html">Gatherings</a><a href="resources.html">Resources</a>' +
          '<a href="get-involved.html">Get Involved</a><a href="visit.html">Visit</a>' +
        '</nav>' +
      '</div>' +
      '<div>' +
        '<h2 class="site-footer__heading">Contact &amp; Location</h2>' +
        '<p class="site-footer__placeholder">1420 Cedar Grove Ave<br>Portland, OR 97205</p>' +
        '<a class="site-footer__link" href="mailto:hello@refugecity.org">hello@refugecity.org</a>' +
      '</div>' +
      '<div>' +
        '<h2 class="site-footer__heading">Connect</h2>' +
        '<nav class="footer-nav" aria-label="Social and community links">' +
          '<a href="resources.html">Messages</a>' +
          '<a href="get-involved.html">Community</a>' +
          '<a href="resources.html">Resources</a>' +
        '</nav>' +
      '</div>' +
    '</div>' +
    '<div class="container site-footer__bottom">' +
      '<p>&copy; <span class="copyright-year"></span> Refuge City Church</p>' +
      '<p>A Place to Find Hope. A Place to Belong.</p>' +
    '</div>';

  mount.querySelector(".copyright-year").textContent = String(new Date().getFullYear());
};
