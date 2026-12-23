// Theme overlay: scroll-reveal animations + stagger. Presentation only.
(function () {
  var selectors = [
    '.hero__photo', '.hero__title', '.hero__subtitle', '.hero__actions',
    '.stat-card', '.section-label', '.section-title', '.philosophy-quote',
    '.philosophy-text', '.trait-box', '.project-card', '.gallery-card',
    '.cert-card', '.skills-card', '.exp-card', '.experience-item',
    '.cs-section', '.cs-card'
  ];
  var els = document.querySelectorAll(selectors.join(','));
  if (!els.length) return;
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || !('IntersectionObserver' in window)) return; // keep everything visible
  var all = Array.prototype.slice.call(document.querySelectorAll('*'));
  var groups = {};
  els.forEach(function (el) {
    el.classList.add('reveal');
    var p = el.parentNode;
    var key = p ? all.indexOf(p) : -1;
    var n = groups[key] || 0;
    groups[key] = n + 1;
    el.style.setProperty('--d', Math.min(n * 0.07, 0.35).toFixed(2) + 's');
  });
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.05, rootMargin: '0px 0px 12% 0px' });
  els.forEach(function (el) { io.observe(el); });
  // reveal everything already on screen right away
  setTimeout(function () {
    var vh = window.innerHeight;
    els.forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < vh) el.classList.add('in');
    });
  }, 250);
  // safety net: nothing ever stays hidden
  setTimeout(function () {
    els.forEach(function (el) { el.classList.add('in'); });
  }, 2500);
})();
