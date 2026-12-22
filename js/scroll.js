// ---------- 1. Skill bars animate ----------
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const pct = entry.target.dataset.pct;
      const bar = entry.target.querySelector('.skill__bar');
      if (bar) bar.style.width = pct + '%';
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

function triggerSkillBars() {
  document.querySelectorAll('.skill').forEach(el => {
    const bar = el.querySelector('.skill__bar');
    // Only re-animate if the bar is currently empty
    if (bar && bar.style.width === '') {
      skillObserver.observe(el);
    }
  });
}
triggerSkillBars(); // Initial load

// Listen for tab changes to re-trigger animations
window.addEventListener('scroll', triggerSkillBars); // Fallback