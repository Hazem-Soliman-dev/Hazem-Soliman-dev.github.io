// js/app.js — Portfolio IDE Shell & Agent Orchestrator

// Access window helpers and translations dynamically to prevent evaluation-order bugs
const t = new Proxy({}, {
  get(target, prop) {
    return window.t ? window.t[prop] : undefined;
  }
});

const DATA = () => window.PORTFOLIO_DATA;
const filesList = () => DATA().files;
const projectFiles = () => DATA().projects;
const skillsData = () => DATA().skills;
const profileData = () => DATA().profile;

const getFileMeta = (fileId) => {
  return filesList().find(f => f.id === fileId) || projectFiles().find(p => p.id === fileId) || null;
};

const initTheme = () => {
  if (typeof window.initTheme === 'function') return window.initTheme();
};
const toggleTheme = () => {
  if (typeof window.toggleTheme === 'function') return window.toggleTheme();
};
const applyTheme = (theme) => {
  if (typeof window.applyTheme === 'function') return window.applyTheme(theme);
};
const initLang = () => {
  if (typeof window.initLang === 'function') return window.initLang();
};
const toggleLang = () => {
  if (typeof window.toggleLang === 'function') return window.toggleLang();
};
const applyLang = (lang) => {
  if (typeof window.applyLang === 'function') return window.applyLang(lang);
};

// Application State
const state = {
  activeFile: 'about_me.md',
  openTabs: ['about_me.md'],
  editorMode: 'preview', // 'code' | 'preview'
  projectFilter: 'all',  // 'all' | 'java' | 'backend' | 'fullstack' | 'ai'
  activeLang: 'en',
  activeTheme: 'light',
  terminalHistory: [],
  terminalHistoryIndex: -1,
  sidebarOpen: false,
  agentOpen: false,
  agentMessages: [],
  terminalHeight: 180,
  terminalCollapsed: false
};

// ── Utility Helpers ──
function escapeHTML(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function refreshIcons() {
  if (typeof window.lucide !== 'undefined' && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
}

function showToast(message, type = 'info') {
  const container = document.getElementById('ag-toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `ag-toast ag-toast-${type}`;
  const iconName = type === 'success' ? 'check-circle-2' : type === 'error' ? 'alert-circle' : 'info';
  toast.innerHTML = `<i data-lucide="${iconName}" style="width:15px;height:15px;flex-shrink:0;"></i><span>${escapeHTML(message)}</span>`;
  container.appendChild(toast);
  refreshIcons();

  requestAnimationFrame(() => toast.classList.add('show'));

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 250);
  }, 3200);
}

function formatSimpleMarkdown(text) {
  const safe = escapeHTML(text);
  return safe
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/`([^`]+)`/g, '<code class="ag-inline-code">$1</code>');
}

// ── Lightweight Zero-Dependency Syntax Highlighter (XSS-safe: runs on escaped text) ──
function highlightCode(raw, fileType) {
  const escaped = escapeHTML(raw);

  if (fileType === 'json') {
    return escaped
      .replace(/(&quot;(?:\\.|[^&]|&(?!quot;))*?&quot;)(\s*:)/g, '<span class="ag-hl-key">$1</span>$2')
      .replace(/:\s*(&quot;(?:\\.|[^&]|&(?!quot;))*?&quot;)/g, ': <span class="ag-hl-str">$1</span>')
      .replace(/(\[\s*|\,\s*)(&quot;(?:\\.|[^&]|&(?!quot;))*?&quot;)(?=\s*[\,\]])/g, '$1<span class="ag-hl-str">$2</span>')
      .replace(/\b(true|false|null)\b/g, '<span class="ag-hl-kw">$1</span>')
      .replace(/:\s*(-?\d+(?:\.\d+)?)/g, ': <span class="ag-hl-num">$1</span>');
  }

  if (fileType === 'md') {
    return escaped
      .split('\n')
      .map(line => {
        if (/^#{1,6}\s/.test(line)) return `<span class="ag-hl-heading">${line}</span>`;
        if (/^&gt;\s/.test(line)) return `<span class="ag-hl-comment">${line}</span>`;
        if (/^[-*]\s/.test(line)) return line.replace(/^([-*]\s)/, '<span class="ag-hl-kw">$1</span>');
        return line;
      })
      .join('\n');
  }

  if (fileType === 'js') {
    return escaped
      .replace(/(\/\*\*[\s\S]*?\*\/|\/\/.*$)/gm, '<span class="ag-hl-comment">$1</span>')
      .replace(/(&quot;.*?&quot;)/g, '<span class="ag-hl-str">$1</span>')
      .replace(/\b(class|constructor|if|throw|new|return|const|let|var|this)\b/g, '<span class="ag-hl-kw">$1</span>');
  }

  if (fileType === 'csv') {
    const lines = escaped.split('\n');
    return lines
      .map((line, i) => (i === 0 ? `<span class="ag-hl-key">${line}</span>` : line))
      .join('\n');
  }

  return escaped;
}

// ── Dynamic Sidebar Projects Tree ──
function renderSidebarProjects() {
  const container = document.getElementById('ag-projects-sublist');
  if (!container) return;

  const strings = t[state.activeLang];
  const featured = projectFiles().filter(p => p.tier === 'featured');
  const more = projectFiles().filter(p => p.tier === 'more');

  const renderGroup = (label, items, isFeatured) => {
    const groupHeader = `<div class="ag-sidebar-group-label">${escapeHTML(label)}</div>`;
    const rows = items.map(proj => {
      const activeClass = state.activeFile === proj.id ? 'active' : '';
      const iconColor = isFeatured ? '#6C63FF' : '#f59e0b';
      const iconName = isFeatured ? 'star' : 'braces';
      return `
        <div class="ag-file-node ${activeClass}" data-id="${escapeHTML(proj.id)}" role="button" tabindex="0">
          <span class="ag-node-icon"><i data-lucide="${iconName}" style="color:${iconColor}; width:12px; height:12px;"></i></span>
          <span class="ag-file-name ag-truncate">${escapeHTML(proj.id)}</span>
        </div>
      `;
    }).join('');
    return groupHeader + rows;
  };

  container.innerHTML =
    renderGroup(strings.groupFeatured, featured, true) +
    renderGroup(strings.groupMore, more, false);

  container.querySelectorAll('.ag-file-node').forEach(node => {
    const handleOpen = () => {
      const fileId = node.dataset.id;
      if (fileId) {
        openTab(fileId);
        if (window.innerWidth <= 1024) toggleSidebar(false);
      }
    };
    node.addEventListener('click', handleOpen);
    node.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleOpen();
      }
    });
  });

  refreshIcons();
}

// ── Raw File Contents for Code Mode & Terminal `cat` ──
function getRawFileContent(fileName, lang) {
  const strings = t[lang];
  const profile = profileData();

  if (fileName === 'about_me.md') {
    return `# ${strings.name}
## ${strings.title}

> ${strings.subtitle}

Location: ${strings.location}
Email: ${profile.email}
GitHub: ${profile.github}
LinkedIn: ${profile.linkedin}

### About
${strings.aboutBio}

### ${strings.aboutCurrentlyLabel}
${strings.aboutCurrently}

### ${strings.aboutJavaLabel}
${strings.aboutJava}

### ${strings.aboutContributedLabel}
${strings.aboutContributed}

### ${strings.aboutEducationLabel}
${strings.aboutEducation}

### Leadership
${strings.aboutLeadership}
`;
  }

  if (fileName === 'skills.json') {
    return JSON.stringify(skillsData(), null, 2);
  }

  if (fileName === 'experience.csv') {
    let csv = `"Role","Company","Period","Location/Type","Description"\n`;
    strings.experience.forEach(e => {
      csv += `"${e.role}","${e.company}","${e.period}","${e.type}","${e.desc.replace(/"/g, '""')}"\n`;
    });
    return csv;
  }

  if (fileName === 'education.txt') {
    let txt = `=========================================\n`;
    txt += `          EDUCATION & CREDENTIALS        \n`;
    txt += `=========================================\n\n`;
    strings.education.forEach(e => {
      txt += `${strings.eduSchool}: ${e.school}\n`;
      txt += `${strings.eduProgram}: ${e.program}\n`;
      txt += `${strings.eduGrade}: ${e.grade}\n`;
      txt += `-----------------------------------------\n`;
    });
    txt += `\n=========================================\n`;
    txt += `               LEADERSHIP                \n`;
    txt += `=========================================\n\n`;
    strings.leadership.forEach(l => {
      txt += `* ${l.role} - ${l.org}\n  ${l.desc}\n\n`;
    });
    return txt;
  }

  if (fileName === 'contact_me.js') {
    return `/**
 * Hazem Soliman — Contact & Profile
 */
class HazemContact {
  constructor() {
    this.email = "${profile.email}";
    this.location = "${strings.location}";
    this.availability = "${strings.statusOpenForWork}";
    this.linkedin = "${profile.linkedin}";
    this.github = "${profile.github}";
    this.portfolio = "${profile.portfolio}";
  }

  sendMessage(senderName, senderEmail, messageText) {
    if (!senderName || !senderEmail || !messageText) {
      throw new Error("All fields are required");
    }
    return { success: true, message: "Thank you for reaching out!" };
  }
}`;
  }

  const proj = projectFiles().find(p => p.id === fileName);
  if (proj) {
    const data = strings.projects[proj.key];
    const rawProj = {
      project: data.title,
      tier: proj.tier,
      category: proj.category,
      summary: data.desc,
      stack: proj.stack,
      links: proj.links.reduce((acc, l) => {
        acc[strings[l.labelKey] || l.labelKey] = l.url;
        return acc;
      }, {}),
      ...(proj.privateRepo ? { repository: strings.privateRepo } : {}),
      keyDeliverables: data.bullets
    };
    return JSON.stringify(rawProj, null, 2);
  }

  return '';
}

// ── Featured Projects Cards HTML Builder ──
function buildProjectCardsHTML(filter, lang) {
  const strings = t[lang];
  const list = filter === 'all'
    ? projectFiles().filter(p => p.tier === 'featured')
    : projectFiles().filter(p => p.category === filter);

  return list.map(proj => {
    const data = strings.projects[proj.key];
    const tierLabel = proj.tier === 'featured' ? strings.tierFeatured : strings.tierMore;
    const stackPreview = proj.stack.slice(0, 4).map(s => `<span class="ag-mini-chip">${escapeHTML(s)}</span>`).join('');
    const extraCount = proj.stack.length > 4 ? `<span class="ag-mini-chip ag-mini-chip-muted">+${proj.stack.length - 4}</span>` : '';

    return `
      <button type="button" class="ag-project-card" data-open-file="${escapeHTML(proj.id)}">
        <div class="ag-project-card-top">
          <span class="ag-project-tier ${proj.tier === 'featured' ? 'is-featured' : ''}">${escapeHTML(tierLabel)}</span>
          <span class="ag-project-cat">${escapeHTML(proj.category.toUpperCase())}</span>
        </div>
        <h3>${escapeHTML(data.title.split('—')[0].trim())}</h3>
        <p>${escapeHTML(data.shortDesc || data.desc)}</p>
        <div class="ag-project-card-stack">${stackPreview}${extraCount}</div>
        <span class="ag-project-card-cta">${escapeHTML(strings.openFileHint)}</span>
      </button>
    `;
  }).join('');
}

// ── Preview HTML Generator ──
function getPreviewHTML(fileName, lang) {
  const strings = t[lang];
  const profile = profileData();

  if (fileName === 'about_me.md') {
    const filters = [
      { key: 'all', label: strings.filterAll },
      { key: 'java', label: strings.filterJava },
      { key: 'backend', label: strings.filterBackend },
      { key: 'fullstack', label: strings.filterFullstack },
      { key: 'ai', label: strings.filterAi }
    ];

    return `
      <div class="ag-preview-about ag-fade-in">
        <div class="ag-about-header">
          <div class="ag-avatar-big" aria-hidden="true">${escapeHTML(profile.initials)}</div>
          <div class="ag-about-header-meta">
            <div class="ag-availability-pill">
              <span class="ag-pulse-dot" aria-hidden="true"></span>
              <span>${escapeHTML(strings.openToWork)}</span>
            </div>
            <h1 class="ag-about-name">${escapeHTML(strings.name)}</h1>
            <p class="ag-about-title">${escapeHTML(strings.title)}</p>
            <p class="ag-about-subtitle">${escapeHTML(strings.subtitle)}</p>
            <div class="ag-about-badges">
              <span class="ag-badge"><i data-lucide="map-pin" style="width:12px;height:12px;"></i>${escapeHTML(strings.location)}</span>
              <a href="mailto:${escapeHTML(profile.email)}" class="ag-badge ag-badge-link"><i data-lucide="mail" style="width:12px;height:12px;"></i>${escapeHTML(profile.email)}</a>
            </div>
            <div class="ag-hero-ctas">
              <button type="button" class="ag-btn-primary" id="ag-cta-projects">
                <i data-lucide="folder-kanban" style="width:15px;height:15px;"></i>
                <span>${escapeHTML(strings.ctaProjects)}</span>
              </button>
              <button type="button" class="ag-btn-agent" id="ag-cta-agent">
                <i data-lucide="sparkles" style="width:15px;height:15px;"></i>
                <span>${escapeHTML(strings.ctaAgent)}</span>
              </button>
              <a href="${escapeHTML(profile.github)}" target="_blank" rel="noopener noreferrer" class="ag-btn-secondary">
                <i data-lucide="github" style="width:15px;height:15px;"></i>
                <span>GitHub</span>
              </a>
              <a href="${escapeHTML(profile.linkedin)}" target="_blank" rel="noopener noreferrer" class="ag-btn-secondary">
                <i data-lucide="linkedin" style="width:15px;height:15px;"></i>
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>

        <div class="ag-divider"></div>

        <div class="ag-about-section">
          <h2 class="ag-section-heading"><i data-lucide="user-round" style="width:18px;height:18px;"></i>${lang === 'ar' ? 'نبذة عني' : 'About Me'}</h2>
          <p class="ag-bio-text">${escapeHTML(strings.aboutBio)}</p>
        </div>

        <div class="ag-about-grid">
          <div class="ag-card-about">
            <div class="ag-card-about-icon bg-purple"><i data-lucide="briefcase" style="width:18px;height:18px;color:var(--ag-accent);"></i></div>
            <div>
              <h3>${escapeHTML(strings.aboutCurrentlyLabel)}</h3>
              <p>${escapeHTML(strings.aboutCurrently)}</p>
            </div>
          </div>
          <div class="ag-card-about">
            <div class="ag-card-about-icon bg-orange"><i data-lucide="coffee" style="width:18px;height:18px;color:var(--ag-warning);"></i></div>
            <div>
              <h3>${escapeHTML(strings.aboutJavaLabel)}</h3>
              <p>${escapeHTML(strings.aboutJava)}</p>
            </div>
          </div>
          <div class="ag-card-about">
            <div class="ag-card-about-icon bg-blue"><i data-lucide="layers" style="width:18px;height:18px;color:var(--ag-info);"></i></div>
            <div>
              <h3>${escapeHTML(strings.aboutContributedLabel)}</h3>
              <p>${escapeHTML(strings.aboutContributed)}</p>
            </div>
          </div>
          <div class="ag-card-about">
            <div class="ag-card-about-icon bg-green"><i data-lucide="graduation-cap" style="width:18px;height:18px;color:var(--ag-success);"></i></div>
            <div>
              <h3>${escapeHTML(strings.aboutEducationLabel)}</h3>
              <p>${escapeHTML(strings.aboutEducation)}</p>
            </div>
          </div>
        </div>

        <div class="ag-divider" style="margin: var(--ag-sp-6) 0;"></div>

        <section class="ag-featured-hub" id="ag-featured-hub">
          <div class="ag-featured-hub-header">
            <h2 class="ag-section-heading"><i data-lucide="sparkles" style="width:18px;height:18px;"></i>${escapeHTML(state.projectFilter === 'all' ? strings.featuredTitle : strings.dirProjects)}</h2>
            <div class="ag-filter-pills" role="tablist" aria-label="Filter projects">
              ${filters.map(f => `
                <button type="button" class="ag-filter-pill ${state.projectFilter === f.key ? 'active' : ''}" data-filter="${f.key}" role="tab" aria-selected="${state.projectFilter === f.key}">
                  ${escapeHTML(f.label)}
                </button>
              `).join('')}
            </div>
          </div>
          <div class="ag-featured-grid" id="ag-featured-grid">
            ${buildProjectCardsHTML(state.projectFilter, lang)}
          </div>
        </section>
      </div>
    `;
  }

  if (fileName === 'skills.json') {
    const s = skillsData();
    const categories = [
      { title: strings.skillsLanguages, list: s.languages, icon: 'code-2' },
      { title: strings.skillsBackend, list: s.backend, icon: 'server' },
      { title: strings.skillsTesting, list: s.testing, icon: 'flask-conical' },
      { title: strings.skillsFrontend, list: s.frontend, icon: 'layout' },
      { title: strings.skillsDatabases, list: s.databases_orms, icon: 'database' },
      { title: strings.skillsCloud, list: s.cloud_devops, icon: 'cloud' },
      { title: strings.skillsIntegrations, list: s.integrations, icon: 'plug' },
      { title: strings.skillsAI, list: s.ai_integrations, icon: 'sparkles' }
    ];

    return `
      <div class="ag-preview-skills ag-fade-in">
        <h2 class="ag-section-heading"><i data-lucide="code-2" style="width:20px;height:20px;"></i>${escapeHTML(strings.skillsTitle)}</h2>
        <div class="ag-skills-container">
          ${categories.map(cat => `
            <div class="ag-card ag-skill-card">
              <h3><i data-lucide="${cat.icon}" style="width:14px;height:14px;"></i>${escapeHTML(cat.title)}</h3>
              <div class="ag-skill-chips">
                ${cat.list.map(skill => `<span class="ag-skill-chip">${escapeHTML(skill)}</span>`).join('')}
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  if (fileName === 'experience.csv') {
    return `
      <div class="ag-preview-exp ag-fade-in">
        <h2 class="ag-section-heading"><i data-lucide="briefcase" style="width:20px;height:20px;"></i>${escapeHTML(strings.experienceTitle)}</h2>
        <div class="ag-timeline">
          ${strings.experience.map(e => `
            <div class="ag-timeline-item">
              <div class="ag-timeline-marker"></div>
              <div class="ag-timeline-content ag-card">
                <span class="ag-timeline-date">${escapeHTML(e.period)}</span>
                <h3>${escapeHTML(e.role)}</h3>
                <h4>${escapeHTML(e.company)} <span class="ag-badge-type">${escapeHTML(e.type)}</span></h4>
                <p class="ag-timeline-desc">${escapeHTML(e.desc)}</p>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  if (fileName === 'education.txt') {
    return `
      <div class="ag-preview-edu ag-fade-in">
        <h2 class="ag-section-heading"><i data-lucide="graduation-cap" style="width:20px;height:20px;"></i>${escapeHTML(strings.educationTitle)}</h2>
        <div class="ag-edu-list">
          ${strings.education.map(e => `
            <div class="ag-card ag-edu-card">
              <h3>${escapeHTML(e.program)}</h3>
              <h4>${escapeHTML(e.school)}</h4>
              <span class="ag-edu-grade">${escapeHTML(strings.eduGrade)}: <strong>${escapeHTML(e.grade)}</strong></span>
            </div>
          `).join('')}
        </div>

        <div class="ag-divider" style="margin: var(--ag-sp-6) 0;"></div>

        <h2 class="ag-section-heading"><i data-lucide="users" style="width:20px;height:20px;"></i>${escapeHTML(strings.leadershipTitle)}</h2>
        <div class="ag-lead-list">
          ${strings.leadership.map(l => `
            <div class="ag-card ag-lead-card">
              <h3>${escapeHTML(l.role)}</h3>
              <h4>${escapeHTML(l.org)}</h4>
              <p>${escapeHTML(l.desc)}</p>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  if (fileName === 'contact_me.js') {
    return `
      <div class="ag-preview-contact ag-fade-in">
        <div class="ag-contact-grid">
          <div class="ag-card ag-contact-form-card">
            <h2 class="ag-section-heading"><i data-lucide="mail" style="width:20px;height:20px;"></i>${escapeHTML(strings.contactTitle)}</h2>
            <p class="ag-contact-sub">${escapeHTML(strings.contactSubtitle)}</p>
            <form id="ag-contact-form" class="ag-form">
              <div class="ag-form-group">
                <label for="c-name">${escapeHTML(strings.contactName)}</label>
                <input type="text" id="c-name" class="ag-input" required />
              </div>
              <div class="ag-form-group">
                <label for="c-email">${escapeHTML(strings.contactEmail)}</label>
                <input type="email" id="c-email" class="ag-input" required />
              </div>
              <div class="ag-form-group">
                <label for="c-message">${escapeHTML(strings.contactMessage)}</label>
                <textarea id="c-message" class="ag-textarea" rows="5" required></textarea>
              </div>
              <button type="submit" id="c-submit" class="ag-btn-primary">
                <i data-lucide="send" style="width:14px;height:14px;"></i>
                <span>${escapeHTML(strings.contactSubmit)}</span>
              </button>
            </form>
          </div>

          <div class="ag-contact-info-wrap">
            <div class="ag-card ag-contact-info-card">
              <h3>${escapeHTML(strings.contactInfoTitle)}</h3>
              <p class="ag-contact-info-line"><i data-lucide="map-pin" style="width:14px;height:14px;"></i> ${escapeHTML(strings.contactLocation)}</p>
              <p class="ag-contact-info-line"><i data-lucide="globe" style="width:14px;height:14px;"></i> ${escapeHTML(strings.contactAvailable)}</p>
              <p class="ag-contact-info-line"><i data-lucide="mail" style="width:14px;height:14px;"></i> <a href="mailto:${escapeHTML(profile.email)}">${escapeHTML(profile.email)}</a></p>
            </div>

            <div class="ag-card ag-socials-card">
              <h3>${escapeHTML(strings.socialLinks)}</h3>
              <div class="ag-social-links">
                <a href="${escapeHTML(profile.linkedin)}" target="_blank" rel="noopener noreferrer" class="ag-social-btn linkedin">
                  <i data-lucide="linkedin" style="width:15px;height:15px;"></i> LinkedIn
                </a>
                <a href="mailto:${escapeHTML(profile.email)}" class="ag-social-btn email">
                  <i data-lucide="mail" style="width:15px;height:15px;"></i> Email
                </a>
                <a href="${escapeHTML(profile.github)}" target="_blank" rel="noopener noreferrer" class="ag-social-btn github">
                  <i data-lucide="github" style="width:15px;height:15px;"></i> GitHub
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // Project Detail Preview
  const proj = projectFiles().find(p => p.id === fileName);
  if (proj) {
    const data = strings.projects[proj.key];
    const linksHTML = proj.links.map(link => {
      const cls = link.primary ? 'ag-btn-primary' : 'ag-btn-secondary';
      return `
        <a href="${escapeHTML(link.url)}" target="_blank" rel="noopener noreferrer" class="${cls}">
          <i data-lucide="${escapeHTML(link.icon)}" style="width:15px;height:15px;"></i>
          <span>${escapeHTML(strings[link.labelKey] || link.labelKey)}</span>
        </a>
      `;
    }).join('');

    const privateBadge = proj.privateRepo
      ? `<span class="ag-private-badge"><i data-lucide="lock" style="width:13px;height:13px;"></i>${escapeHTML(strings.privateRepo)}</span>`
      : '';

    const tableHTML = data.table ? `
      <div class="ag-card ag-data-table-card" style="margin-top: var(--ag-sp-5);">
        <h3>${escapeHTML(data.table.title)}</h3>
        <div class="ag-data-table-wrap">
          <table class="ag-data-table">
            <thead>
              <tr>${data.table.headers.map(h => `<th>${escapeHTML(h)}</th>`).join('')}</tr>
            </thead>
            <tbody>
              ${data.table.rows.map(row => `<tr>${row.map(cell => `<td>${escapeHTML(cell)}</td>`).join('')}</tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>
    ` : '';

    return `
      <div class="ag-preview-project ag-fade-in">
        <div class="ag-project-meta-header">
          <div class="ag-project-badges-row">
            <span class="ag-project-tier ${proj.tier === 'featured' ? 'is-featured' : ''}">${escapeHTML(proj.tier === 'featured' ? strings.tierFeatured : strings.tierMore)}</span>
            <span class="ag-project-cat">${escapeHTML(proj.category.toUpperCase())}</span>
            ${privateBadge}
          </div>
          <h2>${escapeHTML(data.title)}</h2>
          <p class="ag-project-desc">${escapeHTML(data.desc)}</p>

          <div class="ag-project-actions">
            ${linksHTML}
          </div>
        </div>

        <div class="ag-divider" style="margin: var(--ag-sp-4) 0;"></div>

        <h3 class="ag-sub-heading">${escapeHTML(strings.projectStack)}</h3>
        <div class="ag-hscroll-wrap" role="region" aria-label="Tech Stack">
          <div class="ag-hscroll">
            ${proj.stack.map(item => `<span class="ag-skill-chip bg-accent">${escapeHTML(item)}</span>`).join('')}
          </div>
        </div>

        ${tableHTML}

        <div class="ag-card ag-project-bullets-card" style="margin-top: var(--ag-sp-5);">
          <h3>${escapeHTML(strings.projectAchievements)}</h3>
          <ul class="ag-project-bullets">
            ${data.bullets.map(b => `<li>${escapeHTML(b)}</li>`).join('')}
          </ul>
        </div>
      </div>
    `;
  }

  return '';
}

// ── Copy Active Code ──
window.copyActiveCode = function() {
  const codeEl = document.getElementById('ag-code-pre');
  if (!codeEl) return;
  const codeText = codeEl.textContent;
  navigator.clipboard.writeText(codeText).then(() => {
    const copyBtn = document.querySelector('.ag-copy-btn');
    const strings = t[state.activeLang];
    if (copyBtn) {
      copyBtn.textContent = strings.copied;
      setTimeout(() => { copyBtn.textContent = strings.copyCode; }, 1800);
    }
    showToast(strings.copied, 'success');
  }).catch(() => {
    showToast('Copy failed', 'error');
  });
};

// ── Tabs & Navigation ──
function openTab(fileName) {
  const meta = getFileMeta(fileName);
  if (!meta) return;

  if (!state.openTabs.includes(fileName)) {
    state.openTabs.push(fileName);
  }
  state.activeFile = fileName;

  document.querySelectorAll('.ag-file-node').forEach(node => {
    node.classList.toggle('active', node.dataset.id === fileName);
  });

  renderTabs();
  renderActiveFile();

  const barFile = document.getElementById('ag-status-file');
  if (barFile) barFile.textContent = fileName;

  const breadcrumb = document.getElementById('ag-breadcrumb-active');
  if (breadcrumb) breadcrumb.textContent = meta.path;
}

function closeTab(fileName, event) {
  if (event) event.stopPropagation();

  const index = state.openTabs.indexOf(fileName);
  if (index > -1) state.openTabs.splice(index, 1);

  if (state.openTabs.length === 0) {
    state.openTabs.push('about_me.md');
    state.activeFile = 'about_me.md';
  } else if (state.activeFile === fileName) {
    state.activeFile = state.openTabs[Math.max(0, index - 1)];
  }

  openTab(state.activeFile);
}

function renderTabs() {
  const tabsContainer = document.getElementById('ag-tabs-list');
  if (!tabsContainer) return;

  const strings = t[state.activeLang];
  tabsContainer.innerHTML = '';

  state.openTabs.forEach(tabName => {
    const file = getFileMeta(tabName);
    const fileClass = file ? `icon-${file.icon}` : '';
    const isActive = tabName === state.activeFile ? 'active' : '';

    const tabEl = document.createElement('div');
    tabEl.className = `ag-tab ${isActive}`;
    tabEl.innerHTML = `
      <span class="ag-tab-icon ${fileClass}"></span>
      <span class="ag-tab-name">${escapeHTML(tabName)}</span>
      <button class="ag-tab-close" type="button" aria-label="${escapeHTML(strings.closeTab)}">×</button>
    `;

    tabEl.addEventListener('click', () => openTab(tabName));
    tabEl.querySelector('.ag-tab-close').addEventListener('click', (e) => closeTab(tabName, e));
    tabsContainer.appendChild(tabEl);
  });
}

function bindPreviewInteractions() {
  if (state.activeFile === 'about_me.md') {
    const ctaProjects = document.getElementById('ag-cta-projects');
    if (ctaProjects) {
      ctaProjects.addEventListener('click', () => {
        const hub = document.getElementById('ag-featured-hub');
        if (hub) hub.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }

    const ctaAgent = document.getElementById('ag-cta-agent');
    if (ctaAgent) {
      ctaAgent.addEventListener('click', () => toggleAgentPanel(true));
    }

    const bindCardClicks = () => {
      document.querySelectorAll('.ag-project-card[data-open-file]').forEach(card => {
        card.addEventListener('click', () => openTab(card.dataset.openFile));
      });
    };
    bindCardClicks();

    document.querySelectorAll('.ag-filter-pill[data-filter]').forEach(pill => {
      pill.addEventListener('click', () => {
        state.projectFilter = pill.dataset.filter;
        document.querySelectorAll('.ag-filter-pill').forEach(p => {
          const isMatch = p.dataset.filter === state.projectFilter;
          p.classList.toggle('active', isMatch);
          p.setAttribute('aria-selected', String(isMatch));
        });
        const grid = document.getElementById('ag-featured-grid');
        if (grid) {
          grid.innerHTML = buildProjectCardsHTML(state.projectFilter, state.activeLang);
          bindCardClicks();
        }
      });
    });
  }

  if (state.activeFile === 'contact_me.js') {
    const form = document.getElementById('ag-contact-form');
    if (form) form.addEventListener('submit', handleContactSubmit);
  }
}

function renderActiveFile() {
  const container = document.getElementById('ag-editor-content');
  const codeToggle = document.getElementById('ag-btn-code-mode');
  const previewToggle = document.getElementById('ag-btn-preview-mode');
  if (!container) return;

  const strings = t[state.activeLang];
  const meta = getFileMeta(state.activeFile);

  if (state.editorMode === 'code') {
    if (codeToggle) codeToggle.classList.add('active');
    if (previewToggle) previewToggle.classList.remove('active');

    const code = getRawFileContent(state.activeFile, state.activeLang);
    const highlighted = highlightCode(code, meta ? meta.type : 'txt');
    container.innerHTML = `
      <div class="ag-code-container">
        <button class="ag-copy-btn" type="button" onclick="copyActiveCode()">${escapeHTML(strings.copyCode)}</button>
        <pre><code id="ag-code-pre">${highlighted}</code></pre>
      </div>
    `;
  } else {
    if (codeToggle) codeToggle.classList.remove('active');
    if (previewToggle) previewToggle.classList.add('active');

    container.innerHTML = getPreviewHTML(state.activeFile, state.activeLang);
    bindPreviewInteractions();
  }

  container.scrollTop = 0;
  refreshIcons();
}

// ── Contact Form ──
function handleContactSubmit(e) {
  e.preventDefault();
  const strings = t[state.activeLang];
  const submitBtn = document.getElementById('c-submit');
  const name = document.getElementById('c-name').value.trim();
  const email = document.getElementById('c-email').value.trim();
  const msg = document.getElementById('c-message').value.trim();

  if (!name || !email || !msg) {
    showToast(strings.contactFormError, 'error');
    return;
  }

  submitBtn.disabled = true;
  submitBtn.querySelector('span').textContent = strings.contactSending;

  fetch(`https://formsubmit.co/ajax/${profileData().email}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
    body: JSON.stringify({
      name,
      email,
      message: msg,
      _subject: `New Portfolio Message from ${name}`,
      _captcha: 'false'
    })
  })
    .then(response => {
      if (!response.ok) throw new Error('Network response was not ok');
      return response.json();
    })
    .then(() => {
      submitBtn.disabled = false;
      submitBtn.querySelector('span').textContent = strings.contactSubmit;
      const form = document.getElementById('ag-contact-form');
      if (form) form.reset();

      const announcer = document.getElementById('ag-announcer');
      if (announcer) announcer.textContent = strings.contactFormSuccess;
      showToast(strings.contactFormSuccess, 'success');
    })
    .catch(() => {
      submitBtn.disabled = false;
      submitBtn.querySelector('span').textContent = strings.contactSubmit;
      showToast(strings.contactFormNetworkError, 'error');
    });
}

// ── Theme Icon Sync ──
function updateThemeIcon(theme) {
  const btn = document.getElementById('ag-theme-toggle');
  if (!btn) return;
  const iconName = theme === 'dark' ? 'sun' : 'moon';
  btn.innerHTML = `<i data-lucide="${iconName}" id="ag-theme-icon" style="width:16px;height:16px;"></i>`;
  refreshIcons();
}

// ── Shell Translations ──
function updateShellTranslations() {
  const strings = t[state.activeLang];
  const meta = getFileMeta(state.activeFile);

  const breadcrumb = document.getElementById('ag-breadcrumb-active');
  if (breadcrumb) breadcrumb.textContent = meta ? meta.path : state.activeFile;

  const explorerTitle = document.getElementById('ag-explorer-title');
  if (explorerTitle) explorerTitle.textContent = strings.files;

  const workspaceTitle = document.getElementById('ag-workspace-title');
  if (workspaceTitle) workspaceTitle.textContent = strings.dirRoot;

  const searchInput = document.getElementById('ag-search-input');
  if (searchInput) searchInput.placeholder = strings.searchPlaceholder;

  const btnCode = document.getElementById('ag-btn-code-mode');
  if (btnCode) btnCode.textContent = strings.codeMode;

  const btnPreview = document.getElementById('ag-btn-preview-mode');
  if (btnPreview) btnPreview.textContent = strings.previewMode;

  const langLabel = document.getElementById('ag-lang-label');
  if (langLabel) langLabel.textContent = strings.language;

  const agentToggleLabel = document.getElementById('ag-agent-toggle-label');
  if (agentToggleLabel) agentToggleLabel.textContent = strings.agentModeBtn;

  const statusBranchText = document.getElementById('ag-status-branch-text');
  if (statusBranchText) statusBranchText.textContent = `${strings.gitBranch}main`;

  const statusMsg = document.getElementById('ag-status-message');
  if (statusMsg) statusMsg.textContent = strings.statusOpenForWork;

  const statusReady = document.getElementById('ag-status-ready');
  if (statusReady) statusReady.textContent = strings.statusReady;

  const statusAgentText = document.getElementById('ag-status-agent-text');
  if (statusAgentText) statusAgentText.textContent = strings.statusAgentReady;

  const termTitle = document.getElementById('ag-terminal-title');
  if (termTitle) termTitle.textContent = strings.terminalTitle;

  const termPrompt = document.getElementById('ag-terminal-input-prompt');
  if (termPrompt) termPrompt.textContent = strings.terminalPrompt.trim();

  // Agent pane labels
  const agentTitle = document.getElementById('ag-agent-title');
  if (agentTitle) agentTitle.textContent = strings.agentTitle;

  const agentBadge = document.getElementById('ag-agent-badge');
  if (agentBadge) agentBadge.textContent = strings.agentBadge;

  const agentInput = document.getElementById('ag-agent-input');
  if (agentInput) agentInput.placeholder = strings.agentPlaceholder;

  const agentClose = document.getElementById('ag-agent-close');
  if (agentClose) agentClose.setAttribute('aria-label', strings.agentClose);

  renderAgentPrompts();
  renderSidebarProjects();

  document.querySelectorAll('.ag-folder-node .ag-folder-name').forEach(node => {
    if (node.parentElement.dataset.id === 'projects') node.textContent = strings.dirProjects;
  });

  // Mobile footer labels
  const footerLabels = {
    en: { files: 'Explorer', editor: 'Editor', agent: 'Agent', run: 'Terminal', settings: 'Contact' },
    ar: { files: 'الملفات', editor: 'المحرر', agent: 'الوكيل', run: 'الأوامر', settings: 'تواصل' }
  }[state.activeLang];

  document.querySelectorAll('.ag-footer-btn').forEach(btn => {
    const key = btn.dataset.key;
    const labelEl = btn.querySelector('.ag-footer-label');
    if (labelEl && footerLabels[key]) labelEl.textContent = footerLabels[key];
  });

  refreshIcons();
}

// ── Search Logic ──
function getFileLabelKey(fileId) {
  if (fileId === 'about_me.md') return 'fileAbout';
  if (fileId === 'skills.json') return 'fileSkills';
  if (fileId === 'experience.csv') return 'fileExperience';
  if (fileId === 'education.txt') return 'fileEducation';
  if (fileId === 'contact_me.js') return 'fileContact';
  return '';
}

function setupSearch() {
  const searchInput = document.getElementById('ag-search-input');
  const resultsContainer = document.getElementById('ag-search-results');
  if (!searchInput || !resultsContainer) return;

  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase().trim();
    if (!query) {
      resultsContainer.classList.add('hidden');
      return;
    }

    const strings = t[state.activeLang];
    const results = [];

    filesList().forEach(file => {
      const label = strings[getFileLabelKey(file.id)];
      if (label.toLowerCase().includes(query) || file.id.toLowerCase().includes(query)) {
        results.push({ id: file.id, type: 'file', label });
      }
    });

    projectFiles().forEach(proj => {
      const title = strings.projects[proj.key].title;
      const desc = strings.projects[proj.key].desc;
      const stack = proj.stack.join(' ');
      if (
        title.toLowerCase().includes(query) ||
        desc.toLowerCase().includes(query) ||
        stack.toLowerCase().includes(query) ||
        proj.category.toLowerCase().includes(query)
      ) {
        results.push({ id: proj.id, type: proj.tier, label: title.split('—')[0].trim() });
      }
    });

    resultsContainer.innerHTML = '';
    resultsContainer.classList.remove('hidden');

    if (results.length > 0) {
      results.forEach(res => {
        const itemEl = document.createElement('div');
        itemEl.className = 'ag-search-result-item';
        itemEl.innerHTML = `<span class="res-type">${escapeHTML(res.type)}</span> <span>${escapeHTML(res.label)}</span>`;
        itemEl.addEventListener('click', () => {
          openTab(res.id);
          searchInput.value = '';
          resultsContainer.classList.add('hidden');
        });
        resultsContainer.appendChild(itemEl);
      });
    } else {
      resultsContainer.innerHTML = `<div class="ag-search-no-results">${escapeHTML(strings.noResults)}</div>`;
    }
  });

  document.addEventListener('click', (e) => {
    if (!searchInput.contains(e.target) && !resultsContainer.contains(e.target)) {
      resultsContainer.classList.add('hidden');
    }
  });
}

// ── Agent Mode / Orchestrator ──
function toggleAgentPanel(forceState) {
  const shell = document.getElementById('ag-shell');
  const pane = document.getElementById('ag-agent-pane');
  const toggleBtn = document.getElementById('ag-agent-toggle');
  const overlay = document.getElementById('ag-sidebar-overlay');
  if (!shell || !pane) return;

  state.agentOpen = typeof forceState === 'boolean' ? forceState : !state.agentOpen;

  if (state.agentOpen && window.innerWidth <= 1024) {
    toggleSidebar(false);
  }

  shell.classList.toggle('agent-open', state.agentOpen);
  pane.classList.toggle('open', state.agentOpen);
  pane.setAttribute('aria-hidden', String(!state.agentOpen));

  if (toggleBtn) {
    toggleBtn.classList.toggle('active', state.agentOpen);
    toggleBtn.setAttribute('aria-expanded', String(state.agentOpen));
  }

  if (overlay && window.innerWidth <= 1280) {
    overlay.classList.toggle('open', state.agentOpen || state.sidebarOpen);
  }

  if (state.agentOpen) {
    const input = document.getElementById('ag-agent-input');
    if (input) setTimeout(() => input.focus(), 180);
  }
}

function renderAgentPrompts() {
  const wrap = document.getElementById('ag-agent-prompts');
  if (!wrap) return;
  const strings = t[state.activeLang];

  wrap.innerHTML = strings.agentPrompts.map(p => `
    <button type="button" class="ag-agent-prompt-chip" data-query="${escapeHTML(p.query)}">${escapeHTML(p.label)}</button>
  `).join('');

  wrap.querySelectorAll('.ag-agent-prompt-chip').forEach(btn => {
    btn.addEventListener('click', () => runAgentQuery(btn.dataset.query));
  });
}

function matchAgentIntent(query) {
  const q = query.toLowerCase();
  const replies = t[state.activeLang].agentReplies;

  if (/java|junit|sufra|pipeline|virtual thread|design pattern|maven|اختبار|جافا/.test(q)) {
    return {
      text: replies.java,
      files: ['sufra.json', 'transaction_pipeline.json', 'skills.json']
    };
  }
  if (/backend|ledger|mosanada|django|aldaleel|stock|idempot|sql|postgres|api|خلفية|مساندة|الدليل/.test(q)) {
    return {
      text: replies.backend,
      files: ['mosanada.json', 'aldaleel_raqamee.json']
    };
  }
  if (/kontainar|medflow|otasky|nexflow|erp|saas|fullstack|full-stack|laravel|منظومة|منصة/.test(q)) {
    return {
      text: replies.fullstack,
      files: ['kontainar.json', 'medflow.json', 'otasky.json', 'nexflow.json']
    };
  }
  if (/ai|llm|groq|openai|claude|skill|sprint|insight|hireflow|proposligo|ذكاء/.test(q)) {
    return {
      text: replies.ai,
      files: ['interactive_sprint_builder.json', 'insight_agent.json', 'hireflow.json', 'proposligo.json']
    };
  }
  if (/exp|raya|xpilot|mega serve|pencil|banque|educat|gpa|university|خبرة|تعليم|تخرج/.test(q)) {
    return {
      text: replies.experience,
      files: ['experience.csv', 'education.txt']
    };
  }
  if (/skill|stack|tech|lang|framework|مهار|تقني/.test(q)) {
    return {
      text: replies.skills,
      files: ['skills.json']
    };
  }
  if (/contact|email|hire|remote|linkedin|github|تواصل|وظف/.test(q)) {
    return {
      text: replies.contact,
      files: ['contact_me.js']
    };
  }
  return {
    text: replies.overview,
    files: ['about_me.md', 'sufra.json', 'transaction_pipeline.json', 'mosanada.json']
  };
}

function appendAgentWelcome() {
  const feed = document.getElementById('ag-agent-feed');
  if (!feed) return;
  const strings = t[state.activeLang];
  feed.innerHTML = `
    <div class="ag-agent-msg ag-agent-msg-bot">
      <div class="ag-agent-msg-meta"><i data-lucide="sparkles" style="width:12px;height:12px;"></i> ${escapeHTML(strings.agentTitle)}</div>
      <p>${escapeHTML(strings.agentWelcome)}</p>
    </div>
  `;
  refreshIcons();
}

function runAgentQuery(queryText) {
  const feed = document.getElementById('ag-agent-feed');
  if (!feed || !queryText.trim()) return;
  const strings = t[state.activeLang];

  // User bubble
  const userEl = document.createElement('div');
  userEl.className = 'ag-agent-msg ag-agent-msg-user';
  userEl.textContent = queryText.trim();
  feed.appendChild(userEl);

  // Orchestrator trace block
  const traceEl = document.createElement('div');
  traceEl.className = 'ag-agent-trace';
  const steps = [strings.agentTraceRoute, strings.agentTraceScan, strings.agentTraceSynth];
  traceEl.innerHTML = steps.map((label, idx) => `
    <div class="ag-trace-step" data-step="${idx}">
      <span class="ag-trace-dot"></span>
      <span>${escapeHTML(label)}</span>
    </div>
  `).join('');
  feed.appendChild(traceEl);
  feed.scrollTop = feed.scrollHeight;

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const delay = reducedMotion ? 0 : 140;

  const runStep = (idx) => {
    const stepEl = traceEl.querySelector(`[data-step="${idx}"]`);
    if (stepEl) stepEl.classList.add('done');

    if (idx < steps.length - 1) {
      setTimeout(() => runStep(idx + 1), delay);
      return;
    }

    const result = matchAgentIntent(queryText);
    const botEl = document.createElement('div');
    botEl.className = 'ag-agent-msg ag-agent-msg-bot ag-fade-in';

    const fileChips = result.files.map(fid => `
      <button type="button" class="ag-agent-file-chip" data-open-file="${escapeHTML(fid)}">
        <i data-lucide="file-code" style="width:12px;height:12px;"></i>
        <span>${escapeHTML(fid)}</span>
      </button>
    `).join('');

    botEl.innerHTML = `
      <div class="ag-agent-msg-meta"><i data-lucide="sparkles" style="width:12px;height:12px;"></i> ${escapeHTML(strings.agentTitle)}</div>
      <p>${formatSimpleMarkdown(result.text)}</p>
      <div class="ag-agent-file-chips">${fileChips}</div>
    `;

    botEl.querySelectorAll('[data-open-file]').forEach(btn => {
      btn.addEventListener('click', () => {
        openTab(btn.dataset.openFile);
        if (window.innerWidth <= 1280) toggleAgentPanel(false);
      });
    });

    feed.appendChild(botEl);
    refreshIcons();
    feed.scrollTop = feed.scrollHeight;
  };

  setTimeout(() => runStep(0), reducedMotion ? 0 : 80);
}

function initAgentPanel() {
  renderAgentPrompts();
  appendAgentWelcome();

  const toggleBtn = document.getElementById('ag-agent-toggle');
  if (toggleBtn) toggleBtn.addEventListener('click', () => toggleAgentPanel());

  const closeBtn = document.getElementById('ag-agent-close');
  if (closeBtn) closeBtn.addEventListener('click', () => toggleAgentPanel(false));

  const statusAgentBtn = document.getElementById('ag-status-agent');
  if (statusAgentBtn) statusAgentBtn.addEventListener('click', () => toggleAgentPanel());

  const form = document.getElementById('ag-agent-form');
  const input = document.getElementById('ag-agent-input');
  if (form && input) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = input.value.trim();
      if (!val) return;
      input.value = '';
      runAgentQuery(val);
    });
  }
}

// ── Terminal Simulator ──
const terminalCommands = {
  help: {
    en: 'Available commands: help, ls, ls projects, cat [file], skills, projects, agent, contact, theme [dark/light], lang [en/ar], clear',
    ar: 'الأوامر المتاحة: help, ls, ls projects, cat [file], skills, projects, agent, contact, theme [dark/light], lang [en/ar], clear'
  },
  invalid: {
    en: 'Command not found. Type "help" for available commands.',
    ar: 'الأمر غير موجود. اكتب "help" لعرض قائمة الأوامر المتاحة.'
  }
};

function initTerminal() {
  const termBody = document.getElementById('ag-terminal-output');
  const termInput = document.getElementById('ag-terminal-input');
  if (!termBody || !termInput) return;

  termBody.innerHTML = `<div class="term-line term-welcome">${escapeHTML(t[state.activeLang].terminalWelcome)}</div>`;

  termInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const line = termInput.value.trim();
      termInput.value = '';
      if (!line) return;

      state.terminalHistory.push(line);
      state.terminalHistoryIndex = state.terminalHistory.length;
      executeTerminalCommand(line);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (state.terminalHistoryIndex > 0) {
        state.terminalHistoryIndex--;
        termInput.value = state.terminalHistory[state.terminalHistoryIndex];
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (state.terminalHistoryIndex < state.terminalHistory.length - 1) {
        state.terminalHistoryIndex++;
        termInput.value = state.terminalHistory[state.terminalHistoryIndex];
      } else {
        state.terminalHistoryIndex = state.terminalHistory.length;
        termInput.value = '';
      }
    }
  });
}

function executeTerminalCommand(cmdLine) {
  const termBody = document.getElementById('ag-terminal-output');
  const strings = t[state.activeLang];

  const inputLine = document.createElement('div');
  inputLine.className = 'term-line';
  inputLine.innerHTML = `<span class="term-prompt">${escapeHTML(strings.terminalPrompt)}</span> <span>${escapeHTML(cmdLine)}</span>`;
  termBody.appendChild(inputLine);

  const tokens = cmdLine.split(/\s+/);
  const cmd = tokens[0].toLowerCase();
  const args = tokens.slice(1);

  let responseHTML = '';

  switch (cmd) {
    case 'help':
      responseHTML = `<div>${escapeHTML(terminalCommands.help[state.activeLang])}</div>`;
      break;

    case 'clear':
      termBody.innerHTML = '';
      return;

    case 'agent':
      toggleAgentPanel(true);
      responseHTML = `<div style="color:#a78bfa;">${state.activeLang === 'ar' ? 'تم فتح لوحة المنسّق الذكي (Orchestrator).' : 'Agent Orchestrator panel opened.'}</div>`;
      break;

    case 'ls':
      if (args[0] && args[0].replace(/\/$/, '') === 'projects') {
        responseHTML = `<div class="term-grid">${projectFiles().map(p =>
          `<button type="button" class="term-link-btn" data-open-file="${escapeHTML(p.id)}">${escapeHTML(p.id)}</button>`
        ).join('')}</div>`;
      } else {
        responseHTML = `<div class="term-grid">
          ${filesList().map(f => `<button type="button" class="term-link-btn" data-open-file="${escapeHTML(f.id)}">${escapeHTML(f.id)}</button>`).join('')}
          <span class="term-item-dir">projects/</span>
        </div>`;
      }
      break;

    case 'theme':
      if (args[0] === 'dark' || args[0] === 'light') {
        applyTheme(args[0]);
        responseHTML = `<div>${state.activeLang === 'ar' ? 'تم تغيير المظهر إلى' : 'Theme changed to'} ${escapeHTML(args[0])}</div>`;
      } else {
        responseHTML = `<div>Usage: theme [dark/light]. Current: ${escapeHTML(state.activeTheme)}</div>`;
      }
      break;

    case 'lang':
      if (args[0] === 'en' || args[0] === 'ar') {
        applyLang(args[0]);
        responseHTML = `<div>Language changed to ${escapeHTML(args[0])}</div>`;
      } else {
        responseHTML = `<div>Usage: lang [en/ar]. Current: ${escapeHTML(state.activeLang)}</div>`;
      }
      break;

    case 'contact': {
      const p = profileData();
      responseHTML = `<div>
        <strong>Email:</strong> <a href="mailto:${escapeHTML(p.email)}">${escapeHTML(p.email)}</a><br/>
        <strong>LinkedIn:</strong> <a href="${escapeHTML(p.linkedin)}" target="_blank" rel="noopener noreferrer">${escapeHTML(p.linkedin)}</a><br/>
        <strong>GitHub:</strong> <a href="${escapeHTML(p.github)}" target="_blank" rel="noopener noreferrer">${escapeHTML(p.github)}</a>
      </div>`;
      break;
    }

    case 'cat':
      if (!args[0]) {
        responseHTML = `<div>Usage: cat [filename]</div>`;
      } else {
        const cleanName = args[0].replace(/^projects\//, '');
        const content = getRawFileContent(cleanName, state.activeLang);
        if (content) {
          responseHTML = `<pre class="term-cat-out">${escapeHTML(content)}</pre>`;
          if (getFileMeta(cleanName)) openTab(cleanName);
        } else {
          responseHTML = `<div class="term-error">File not found: ${escapeHTML(args[0])}</div>`;
        }
      }
      break;

    case 'skills': {
      const s = skillsData();
      responseHTML = `<div class="term-skills-list">
        <strong>${escapeHTML(strings.skillsLanguages)}:</strong> ${escapeHTML(s.languages.join(', '))}<br/>
        <strong>${escapeHTML(strings.skillsBackend)}:</strong> ${escapeHTML(s.backend.join(', '))}<br/>
        <strong>${escapeHTML(strings.skillsTesting)}:</strong> ${escapeHTML(s.testing.join(', '))}<br/>
        <strong>${escapeHTML(strings.skillsFrontend)}:</strong> ${escapeHTML(s.frontend.join(', '))}<br/>
        <strong>${escapeHTML(strings.skillsDatabases)}:</strong> ${escapeHTML(s.databases_orms.join(', '))}<br/>
        <strong>${escapeHTML(strings.skillsCloud)}:</strong> ${escapeHTML(s.cloud_devops.join(', '))}<br/>
        <strong>${escapeHTML(strings.skillsIntegrations)}:</strong> ${escapeHTML(s.integrations.join(', '))}<br/>
        <strong>${escapeHTML(strings.skillsAI)}:</strong> ${escapeHTML(s.ai_integrations.join(', '))}
      </div>`;
      break;
    }

    case 'projects':
      responseHTML = `
        <table class="term-table">
          <thead>
            <tr>
              <th>Project</th>
              <th>Tier</th>
              <th>Stack</th>
            </tr>
          </thead>
          <tbody>
            ${projectFiles().map(p => `
              <tr class="term-clickable-row" data-open-file="${escapeHTML(p.id)}">
                <td style="color:#a78bfa;">${escapeHTML(strings.projects[p.key].title.split('—')[0].trim())}</td>
                <td>${escapeHTML(p.tier)}</td>
                <td>${escapeHTML(p.stack.slice(0, 3).join(', '))}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      `;
      break;

    default:
      responseHTML = `<div class="term-error">${escapeHTML(terminalCommands.invalid[state.activeLang])}</div>`;
  }

  const outputLine = document.createElement('div');
  outputLine.className = 'term-output-block';
  outputLine.innerHTML = responseHTML;
  outputLine.querySelectorAll('[data-open-file]').forEach(el => {
    el.addEventListener('click', () => openTab(el.dataset.openFile));
  });
  termBody.appendChild(outputLine);

  const container = document.getElementById('ag-terminal-body');
  if (container) container.scrollTop = container.scrollHeight;
}

// ── Mobile/Tablet Sidebar Drawer ──
function toggleSidebar(forceState) {
  const sidebar = document.getElementById('ag-sidebar');
  const overlay = document.getElementById('ag-sidebar-overlay');
  if (!sidebar || !overlay) return;

  state.sidebarOpen = typeof forceState === 'boolean' ? forceState : !state.sidebarOpen;
  if (state.sidebarOpen && window.innerWidth <= 1280 && state.agentOpen) {
    toggleAgentPanel(false);
  }

  sidebar.classList.toggle('open', state.sidebarOpen);
  overlay.classList.toggle('open', state.sidebarOpen || (state.agentOpen && window.innerWidth <= 1280));
}

function setTerminalCollapsed(collapsed) {
  const termBodyWrap = document.getElementById('ag-terminal-body-wrap');
  const termCollapseBtn = document.getElementById('ag-terminal-collapse-btn');
  const agShell = document.getElementById('ag-shell');

  state.terminalCollapsed = collapsed;
  if (termBodyWrap) termBodyWrap.style.display = collapsed ? 'none' : 'flex';
  if (agShell) agShell.style.setProperty('--terminal-h', collapsed ? '32px' : `${state.terminalHeight}px`);
  if (termCollapseBtn) termCollapseBtn.style.transform = collapsed ? 'rotate(180deg)' : 'rotate(0deg)';
}

// ── Startup Initialization ──
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initLang();

  state.activeLang = document.documentElement.lang || 'en';
  state.activeTheme = document.documentElement.getAttribute('data-theme') || 'light';
  updateThemeIcon(state.activeTheme);

  window.addEventListener('langChanged', (e) => {
    state.activeLang = e.detail.lang;
    updateShellTranslations();
    renderTabs();
    renderActiveFile();
    appendAgentWelcome();
    const welcome = document.querySelector('.term-welcome');
    if (welcome) welcome.textContent = t[state.activeLang].terminalWelcome;
  });

  window.addEventListener('themeChanged', (e) => {
    state.activeTheme = e.detail.theme;
    updateThemeIcon(state.activeTheme);
  });

  // Folder accordion toggles
  document.querySelectorAll('.ag-folder-toggle').forEach(el => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      const sublist = el.nextElementSibling;
      const arrow = el.querySelector('.ag-folder-arrow');
      if (!sublist) return;
      const willCollapse = !sublist.classList.contains('collapsed');
      sublist.classList.toggle('collapsed', willCollapse);
      if (arrow) arrow.style.transform = willCollapse ? 'rotate(0deg)' : 'rotate(90deg)';
    });
  });

  // Static root file nodes
  document.querySelectorAll('#ag-root-sublist > .ag-file-node').forEach(node => {
    node.addEventListener('click', () => {
      const fileId = node.dataset.id;
      if (fileId) {
        openTab(fileId);
        if (window.innerWidth <= 1024) toggleSidebar(false);
      }
    });
  });

  // Tablet/Mobile topbar menu toggle
  const sidebarToggleBtn = document.getElementById('ag-sidebar-toggle');
  if (sidebarToggleBtn) {
    sidebarToggleBtn.addEventListener('click', () => toggleSidebar());
  }

  // Theme & Lang buttons
  const themeToggleBtn = document.getElementById('ag-theme-toggle');
  if (themeToggleBtn) themeToggleBtn.addEventListener('click', () => toggleTheme());

  const langToggleBtn = document.getElementById('ag-lang-toggle');
  if (langToggleBtn) langToggleBtn.addEventListener('click', () => toggleLang());

  // Editor Code / Preview toggles
  const btnCode = document.getElementById('ag-btn-code-mode');
  const btnPreview = document.getElementById('ag-btn-preview-mode');
  if (btnCode) {
    btnCode.addEventListener('click', () => {
      state.editorMode = 'code';
      renderActiveFile();
    });
  }
  if (btnPreview) {
    btnPreview.addEventListener('click', () => {
      state.editorMode = 'preview';
      renderActiveFile();
    });
  }

  // Global keyboard shortcuts (Ctrl+K / Cmd+K & Escape)
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      const input = document.getElementById('ag-search-input');
      if (input) input.focus();
    } else if (e.key === 'Escape') {
      const results = document.getElementById('ag-search-results');
      if (results) results.classList.add('hidden');
      if (state.sidebarOpen) toggleSidebar(false);
      if (state.agentOpen && window.innerWidth <= 1280) toggleAgentPanel(false);
    }
  });

  // Click anywhere on terminal header to collapse/expand
  const termHeader = document.getElementById('ag-terminal-header');
  if (termHeader) {
    termHeader.addEventListener('click', () => setTerminalCollapsed(!state.terminalCollapsed));
  }

  // Drawer overlay click
  const overlay = document.getElementById('ag-sidebar-overlay');
  if (overlay) {
    overlay.addEventListener('click', () => {
      toggleSidebar(false);
      if (window.innerWidth <= 1280) toggleAgentPanel(false);
    });
  }

  // Mobile footer nav
  document.querySelectorAll('.ag-footer-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.key;
      document.querySelectorAll('.ag-footer-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      if (key === 'files') {
        toggleSidebar(true);
      } else if (key === 'editor') {
        toggleSidebar(false);
        toggleAgentPanel(false);
      } else if (key === 'agent') {
        toggleAgentPanel(true);
      } else if (key === 'run') {
        toggleSidebar(false);
        toggleAgentPanel(false);
        setTerminalCollapsed(false);
        const termInput = document.getElementById('ag-terminal-input');
        if (termInput) termInput.focus();
      } else if (key === 'settings') {
        toggleSidebar(false);
        toggleAgentPanel(false);
        openTab('contact_me.js');
      }
    });
  });

  setupSearch();
  initTerminal();
  initAgentPanel();
  updateShellTranslations();
  openTab('about_me.md');

  // Collapse terminal on small viewports initially to maximize reading area
  if (window.innerWidth < 640) {
    setTerminalCollapsed(true);
  }
});
