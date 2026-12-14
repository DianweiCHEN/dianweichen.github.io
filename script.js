(function () {
  /* ---------- Tab switching ---------- */
  var navLinks = document.querySelectorAll('.nav-link[data-tab]');
  var panels = document.querySelectorAll('.panel');

  function setActiveTab(tabId) {
    navLinks.forEach(function (link) {
      var active = link.getAttribute('data-tab') === tabId;
      link.classList.toggle('active', active);
      link.setAttribute('aria-selected', active);
    });
    panels.forEach(function (panel) {
      var active = panel.id === 'panel-' + tabId;
      panel.classList.toggle('active', active);
      panel.hidden = !active;
    });
    window.scrollTo(0, 0);
  }

  document.querySelectorAll('[data-tab]').forEach(function (el) {
    el.addEventListener('click', function (e) {
      e.preventDefault();
      var tab = el.getAttribute('data-tab');
      if (tab) setActiveTab(tab);
    });
  });

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById('footer-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
