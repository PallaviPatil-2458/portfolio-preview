// ---------- 1. FEATURED PROJECTS (Top 5) ----------
const featuredGrid = document.getElementById('featured-grid');
if (featuredGrid) {
  featuredGrid.innerHTML = FEATURED_PROJECTS.map(p => `
    <article class="project-card">
      <div class="project-card__image"${p.ar ? ` style="aspect-ratio:${p.ar}"` : ""}>
        <img src="${p.image}" alt="${p.title}" loading="lazy" decoding="async" onerror="this.style.background='#f2eaf5';this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22100%25%22 height=%22100%25%22%3E%3Crect width=%22100%25%22 height=%22100%25%22 fill=%22%23f2eaf5%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 font-family=%22sans-serif%22 font-size=%2216%22 fill=%22%239e84c8%22 text-anchor=%22middle%22 dominant-baseline=%22middle%22%3EImage Coming Soon%3C/text%3E%3C/svg%3E'">
      </div>
      <div class="project-card__body">
        <span class="project-card__category">${p.category}</span>
        <h3 class="project-card__title">${p.title}</h3>
        <p class="project-card__desc">${p.description}</p>
        <ul class="tags">${p.tags.map(t => `<li>${t}</li>`).join('')}</ul>
        <a href="${p.link}" class="project-card__link">View Case Study →</a>
      </div>
    </article>
  `).join('');
}

// ---------- 2. EXPERIENCE ----------
const expGrid = document.getElementById('exp-grid');
if (expGrid) {
  expGrid.innerHTML = EXPERIENCE.map(job => `
    <div class="exp-card">
      <div class="exp-card__head">
        <div>
          <h3 class="exp-card__title">${job.title}</h3>
          <span class="exp-card__company">${job.company}</span>
        </div>
        <span class="exp-card__date">${job.date}</span>
      </div>
      <ul class="exp-card__bullets">${job.bullets.map(b => `<li>${b}</li>`).join('')}</ul>
    </div>
  `).join('');
}

// ---------- 3. SKILLS & TABS ----------
const skillTemplate = (s) => `
  <div class="skill" data-pct="${s.pct}">
    <div class="skill__head"><span>${s.name}</span><span>${s.pct}%</span></div>
    <div class="skill__track"><div class="skill__bar"></div></div>
  </div>
`;
const skillsDesignEl = document.getElementById('skills-grid-design');
if (skillsDesignEl) {
  skillsDesignEl.innerHTML = SKILLS_DESIGN.map(skillTemplate).join('');
  document.getElementById('skills-grid-research').innerHTML = SKILLS_RESEARCH.map(skillTemplate).join('');
  document.getElementById('tool-groups').innerHTML = TOOL_GROUPS.map(g => `
    <div class="tool-group" style="margin-bottom: 2rem;">
      <h4 style="font-size:0.85rem; text-transform:uppercase; letter-spacing:0.1em; color:var(--text-soft); margin-bottom:0.75rem; font-weight:700;">${g.label}</h4>
      <ul style="display:flex; flex-wrap:wrap; gap:0.5rem;">
        ${g.items.map(i => `<li style="font-size:0.9rem; font-weight:600; padding:0.5rem 1rem; background:#f2eaf5; border-radius:8px; color:var(--text-main);">${i}</li>`).join('')}
      </ul>
    </div>
  `).join('');
}

const tabs = document.querySelectorAll('.skills-tab');
const contents = document.querySelectorAll('.skills-content');
tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    contents.forEach(c => c.style.display = 'none');
    tab.classList.add('active');
    document.getElementById(tab.dataset.target).style.display = 'block';
    document.querySelectorAll('.skill').forEach(el => {
      const bar = el.querySelector('.skill__bar');
      if (bar && bar.style.width === '') bar.style.width = el.dataset.pct + '%';
    });
  });
});

// ---------- 4. CERTS & STATS ----------
const certsGrid = document.getElementById('certs-grid');
if (certsGrid) {
  certsGrid.innerHTML = CERTS.map(c => `
    <div class="cert-card">
      <div class="cert-card__issuer">${c.issuer}</div>
      <div class="cert-card__title">${c.title}</div>
      <div class="cert-card__meta">${c.meta}</div>
    </div>
  `).join('');
}

const statsGrid = document.getElementById('stats-grid');
if (statsGrid) {
  statsGrid.innerHTML = STATS.map(s => `
    <div class="stat-large">
      <span class="stat-large__num">${s.num}</span>
      <span class="stat-large__label">${s.label}</span>
      <span class="stat-large__desc">${s.desc}</span>
    </div>
  `).join('');
}

const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();