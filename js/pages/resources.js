window.RefugeSite = window.RefugeSite || {};

window.RefugeSite.initializeResources = function () {
  var searchInput = document.querySelector("#resource-search");
  var filterButtons = document.querySelectorAll(".resources-filter");
  var statusTitle = document.querySelector("#resource-status-title");
  var statusMessage = document.querySelector("#resource-status");

  if (!searchInput || filterButtons.length === 0 || !statusTitle || !statusMessage) {
    throw new Error("Missing Resources library controls.");
  }

  var activeFilter = "all";

  function updateEmptyState() {
    var query = searchInput.value.trim();
    var activeButton = document.querySelector(".resources-filter.is-active");
    var category = activeButton ? activeButton.textContent.trim() : "All";

    if (query) {
      statusTitle.textContent = "No messages match your search";
      statusMessage.textContent = 'The online message library is not available yet, so "' + query + '" has no results.';
      return;
    }

    if (activeFilter !== "all") {
      statusTitle.textContent = "No " + category + " messages to browse just yet";
      statusMessage.textContent = "There are no published messages in this category yet. Join us at a Sunday gathering to hear teaching in person.";
      return;
    }

    statusTitle.textContent = "No messages to browse just yet";
    statusMessage.textContent = "The online message library is being prepared. Join us at a Sunday gathering to hear teaching in person.";
  }

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      activeFilter = button.getAttribute("data-filter") || "all";
      filterButtons.forEach(function (filterButton) {
        var isActive = filterButton === button;
        filterButton.classList.toggle("is-active", isActive);
        filterButton.setAttribute("aria-pressed", String(isActive));
      });
      updateEmptyState();
    });
  });

  searchInput.addEventListener("input", updateEmptyState);
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", window.RefugeSite.initializeResources, { once: true });
} else {
  window.RefugeSite.initializeResources();
}