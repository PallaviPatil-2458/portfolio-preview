const allProjectsGrid = document.getElementById('all-projects-grid');
const filterBtns = document.querySelectorAll('.filter-btn');

// Combine FEATURED_PROJECTS and OTHER_PROJECTS into one list
const ALL_PROJECTS_COMBINED = [...FEATURED_PROJECTS, ...OTHER_PROJECTS];

function renderAllProjects(filter = 'all') {
  // Filter the combined array based on the selected category
  const filtered = filter === 'all' 
    ? ALL_PROJECTS_COMBINED 
    : ALL_PROJECTS_COMBINED.filter(p => p.category === filter);

  allProjectsGrid.innerHTML = filtered.map(p => `
    <a href="case-study.html?id=${p.id}" class="gallery-card">
      <div class="gallery-card__image">
        <img src="${p.image}" alt="${p.title}" loading="lazy" decoding="async" onerror="this.style.background='#f2eaf5';this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22100%25%22 height=%22100%25%22%3E%3Crect width=%22100%25%22 height=%22100%25%22 fill=%22%23f2eaf5%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 font-family=%22sans-serif%22 font-size=%2214%22 fill=%22%239e84c8%22 text-anchor=%22middle%22 dominant-baseline=%22middle%22%3ENo Image%3C/text%3E%3C/svg%3E'">
      </div>
      <div class="gallery-card__body">
        <span class="gallery-card__category">${p.category}</span>
        <h3 class="gallery-card__title">${p.title}</h3>
      </div>
    </a>
  `).join('');
}

// Initial render
renderAllProjects();

// Handle Filter Clicks
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderAllProjects(btn.dataset.filter);
  });
});

// Set Footer Year
document.getElementById('year').textContent = new Date().getFullYear();