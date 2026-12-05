(function () {
  "use strict";

  const data = window.RESUME_DATA;
  if (!data) return;

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderSectionHeader(indexLabel, title, subtitle) {
    return `
      <div class="mb-8">
        <div class="inline-flex items-center gap-3">
          <span class="px-3 py-1 rounded-full font-mono text-xs font-medium bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/25">
            ${escapeHtml(indexLabel)}
          </span>
          <span class="w-10 h-px bg-sky-500/40"></span>
        </div>
        <h2 class="font-display text-3xl sm:text-4xl font-bold tracking-tight mt-3 text-slate-900 dark:text-slate-50">
          ${escapeHtml(title)}
        </h2>
        <p class="mt-2 max-w-2xl text-base text-slate-600 dark:text-slate-400 leading-relaxed">
          ${escapeHtml(subtitle)}
        </p>
      </div>
    `;
  }

  function renderBadge(label, colorHex) {
    const customStyle = colorHex
      ? `style="border-color: ${colorHex}45; background-color: ${colorHex}14; color: ${colorHex};"`
      : "";
    const defaultClasses = colorHex
      ? "px-2.5 py-1 rounded-lg font-mono text-xs border"
      : "px-2.5 py-1 rounded-lg font-mono text-xs bg-sky-500/10 text-sky-700 dark:text-sky-300 border border-sky-500/25";
    return `<span class="${defaultClasses}" ${customStyle}>${escapeHtml(label)}</span>`;
  }

  function metricIconSvg(type) {
    const icons = {
      timeline:
        '<path stroke-linecap="round" stroke-linejoin="round" d="M3 17l6-6 4 4 8-8m0 0h-5m5 0v5" />',
      layers:
        '<path stroke-linecap="round" stroke-linejoin="round" d="M12 2L2 7l10 5 10-5-10-5zm0 9l10-5M2 12l10 5 10-5M2 17l10 5 10-5" />',
      zap: '<path stroke-linecap="round" stroke-linejoin="round" d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />',
      shield:
        '<path stroke-linecap="round" stroke-linejoin="round" d="M12 2l8 4v6c0 5.25-3.4 9.74-8 11-4.6-1.26-8-5.75-8-11V6l8-4zm-2 10l2 2 4-4" />',
    };
    return `<svg class="w-5 h-5 text-sky-500 dark:text-sky-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">${icons[type] || icons.layers}</svg>`;
  }

  function renderHero() {
    const { profile } = data;
    const container = document.getElementById("hero-container");
    if (!container) return;

    container.innerHTML = `
      <div class="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 font-mono text-xs">
        <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
        <span>${escapeHtml(profile.title)} • ${escapeHtml(profile.location)}</span>
      </div>

      <h1 class="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mt-5 text-slate-900 dark:text-slate-50">
        ${escapeHtml(profile.name)}
      </h1>

      <p class="mt-3 max-w-3xl font-display text-xl sm:text-2xl font-medium text-sky-600 dark:text-sky-400 leading-snug">
        ${escapeHtml(profile.tagline)}
      </p>

      <p class="mt-5 max-w-4xl text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
        ${escapeHtml(profile.summary)}
      </p>

      <div class="mt-6 flex flex-wrap gap-2">
        ${profile.coreCompetencies.map((item) => renderBadge(item)).join("")}
      </div>

      <div class="mt-8 flex flex-wrap gap-3">
        <a
          href="#projects"
          class="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-sm transition-colors shadow-sm"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
          </svg>
          Explore Projects
        </a>
        <a
          href="${escapeHtml(profile.resumeUrl)}"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-300 dark:border-slate-700 hover:border-sky-500 text-slate-800 dark:text-slate-100 font-semibold text-sm transition-colors"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 16v-12m0 12l-4-4m4 4l4-4M4 20h16" />
          </svg>
          Download Resume
        </a>
        <a
          href="#contact"
          class="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-300 dark:border-slate-700 hover:border-sky-500 text-slate-800 dark:text-slate-100 font-semibold text-sm transition-colors"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3 8l9 6 9-6M5 6h14a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2z" />
          </svg>
          Get in Touch
        </a>
      </div>

      <div class="mt-11 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        ${profile.metrics
          .map(
            (m) => `
          <div class="p-4 rounded-2xl bg-white dark:bg-brand-darkCard border border-slate-200 dark:border-slate-800 flex items-center gap-3.5">
            <div class="p-2.5 rounded-xl bg-sky-500/10 shrink-0">
              ${metricIconSvg(m.icon)}
            </div>
            <div>
              <p class="font-display font-bold text-lg text-slate-900 dark:text-slate-50">${escapeHtml(m.value)}</p>
              <p class="text-xs text-slate-600 dark:text-slate-400">${escapeHtml(m.label)}</p>
            </div>
          </div>
        `
          )
          .join("")}
      </div>
    `;
  }

  function renderExperiences() {
    const container = document.getElementById("experience-container");
    if (!container) return;

    const cards = data.experiences
      .map((exp, index) => {
        const initiallyExpanded = index === 0;
        const bullets = exp.highlights
          .map((item, idx) => {
            const hiddenClass = !initiallyExpanded && idx >= 3 ? "hidden extra-bullet" : "";
            return `
              <li class="${hiddenClass} flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                <span class="mt-2 w-1.5 h-1.5 rounded-full bg-sky-400 shrink-0"></span>
                <span>${escapeHtml(item)}</span>
              </li>
            `;
          })
          .join("");

        const toggleBtn =
          exp.highlights.length > 3
            ? `
            <button
              type="button"
              class="exp-toggle-btn mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-sky-600 dark:text-sky-400 hover:underline"
              data-exp-index="${index}"
              data-expanded="${initiallyExpanded}"
              data-total="${exp.highlights.length}"
            >
              ${
                initiallyExpanded
                  ? "Show fewer responsibilities"
                  : `Show all ${exp.highlights.length} responsibilities`
              }
            </button>
          `
            : "";

        return `
          <article class="exp-card p-6 sm:p-7 rounded-2xl bg-white dark:bg-brand-darkCard border border-slate-200 dark:border-slate-800">
            <div class="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div class="flex flex-wrap items-center gap-2.5">
                  <h3 class="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-50">
                    ${escapeHtml(exp.company)}
                  </h3>
                  ${
                    exp.isCurrent
                      ? '<span class="px-2.5 py-0.5 rounded-full font-mono text-xs bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">Current</span>'
                      : ""
                  }
                </div>
                <p class="mt-1 text-base font-medium text-sky-600 dark:text-sky-400">
                  ${escapeHtml(exp.role)} • ${escapeHtml(exp.location)}
                </p>
              </div>
              <span class="px-3 py-1.5 rounded-lg font-mono text-xs bg-sky-500/10 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200">
                ${escapeHtml(exp.period)}
              </span>
            </div>

            <ul class="mt-5 space-y-2.5" id="exp-list-${index}">
              ${bullets}
            </ul>

            ${toggleBtn}

            <div class="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-2">
              ${exp.techTags.map((tag) => renderBadge(tag)).join("")}
            </div>
          </article>
        `;
      })
      .join("");

    container.innerHTML = `
      ${renderSectionHeader(
        "01 // EXPERIENCE",
        "Work Experience",
        "Over 6 years progressing from Junior Software Engineer to Senior Flutter Engineer across enterprise CRM, fintech, AI wellness, and on-demand delivery systems."
      )}
      <div class="space-y-5">${cards}</div>
    `;

    container.querySelectorAll(".exp-toggle-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const index = btn.getAttribute("data-exp-index");
        const total = btn.getAttribute("data-total");
        const isExpanded = btn.getAttribute("data-expanded") === "true";
        const list = document.getElementById(`exp-list-${index}`);
        if (!list) return;

        list.querySelectorAll(".extra-bullet").forEach((li) => {
          li.classList.toggle("hidden", isExpanded);
        });
        const nextState = !isExpanded;
        btn.setAttribute("data-expanded", String(nextState));
        btn.textContent = nextState
          ? "Show fewer responsibilities"
          : `Show all ${total} responsibilities`;
      });
    });
  }

  function renderProjects() {
    const container = document.getElementById("projects-container");
    if (!container) return;

    const cards = data.projects
      .map(
        (project) => `
        <article
          class="project-card p-6 sm:p-7 rounded-2xl bg-white dark:bg-brand-darkCard border border-slate-200 dark:border-slate-800 flex flex-col justify-between"
        >
          <div>
            <p class="font-mono text-xs font-semibold uppercase tracking-wider" style="color: ${project.accent}">
              ${escapeHtml(project.domain)}
            </p>
            <h3 class="font-display text-2xl font-bold mt-1 text-slate-900 dark:text-slate-50">
              ${escapeHtml(project.title)}
            </h3>
            <p class="text-sm font-semibold text-slate-700 dark:text-slate-300 mt-1">
              ${escapeHtml(project.subtitle)}
            </p>
            <p class="mt-3 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              ${escapeHtml(project.overview)}
            </p>

            <ul class="mt-4 space-y-2">
              ${project.keyHighlights
                .slice(0, 2)
                .map(
                  (h) => `
                <li class="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  <span class="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0" style="background-color: ${project.accent}"></span>
                  <span>${escapeHtml(h)}</span>
                </li>
              `
                )
                .join("")}
            </ul>

            <div class="mt-4 flex flex-wrap gap-2">
              ${project.techStack.slice(0, 6).map((tech) => renderBadge(tech, project.accent)).join("")}
            </div>
          </div>

          <div class="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              class="open-project-btn inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors"
              style="background-color: ${project.accent}1A; color: ${project.accent};"
              data-project-id="${escapeHtml(project.id)}"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M4 7h16M4 12h16M4 17h10" />
              </svg>
              View Architecture &amp; Contributions
            </button>
          </div>
        </article>
      `
      )
      .join("");

    container.innerHTML = `
      ${renderSectionHeader(
        "02 // FEATURED PROJECTS",
        "Production Systems & Case Studies",
        "End-to-end mobile ecosystems engineered with custom Method Channels, multi-tenant architectures, AI workflows, and enterprise-grade security."
      )}
      <div class="grid grid-cols-1 md:grid-cols-2 gap-5">${cards}</div>
    `;

    container.querySelectorAll(".open-project-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-project-id");
        const project = data.projects.find((p) => p.id === id);
        if (project) openProjectModal(project);
      });
    });
  }

  function renderSkills() {
    const container = document.getElementById("skills-container");
    if (!container) return;

    const cards = data.skillCategories
      .map(
        (cat) => `
        <article class="p-6 rounded-2xl bg-white dark:bg-brand-darkCard border border-slate-200 dark:border-slate-800">
          <h3 class="font-display text-lg font-bold text-slate-900 dark:text-slate-50">
            ${escapeHtml(cat.title)}
          </h3>
          <div class="mt-4 flex flex-wrap gap-2">
            ${cat.skills.map((skill) => renderBadge(skill)).join("")}
          </div>
        </article>
      `
      )
      .join("");

    container.innerHTML = `
      ${renderSectionHeader(
        "03 // TECHNICAL SKILLS",
        "Engineering Stack & Capabilities",
        "Languages, state management frameworks, databases, mobile security protocols, and automated delivery pipelines."
      )}
      <div class="grid grid-cols-1 md:grid-cols-2 gap-5">${cards}</div>
    `;
  }

  function renderEducation() {
    const container = document.getElementById("education-container");
    if (!container) return;
    const { education } = data;

    container.innerHTML = `
      ${renderSectionHeader(
        "04 // EDUCATION",
        "Academic Background",
        "Undergraduate engineering foundation in Computer Science."
      )}
      <div class="p-6 sm:p-7 rounded-2xl bg-white dark:bg-brand-darkCard border border-slate-200 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div class="flex items-start gap-4">
          <div class="p-3.5 rounded-xl bg-sky-500/10 text-sky-500 dark:text-sky-400 shrink-0">
            <svg class="w-7 h-7" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 14l9-5-9-5-9 5 9 5zm0 0v6m-6-3v3c0 1.66 2.69 3 6 3s6-1.34 6-3v-3" />
            </svg>
          </div>
          <div>
            <h3 class="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-50">
              ${escapeHtml(education.institution)} (${escapeHtml(education.university)})
            </h3>
            <p class="mt-1 text-base text-sky-600 dark:text-sky-400 font-medium">
              ${escapeHtml(education.degree)} • ${escapeHtml(education.location)}
            </p>
          </div>
        </div>
        <div class="flex flex-wrap gap-2.5">
          <span class="px-3.5 py-2 rounded-lg font-mono text-xs bg-sky-500/10 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200">
            ${escapeHtml(education.period)}
          </span>
          <span class="px-3.5 py-2 rounded-lg font-mono text-xs bg-sky-500/10 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200">
            GPA: ${escapeHtml(education.gpa)}
          </span>
        </div>
      </div>
    `;
  }

  function renderFooter() {
    const container = document.getElementById("footer-container");
    if (!container) return;
    const { profile } = data;

    container.innerHTML = `
      ${renderSectionHeader(
        "05 // CONTACT",
        "Let's Build Something High-Performance",
        "Open to Senior Flutter / Mobile Architect roles, cross-platform consulting, and technical leadership opportunities."
      )}
      <div class="flex flex-wrap gap-3">
        <a
          href="mailto:${escapeHtml(profile.email)}"
          class="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-sm transition-colors shadow-sm"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3 8l9 6 9-6M5 6h14a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2z" />
          </svg>
          ${escapeHtml(profile.email)}
        </a>
        <a
          href="${escapeHtml(profile.resumeUrl)}"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-300 dark:border-slate-700 hover:border-sky-500 text-slate-800 dark:text-slate-100 font-semibold text-sm transition-colors"
        >
          Download Resume PDF
        </a>
        ${
          profile.githubUrl
            ? `
          <a
            href="${escapeHtml(profile.githubUrl)}"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-300 dark:border-slate-700 hover:border-sky-500 text-slate-800 dark:text-slate-100 font-semibold text-sm transition-colors"
          >
            GitHub
          </a>
        `
            : ""
        }
        ${
          profile.linkedinUrl
            ? `
          <a
            href="${escapeHtml(profile.linkedinUrl)}"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-300 dark:border-slate-700 hover:border-sky-500 text-slate-800 dark:text-slate-100 font-semibold text-sm transition-colors"
          >
            LinkedIn
          </a>
        `
            : ""
        }
      </div>

      <div class="mt-10 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 text-sm text-slate-500 dark:text-slate-400">
        <p>© ${new Date().getFullYear()} ${escapeHtml(profile.name)} • Built with HTML, Tailwind CSS &amp; JavaScript</p>
        <p>${escapeHtml(profile.location)}</p>
      </div>
    `;
  }

  // Project Modal Controls
  const modal = document.getElementById("project-modal");
  const modalDomain = document.getElementById("modal-project-domain");
  const modalTitle = document.getElementById("modal-project-title");
  const modalSubtitle = document.getElementById("modal-project-subtitle");
  const modalBody = document.getElementById("project-modal-body");
  const modalCloseBtn = document.getElementById("project-modal-close");
  const modalBackdrop = document.getElementById("project-modal-backdrop");

  function openProjectModal(project) {
    if (!modal || !modalBody) return;
    modalDomain.textContent = project.domain;
    modalDomain.style.color = project.accent;
    modalTitle.textContent = project.title;
    modalSubtitle.textContent = project.subtitle;

    modalBody.innerHTML = `
      <p class="text-base text-slate-600 dark:text-slate-300 leading-relaxed">${escapeHtml(project.overview)}</p>
      <div>
        <h4 class="font-display text-lg font-bold text-slate-900 dark:text-slate-50 mb-3">Architecture &amp; Product Highlights</h4>
        <ul class="space-y-2.5">
          ${project.keyHighlights
            .map(
              (item) => `
            <li class="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              <span class="mt-2 w-1.5 h-1.5 rounded-full shrink-0" style="background-color: ${project.accent}"></span>
              <span>${escapeHtml(item)}</span>
            </li>
          `
            )
            .join("")}
        </ul>
      </div>
      <div>
        <h4 class="font-display text-lg font-bold text-slate-900 dark:text-slate-50 mb-3">Technical Contributions</h4>
        <ul class="space-y-2.5">
          ${project.technicalContributions
            .map(
              (item) => `
            <li class="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              <span class="mt-2 w-1.5 h-1.5 rounded-full shrink-0" style="background-color: ${project.accent}"></span>
              <span>${escapeHtml(item)}</span>
            </li>
          `
            )
            .join("")}
        </ul>
      </div>
      <div>
        <h4 class="font-display text-lg font-bold text-slate-900 dark:text-slate-50 mb-3">Tech Stack</h4>
        <div class="flex flex-wrap gap-2">
          ${project.techStack.map((tech) => renderBadge(tech, project.accent)).join("")}
        </div>
      </div>
    `;

    modal.classList.remove("hidden");
    modal.classList.add("flex");
    document.body.style.overflow = "hidden";
  }

  function closeProjectModal() {
    if (!modal) return;
    modal.classList.add("hidden");
    modal.classList.remove("flex");
    document.body.style.overflow = "";
  }

  modalCloseBtn?.addEventListener("click", closeProjectModal);
  modalBackdrop?.addEventListener("click", closeProjectModal);

  // Mobile Drawer Controls
  const drawer = document.getElementById("mobile-drawer");
  const menuBtn = document.getElementById("mobile-menu-btn");
  const drawerCloseBtn = document.getElementById("mobile-drawer-close");
  const drawerBackdrop = document.getElementById("mobile-drawer-backdrop");

  function openDrawer() {
    drawer?.classList.remove("hidden");
    drawer?.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeDrawer() {
    drawer?.classList.add("hidden");
    drawer?.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  menuBtn?.addEventListener("click", openDrawer);
  drawerCloseBtn?.addEventListener("click", closeDrawer);
  drawerBackdrop?.addEventListener("click", closeDrawer);
  document.querySelectorAll(".mobile-nav-link").forEach((link) => {
    link.addEventListener("click", closeDrawer);
  });

  // Theme Toggle
  const themeToggleBtn = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");

  function syncThemeIcon() {
    if (!themeIcon) return;
    const isDark = document.documentElement.classList.contains("dark");
    themeIcon.innerHTML = isDark
      ? '<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>'
      : '<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" /></svg>';
  }

  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme === "light") {
    document.documentElement.classList.remove("dark");
  }
  syncThemeIcon();

  themeToggleBtn?.addEventListener("click", () => {
    const isDark = document.documentElement.classList.toggle("dark");
    localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
    syncThemeIcon();
  });

  // Scroll-to-Top & Escape Key
  const scrollTopBtn = document.getElementById("scroll-top-btn");
  window.addEventListener("scroll", () => {
    if (!scrollTopBtn) return;
    scrollTopBtn.classList.toggle("hidden", window.scrollY < 420);
  });
  scrollTopBtn?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeProjectModal();
      closeDrawer();
    }
  });

  // Render All Sections
  renderHero();
  renderExperiences();
  renderProjects();
  renderSkills();
  renderEducation();
  renderFooter();
})();
