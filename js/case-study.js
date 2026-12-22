const urlParams = new URLSearchParams(window.location.search);
const projectId = urlParams.get('id') || "spotify-redesign";
const allProjects = [...FEATURED_PROJECTS, ...OTHER_PROJECTS];
const project = allProjects.find(p => p.id === projectId);

if (!project) {
  document.getElementById('case-study-content').innerHTML = `<h1 class="hero__title">Project not found.</h1><a href="projects.html" class="btn btn--gradient" style="margin-top:2rem;">Back to Projects</a>`;
} else {
  
  let contentHtml = '';

  // --- ARTICLE / DESIGN SYSTEM LAYOUT ---
  if (project.isArticle && project.articles) {
    let articlesHtml = project.articles.map((article, index) => {
      const rowClass = index % 2 === 0 ? "article-row" : "article-row article-row--reverse";
      return `
        <div class="${rowClass}">
          <div class="article-row__image"><img src="${article.image}" alt="${article.title}" onerror="this.style.background='#f2eaf5';"></div>
          <div class="article-row__content">
            <span class="article-row__author">Source: ${article.author}</span>
            <h2 class="article-row__title">${article.title}</h2>
            <div class="article-row__block"><h3>Overview</h3><p>${article.overview}</p></div>
            <div class="article-row__block"><h3>The Problem</h3><p>${article.problem}</p></div>
            <div class="article-row__block"><h3>The Solution</h3><p>${article.solution}</p></div>
          </div>
        </div>
      `;
    }).join('');

    contentHtml = `
      <header class="cs-header">
        <a href="projects.html" class="cs-back-link">← Back to Work</a>
        <h1 class="cs-title">${project.title}</h1>
        <p class="cs-subtitle">${project.description}</p>
        <div class="cs-stats-row" style="margin-top: 3rem;">
          <div class="cs-stat-box" style="border-top-color: var(--accent-blue);"><span class="cs-stat-label">Role</span><span class="cs-stat-value">System Architect</span></div>
          <div class="cs-stat-box" style="border-top-color: var(--accent-pink);"><span class="cs-stat-label">Category</span><span class="cs-stat-value">UI Components</span></div>
          <div class="cs-stat-box" style="border-top-color: var(--accent-purple);"><span class="cs-stat-label">Duration</span><span class="cs-stat-value">4 Weeks</span></div>
          <div class="cs-stat-box" style="border-top-color: var(--accent-blue);"><span class="cs-stat-label">Year</span><span class="cs-stat-value">2024</span></div>
          <div class="cs-stat-box" style="border-top-color: var(--accent-pink);"><span class="cs-stat-label">Tools</span><span class="cs-stat-value">Figma</span></div>
        </div>
      </header>
      <div class="article-container">${articlesHtml}</div>
    `;
  } 
  // --- STANDARD CASE STUDY LAYOUT ---
  else {
    
    // 1. Logo Section
    let logoHtml = '';
    if (project.logo) {
      logoHtml = `
        <section class="cs-section">
          <h2 class="cs-section-label">Brand Identity</h2>
          <div class="cs-logo-container">
            <div class="cs-logo-image-wrap">
              <img src="${project.logo}" alt="${project.title} Logo" class="cs-logo-img">
            </div>
            ${project.logoDescription ? `<p class="cs-logo-desc">${project.logoDescription}</p>` : ''}
          </div>
        </section>
      `;
    }

    // 2. Website Mockups (2-Column Grid)
    let websiteMockupsHtml = '';
    if (project.websiteMockups && project.websiteMockups.length > 0) {
      websiteMockupsHtml = `
        <section class="cs-mockups-section">
          <h2 class="cs-section-label">Web Platform Screens</h2>
          <div class="cs-website-grid">
            ${project.websiteMockups.map(img => {
              const rawName = img.split('/').pop();
              const label = rawName.split('.').shift().replace(/-/g, ' ');
              return `
              <div class="cs-mockup-item cs-website-item">
                ${!project.hideMockupLabels ? `<div class="cs-mockup-label-top">${label}</div>` : ''}
                <img src="${img}" alt="${label}" loading="lazy" onerror="this.style.background='#f2eaf5'">
              </div>
            `}).join('')}
          </div>
        </section>
      `;
    }

    // 3. Standard Mockups Grid AND/OR Sections
    let mockupsHtml = '';
    
    // A. Render Standard Mockups (If they exist)
    if (project.mockups && project.mockups.length > 0) {
      const isSingleMockup = project.mockups.length === 1;
      const gridClass = project.isEmoji ? "cs-emoji-grid" : (isSingleMockup ? "cs-single-grid" : "cs-mockup-grid");
      const itemClass = project.isEmoji ? "cs-emoji-item" : "cs-mockup-item";
      const bgClass = project.noBackground ? "cs-no-bg" : "";

      mockupsHtml += `
        <section class="cs-mockups-section">
          <h2 class="cs-section-label">${project.isEmoji ? 'Emoji Designs' : 'Mobile App Screens'}</h2>
          <div class="${gridClass}">
            ${project.mockups.map(img => {
              const rawName = img.split('/').pop();
              const label = rawName.split('.').shift().replace(/-/g, ' ');
              return `
              <div class="${itemClass} ${bgClass}">
                ${!project.hideMockupLabels && !project.isEmoji ? `<div class="cs-mockup-label-top">${label}</div>` : ''}
                <img src="${img}" alt="${label}" loading="lazy" onerror="this.style.background='#f2eaf5'">
              </div>
            `}).join('')}
          </div>
        </section>
      `;
    }

    // B. Render Sections (If they exist)
    if (project.sections && project.sections.length > 0) {
      const sectionsHtml = project.sections.map(section => {
        
        let gridClass = "cs-mockup-grid";
        if (section.fullWidth) {
          gridClass = "cs-fullwidth-grid";
        } else if (section.isStrip) {
          gridClass = "cs-strip-grid";
        }

        const bgClass = project.noBackground ? "cs-no-bg" : "";
        const sectionTitle = section.title ? `<h2 class="cs-section-label">${section.title}</h2>` : '';
        const sectionDesc = section.description ? `<p class="cs-text" style="margin-bottom: 2rem;">${section.description}</p>` : '';

        return `
        <section class="cs-mockups-section" style="margin-top: 4rem;">
          ${sectionTitle}
          ${sectionDesc}
          
          <div class="${gridClass}">
            ${section.images.map(img => {
              const rawName = img.split('/').pop();
              const label = rawName.split('.').shift().replace(/-/g, ' ');
              return `
              <div class="cs-mockup-item ${bgClass}">
                ${!project.hideMockupLabels ? `<div class="cs-mockup-label-top">${label}</div>` : ''}
                <img src="${img}" alt="${label}" loading="lazy" onerror="this.style.background='#f2eaf5'">
              </div>
            `}).join('')}
          </div>
        </section>
      `}).join('');

      mockupsHtml += sectionsHtml;
    }

    // 4. Reports Section
    let reportsHtml = '';
    if (project.fullWidthMockup) {
      reportsHtml = `
        <section class="cs-reports-section">
          <h2 class="cs-section-label">Reporting & Analytics</h2>
          ${project.reportDescription ? `<p class="cs-text" style="margin-bottom: 2rem;">${project.reportDescription}</p>` : ''}
          <div class="cs-fullwidth-image">
            <img src="${project.fullWidthMockup}" alt="Reporting Dashboard">
          </div>
        </section>
      `;
    }

    // 5. Impact Section (WEB)
    let impactHtml = '';
    if (project.impact && project.impact.length > 0) {
      impactHtml = `
        <section class="cs-section">
          <h2 class="cs-section-label">Web Impact & Results</h2>
          <div class="cs-impact-grid">
            ${project.impact.map(item => `
              <div class="cs-impact-box">
                <span class="cs-impact-num" style="color: ${item.color || 'var(--text-main)'};">${item.num}</span>
                <p>${item.desc}</p>
              </div>
            `).join('')}
          </div>
        </section>
      `;
    }

    // 6. Mobile Client Details & Mobile Impact
    let mobileClientHtml = '';
    if (project.mobileOverview) {
      
      let mobileImpactHtml = '';
      if (project.mobileImpact && project.mobileImpact.length > 0) {
        mobileImpactHtml = `
          <section class="cs-section">
            <h2 class="cs-section-label">Mobile Impact & Results</h2>
            <div class="cs-impact-grid">
              ${project.mobileImpact.map(item => `
                <div class="cs-impact-box">
                  <span class="cs-impact-num" style="color: ${item.color || 'var(--text-main)'};">${item.num}</span>
                  <p>${item.desc}</p>
                </div>
              `).join('')}
            </div>
          </section>
        `;
      }

      mobileClientHtml = `
        <div class="cs-client-divider">
          <span>MOBILE CLIENT PROJECT</span>
        </div>
        <section class="cs-section">
          <h2 class="cs-section-label">Mobile Overview</h2>
          <p class="cs-text">${project.mobileOverview}</p>
        </section>
        <section class="cs-section">
          <h2 class="cs-section-label">Mobile Problem</h2>
          <p class="cs-text">${project.mobileProblem}</p>
        </section>
        <section class="cs-section">
          <h2 class="cs-section-label">Mobile Solution</h2>
          <p class="cs-text">${project.mobileSolution}</p>
        </section>
        
        ${mobileImpactHtml}
      `;
    }

    // --- ASSEMBLE PAGE IN CUSTOM ORDER ---
    contentHtml = `
      <header class="cs-header">
        <a href="projects.html" class="cs-back-link">← Back to Work</a>
        <h1 class="cs-title">${project.title}</h1>
        <p class="cs-subtitle">${project.description}</p>
      </header>

      <div class="cs-hero-image">
        <img src="${project.image}" alt="${project.title}" onerror="this.style.background='#f2eaf5'">
      </div>
      
      <div class="cs-stats-row">
        <div class="cs-stat-box" style="border-top-color: var(--accent-blue);"><span class="cs-stat-label">Role</span><span class="cs-stat-value">${project.role || 'Designer'}</span></div>
        <div class="cs-stat-box" style="border-top-color: var(--accent-pink);"><span class="cs-stat-label">Client</span><span class="cs-stat-value">${project.client || 'Personal'}</span></div>
        <div class="cs-stat-box" style="border-top-color: var(--accent-purple);"><span class="cs-stat-label">Duration</span><span class="cs-stat-value">${project.duration || '4 Weeks'}</span></div>
        <div class="cs-stat-box" style="border-top-color: var(--accent-blue);"><span class="cs-stat-label">Year</span><span class="cs-stat-value">${project.year || '2024'}</span></div>
        <div class="cs-stat-box" style="border-top-color: var(--accent-pink);"><span class="cs-stat-label">Tools</span><span class="cs-stat-value">${project.tools || 'Figma'}</span></div>
      </div>

      <!-- 1. WEB CLIENT DETAILS -->
      <section class="cs-section">
        <h2 class="cs-section-label">Overview</h2>
        <p class="cs-text">${project.overview || 'No overview provided.'}</p>
      </section>

      <section class="cs-section">
        <h2 class="cs-section-label">The Problem</h2>
        <p class="cs-text">${project.problem || 'No problem statement provided.'}</p>
      </section>

      <section class="cs-section">
        <h2 class="cs-section-label">The Solution</h2>
        <p class="cs-text">${project.solution || 'No solution provided.'}</p>
      </section>

      ${logoHtml}
      ${impactHtml}
      
      <!-- 2. WEB MOCKUPS -->
      ${websiteMockupsHtml}

      <!-- 3. MOBILE CLIENT DETAILS & IMPACT -->
      ${mobileClientHtml}

      <!-- 4. MOBILE MOCKUPS & SECTIONS -->
      ${mockupsHtml}

      ${reportsHtml}
    `;
  }

  document.getElementById('case-study-content').innerHTML = contentHtml + `
    <div class="cs-next-steps"><a href="projects.html" class="btn btn--gradient">View All Projects →</a></div>
  `;
}