window.RefugeSite = window.RefugeSite || {};

window.RefugeSite.brandMark = function () {
  return '<svg class="brand__mark" viewBox="0 0 28 28" fill="none" aria-hidden="true"><path d="M14 3C8.477 3 4 7.477 4 13v11h20V13C24 7.477 19.523 3 14 3Z" stroke="currentColor" stroke-width="1.6"/><path d="M14 8.5V24M9.5 16.5c0-3 2-5 4.5-5s4.5 2 4.5 5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><circle cx="14" cy="6.2" r="1.2" fill="#D98245"/></svg>';
};

window.RefugeSite.renderNavigation = function () {
  var currentPage = document.body.dataset.page;
  var links = [
    { label: "Home", href: "index.html", page: "home" },
    { label: "About", href: "about.html", page: "about" },
    { label: "Gatherings", href: "gatherings.html", page: "gatherings" },
    { label: "Resources", href: "resources.html", page: "resources" },
    { label: "Get Involved", href: "get-involved.html", page: "get-involved" },
    { label: "Visit", href: "visit.html", page: "visit" }
  ];
  var navigationLinks = links.map(function (link) {
    var current = link.page === currentPage ? ' aria-current="page"' : "";
    return '<a href="' + link.href + '"' + current + ">" + link.label + "</a>";
  }).join("");
  var mount = document.querySelector("[data-site-header]");

  if (!mount) {
    throw new Error("Missing shared site header mount.");
  }

  mount.innerHTML =
    '<div class="container site-header__inner">' +
      '<a class="brand" href="index.html" aria-label="Refuge City Church home">' +
        window.RefugeSite.brandMark() +
        '<span class="brand__name">Refuge City Church</span>' +
      '</a>' +
      '<nav class="primary-nav" id="primary-navigation" aria-label="Primary navigation">' + navigationLinks + '</nav>' +
      '<a class="button button--light site-header__visit" href="visit.html">Plan Your Visit</a>' +
      '<button class="menu-toggle" type="button" aria-label="Open navigation menu" aria-expanded="false" aria-controls="primary-navigation">' +
        '<span class="menu-toggle__lines" aria-hidden="true"></span>' +
      '</button>' +
    '</div>';
};