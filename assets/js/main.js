(function () {
  var nav = document.getElementById('mainNav');
  var onScroll = function () {
    nav.classList.toggle('navbar-scrolled', window.scrollY > 8);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  var lightbox = document.getElementById('lightbox');
  var lightboxImg = document.getElementById('lightboxImg');
  var lightboxCaption = document.getElementById('lightboxCaption');
  document.querySelectorAll('[data-lightbox]').forEach(function (el) {
    el.addEventListener('click', function (e) {
      e.preventDefault();
      var img = el.querySelector('img');
      lightboxImg.src = el.getAttribute('data-lightbox') || (img ? img.src : '');
      lightboxCaption.textContent = el.getAttribute('data-lightbox-caption') || (img ? img.alt : '');
      bootstrap.Modal.getOrCreateInstance(lightbox).show();
    });
  });

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
