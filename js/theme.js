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
  if (reduced || !('IntersectionObserver' in window)) {
    els.forEach(function (el) { el.classList.add('in'); });
    return;
  }
  // stagger siblings that share a parent
  var groups = {};
  els.forEach(function (el) {
    el.classList.add('reveal');
    var p = el.parentNode;
    var key = p ? Array.prototype.indexOf.call(document.querySelectorAll('*'), p) : -1;
    groups[key] = (groups[key] || 0);
    el.style.setProperty('--d', (groups[key]++ * 0.08).toFixed(2) + 's');
  });
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  els.forEach(function (el) { io.observe(el); });
})();
