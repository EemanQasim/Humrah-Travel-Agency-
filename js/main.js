document.addEventListener('DOMContentLoaded', function () {

  /* ---------- Mobile nav toggle ---------- */
  var navToggle = document.querySelector('.nav-toggle');
  var navLinks = document.querySelector('.nav-links');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      var isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }

  /* ---------- Destinations filter ---------- */
  var filterBar = document.querySelector('.filter-bar');
  var destCards = document.querySelectorAll('.dest-card');

  if (filterBar && destCards.length) {
    filterBar.addEventListener('click', function (event) {
      var button = event.target.closest('button[data-filter]');
      if (!button) return;

      // toggle active state on filter buttons
      filterBar.querySelectorAll('button').forEach(function (btn) {
        btn.classList.remove('active');
      });
      button.classList.add('active');

      var filter = button.getAttribute('data-filter');

      destCards.forEach(function (card) {
        var region = card.getAttribute('data-region');
        var matches = filter === 'all' || region === filter;
        card.style.display = matches ? '' : 'none';
      });
    });
  }

});
