// Theme overlay: scroll-reveal animations + stagger. Presentation only.
// Content is visible by default; each block animates in the moment it
// approaches the viewport, so nothing can ever sit blank.
(function () {
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  if (!location.hash) { try { window.scrollTo(0, 0); } catch (e) {} }
  // preview hook: index.html?menu=1 opens the floating menu (for testing)
  if (document.querySelector('.nav') && /\bmenu=1\b/.test(location.search)) {
    document.querySelector('.nav').classList.add('open');
  }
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
  if (reduced || !('IntersectionObserver' in window)) return;
  var all = Array.prototype.slice.call(document.querySelectorAll('*'));
  var groups = {};
  var vh = window.innerHeight;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target;
      if (el.dataset.shown) return;
      el.dataset.shown = '1';
      var p = el.parentNode;
      var key = p ? all.indexOf(p) : -1;
      var n = groups[key] || 0;
      groups[key] = n + 1;
      el.style.setProperty('--d', Math.min(n * 0.07, 0.35).toFixed(2) + 's');
      el.classList.add('reveal', 'in');
      io.unobserve(el);
    });
  }, { threshold: 0.01, rootMargin: '0px 0px 18% 0px' });
  els.forEach(function (el) { io.observe(el); });
})();

  // hash links: re-anchor once images finish loading, because late-loading
  // project images shift the layout after the browser's first jump
  var anchorActive = false;
  function settleHash() {
    if (!location.hash) return;
    var t = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    anchorActive = !!t;
    if (t) t.scrollIntoView({ block: 'start' });
    // drop the hash afterwards so a refresh always starts at the top
    if (history.replaceState) history.replaceState(null, '', location.pathname + location.search);
  }
  // lazy images loading during the jump shift the layout; re-anchor on each
  function bindImageReanchor() {
    document.querySelectorAll('img[loading="lazy"]').forEach(function (img) {
      img.addEventListener('load', function () { if (anchorActive) settleHash(); });
      img.addEventListener('error', function () { if (anchorActive) settleHash(); });
    });
  }
  ['wheel', 'touchstart', 'keydown'].forEach(function (ev) {
    window.addEventListener(ev, function () { anchorActive = false; }, { passive: true });
  });
  window.addEventListener('load', function () {
    var hadHash = !!location.hash;
    bindImageReanchor();
    settleHash();
    if (!hadHash) window.scrollTo(0, 0);
  });
  window.addEventListener('hashchange', settleHash);
  bindImageReanchor();

  // debug hook: index.html?debug=1 shows overflowing elements (for testing)
  if (/\bdebug=1\b/.test(location.search)) {
    var badge = document.createElement('div');
    badge.style.cssText = 'position:fixed;left:6px;bottom:6px;z-index:99999;background:#111;color:#fff;font:11px monospace;padding:6px 8px;border-radius:8px;max-width:94vw;max-height:55vh;overflow:auto;white-space:pre-wrap;';
    document.body.appendChild(badge);
    function dbg() {
      var de = document.documentElement, out = ['scrollW ' + de.scrollWidth + '  innerW ' + window.innerWidth];
      document.querySelectorAll('body *').forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.width > window.innerWidth + 2 || r.right > window.innerWidth + 2 || r.left < -2) {
          var c = (typeof el.className === 'string' ? el.className : '').split(' ').slice(0, 2).join('.');
          out.push(el.tagName.toLowerCase() + (c ? '.' + c : '') + ' L' + Math.round(r.left) + ' R' + Math.round(r.right));
        }
      });
      badge.textContent = out.join('\n');
    }
    window.addEventListener('load', function () { dbg(); setTimeout(dbg, 1500); });
    setTimeout(dbg, 400);
  }
