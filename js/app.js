(function () {
  "use strict";

  const data = window.RESUME_DATA;
  if (!data) return;

  const prefersReducedMotion =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const canHover =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(hover: hover)").matches;

  const ACCENT_TOKENS = [
    "var(--accent-sky)",
    "var(--accent-indigo)",
    "var(--accent-emerald)",
    "var(--accent-rose)",
    "var(--accent-amber)",
  ];

  const HEX_TO_VAR = {
    "#38BDF8": "var(--accent-sky)",
    "#818CF8": "var(--accent-indigo)",
    "#34D399": "var(--accent-emerald)",
    "#F59E0B": "var(--accent-amber)",
    "#FB7185": "var(--accent-rose)",
    "#A78BFA": "var(--accent-violet)",
    "#F97316": "var(--accent-orange)",
    "#FB923C": "var(--accent-orange)",
  };

  function resolveAccent(colorOrVar) {
    if (!colorOrVar) return "var(--accent-sky)";
    const upper = String(colorOrVar).toUpperCase();
    return HEX_TO_VAR[upper] || colorOrVar;
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderSectionHeader(indexLabel, title, subtitle, accentColor = "var(--accent-sky)") {
    const accent = resolveAccent(accentColor);
    return `
      <div class="reveal mb-10">
        <div class="inline-flex items-center gap-3">
          <span
            class="accent-badge px-2.5 py-1 rounded-full font-mono text-[11px] font-medium tracking-wide border"
            style="--badge-accent: ${accent};"
          >
            ${escapeHtml(indexLabel)}
          </span>
          <span
            class="w-10 h-px"
            style="background: linear-gradient(90deg, ${accent}, transparent);"
          ></span>
        </div>
        <h2 class="font-display text-3xl sm:text-4xl font-bold tracking-tight mt-3 text-slate-900 dark:text-slate-50">
          ${escapeHtml(title)}
        </h2>
        <p class="mt-2 max-w-2xl text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
          ${escapeHtml(subtitle)}
        </p>
      </div>
    `;
  }

  function renderBadge(label, accentColor) {
    if (accentColor) {
      const accent = resolveAccent(accentColor);
      return `<span class="accent-badge px-2.5 py-1 rounded-lg font-mono text-[11px] border" style="--badge-accent: ${accent};">${escapeHtml(label)}</span>`;
    }
    return `<span class="px-2.5 py-1 rounded-lg font-mono text-[11px] bg-slate-100 dark:bg-white/[0.04] text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-white/[0.08]">${escapeHtml(label)}</span>`;
  }

  // Non-blocking Toast Notification
  const toastEl = document.getElementById("toast-notification");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.remove("hidden");
    window.requestAnimationFrame(() => {
      toastEl.classList.add("is-visible");
    });
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove("is-visible");
      window.setTimeout(() => {
        toastEl.classList.add("hidden");
      }, prefersReducedMotion ? 0 : 220);
    }, 2400);
  }

  function copyEmailToClipboard() {
    const email = data.profile.email;
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard
        .writeText(email)
        .then(() => showToast(`Copied ${email} to clipboard`))
        .catch(() => showToast(`Email: ${email}`));
      return;
    }
    showToast(`Email: ${email}`);
  }

  // Keyboard Focus Trap Utility
  function getFocusableElements(container) {
    if (!container) return [];
    return Array.from(
      container.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    ).filter((el) => !el.classList.contains("hidden"));
  }

  function handleTrapTab(container, event) {
    if (event.key !== "Tab") return;
    const focusables = getFocusableElements(container);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function renderPhonePreviewScreen(project) {
    const mockups = {
      "pharma-crm": `
        <div class="p-3.5 rounded-2xl bg-sky-500/[0.07] border border-sky-400/25">
          <div class="flex items-center justify-between text-[10px] font-mono text-sky-400">
            <span>GEO-FENCE ACTIVE</span>
            <span>HIVE OFFLINE SYNC</span>
          </div>
          <div class="mt-3 flex items-center justify-center py-3 relative">
            <span class="w-16 h-16 rounded-full border border-sky-400/45 absolute animate-radar"></span>
            <span class="w-16 h-16 rounded-full border border-sky-400/30 absolute animate-radar-delayed"></span>
            <div class="w-10 h-10 rounded-full bg-sky-400/20 border border-sky-400 flex items-center justify-center text-sky-300">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 21s-6-5.33-6-10a6 6 0 1112 0c0 4.67-6 10-6 10z" />
                <circle cx="12" cy="11" r="2" />
              </svg>
            </div>
          </div>
          <div class="mt-2 grid grid-cols-2 gap-2 text-[10px]">
            <div class="p-2 rounded-lg bg-white/[0.04] border border-white/[0.08]">
              <p class="text-slate-400">Auth</p>
              <p class="font-mono text-sky-200 mt-0.5">Azure AD OIDC</p>
            </div>
            <div class="p-2 rounded-lg bg-white/[0.04] border border-white/[0.08]">
              <p class="text-slate-400">Security</p>
              <p class="font-mono text-sky-200 mt-0.5">Root + Screen Lock</p>
            </div>
          </div>
        </div>
      `,
      vitbite: `
        <div class="p-3.5 rounded-2xl bg-emerald-500/[0.07] border border-emerald-400/25">
          <div class="flex items-center justify-between text-[10px] font-mono text-emerald-400">
            <span>AI MACRO ENGINE</span>
            <span>REVENUECAT PRO</span>
          </div>
          <div class="mt-3 flex items-center gap-3.5">
            <svg class="w-16 h-16 shrink-0 -rotate-90" viewBox="0 0 64 64">
              <circle cx="32" cy="32" r="26" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="6" />
              <circle cx="32" cy="32" r="26" fill="none" stroke="#34D399" stroke-width="6" stroke-linecap="round" stroke-dasharray="163" stroke-dashoffset="36" class="animate-sparkline" />
            </svg>
            <div class="space-y-1 text-[10px] flex-1">
              <div class="flex justify-between"><span class="text-slate-400">Protein</span><span class="font-mono text-emerald-200">128g</span></div>
              <div class="flex justify-between"><span class="text-slate-400">Carbs</span><span class="font-mono text-emerald-200">184g</span></div>
              <div class="flex justify-between"><span class="text-slate-400">Fats</span><span class="font-mono text-emerald-200">52g</span></div>
            </div>
          </div>
          <div class="mt-3 px-2.5 py-1.5 rounded-lg bg-emerald-500/15 border border-emerald-400/30 font-mono text-[10px] text-emerald-300">
            Supabase Google &amp; Apple OAuth
          </div>
        </div>
      `,
      square: `
        <div class="p-3.5 rounded-2xl bg-indigo-500/[0.08] border border-indigo-400/25">
          <div class="flex items-center justify-between text-[10px] font-mono text-indigo-300">
            <span>ORDER BOOK WS</span>
            <span>AES-256 + PINNING</span>
          </div>
          <div class="mt-3 py-1">
            <svg class="w-full h-16" viewBox="0 0 200 64" fill="none">
              <path
                d="M4 50 L34 42 L60 46 L88 26 L116 32 L144 14 L172 20 L196 8"
                stroke="#818CF8"
                stroke-width="2.5"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="animate-sparkline"
              />
            </svg>
          </div>
          <div class="mt-1 grid grid-cols-2 gap-2 text-[10px]">
            <div class="p-2 rounded-lg bg-white/[0.04] border border-white/[0.08]">
              <p class="text-slate-400">KYC Flow</p>
              <p class="font-mono text-indigo-200 mt-0.5">DigiLocker API</p>
            </div>
            <div class="p-2 rounded-lg bg-white/[0.04] border border-white/[0.08]">
              <p class="text-slate-400">Support</p>
              <p class="font-mono text-indigo-200 mt-0.5">Zendesk Bridge</p>
            </div>
          </div>
        </div>
      `,
      "oh-demand-food-delivery": `
        <div class="p-3.5 rounded-2xl bg-amber-500/[0.07] border border-amber-400/25">
          <div class="flex items-center justify-between text-[10px] font-mono text-amber-400">
            <span>3-APP ECOSYSTEM</span>
            <span>LIVE POLYLINE</span>
          </div>
          <div class="mt-3 py-1">
            <svg class="w-full h-16" viewBox="0 0 200 64" fill="none">
              <path
                d="M16 48 C56 48, 70 16, 114 24 C146 30, 160 14, 184 16"
                stroke="#F59E0B"
                stroke-width="2.5"
                stroke-linecap="round"
                class="animate-route-flow"
              />
              <circle cx="16" cy="48" r="4.5" fill="#F59E0B" />
              <circle cx="184" cy="16" r="4.5" fill="#34D399" />
            </svg>
          </div>
          <div class="mt-1 grid grid-cols-3 gap-1.5 text-[9.5px] font-mono text-center">
            <div class="py-1.5 rounded-lg bg-white/[0.04] text-amber-200">Customer</div>
            <div class="py-1.5 rounded-lg bg-white/[0.04] text-amber-200">Driver</div>
            <div class="py-1.5 rounded-lg bg-white/[0.04] text-amber-200">Kitchen</div>
          </div>
        </div>
      `,
      grocegear: `
        <div class="p-3.5 rounded-2xl bg-rose-500/[0.07] border border-rose-400/25">
          <div class="flex items-center justify-between text-[10px] font-mono text-rose-400">
            <span>GROCERY + GENIE</span>
            <span>LIVE DISPATCH</span>
          </div>
          <div class="mt-3 py-1">
            <svg class="w-full h-16" viewBox="0 0 200 64" fill="none">
              <path
                d="M22 44 C64 44, 78 18, 118 28 C144 35, 160 20, 178 20"
                stroke="#FB7185"
                stroke-width="2.5"
                stroke-linecap="round"
                class="animate-route-flow"
              />
              <circle cx="22" cy="44" r="5" fill="#FB7185" />
              <circle cx="118" cy="28" r="4" fill="#FBBF24" />
              <circle cx="178" cy="20" r="5" fill="#34D399" />
            </svg>
          </div>
          <div class="mt-1 grid grid-cols-2 gap-1.5 text-[9.5px] font-mono text-center">
            <div class="py-1.5 px-1 rounded-lg bg-white/[0.04] border border-white/[0.06] text-rose-200">Customer App</div>
            <div class="py-1.5 px-1 rounded-lg bg-white/[0.04] border border-white/[0.06] text-rose-200">Genie / Driver</div>
          </div>
        </div>
      `,
      imfu: `
        <div class="p-3.5 rounded-2xl bg-orange-500/[0.08] border border-orange-400/25">
          <div class="flex items-center justify-between text-[10px] font-mono text-orange-300">
            <span>B2B PHARMA</span>
            <span>24×7 SUPPLY</span>
          </div>
          <div class="mt-2.5 p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08]">
            <div class="flex items-center justify-between gap-2 text-[10px]">
              <span class="font-semibold text-slate-100">Strip SKU Catalog</span>
              <span class="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[9px]">In Stock</span>
            </div>
            <div class="mt-1.5 flex items-center gap-1.5 text-[9px] font-mono">
              <span class="px-1.5 py-0.5 rounded bg-sky-500/15 text-sky-300">Limited</span>
              <span class="px-1.5 py-0.5 rounded bg-rose-500/15 text-rose-300">No Stock</span>
              <span class="px-1.5 py-0.5 rounded bg-orange-500/20 text-orange-200 ml-auto">MRP · PTR</span>
            </div>
          </div>
          <div class="mt-2 grid grid-cols-3 gap-1 text-[9.5px] font-mono text-center">
            <div class="py-1.5 rounded-lg bg-orange-500/25 border border-orange-400/35 text-orange-200">Pending</div>
            <div class="py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.06] text-slate-300">Processing</div>
            <div class="py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.06] text-emerald-300">Completed</div>
          </div>
          <div class="mt-2 flex items-center justify-between text-[9.5px] font-mono text-orange-200/85">
            <span>OTP Auth</span>
            <span>•</span>
            <span>Expiry &amp; Return</span>
            <span>•</span>
            <span>Schemes</span>
          </div>
        </div>
      `,
    };

    return `
      <div class="phone-screen-stage space-y-3">
        <div>
          <span class="font-mono text-[10px] uppercase tracking-wider" style="color: ${project.accent}">
            ${escapeHtml(project.domain)}
          </span>
          <h3 class="font-display text-lg font-bold text-slate-50 mt-0.5">
            ${escapeHtml(project.title)}
          </h3>
          <p class="text-[11px] text-slate-400 leading-snug mt-0.5">
            ${escapeHtml(project.subtitle)}
          </p>
        </div>

        ${mockups[project.id] || ""}

        <button
          type="button"
          id="phone-inspect-btn"
          data-project-id="${escapeHtml(project.id)}"
          class="w-full py-2 px-3 rounded-xl text-[11px] font-semibold flex items-center justify-center gap-1.5 transition-colors"
          style="background-color: ${project.accent}24; color: ${project.accent}; border: 1px solid ${project.accent}48;"
        >
          <span>Inspect Architecture</span>
          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14m-6-6l6 6-6 6" />
          </svg>
        </button>
      </div>
    `;
  }

  function renderHero() {
    const { profile } = data;
    const container = document.getElementById("hero-container");
    if (!container) return;

    const shortLabels = {
      "pharma-crm": "Pharma",
      vitbite: "VitBite",
      square: "Square",
      "oh-demand-food-delivery": "Food",
      grocegear: "Groce",
      imfu: "IMFU",
    };

    const metricAccents = [
      "var(--accent-sky)",
      "var(--accent-indigo)",
      "var(--accent-emerald)",
      "var(--accent-amber)",
    ];
    const initialProject = data.projects[0];

    container.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <!-- Left Minimalist Narrative (Clean Above-the-Fold Hierarchy) -->
        <div class="lg:col-span-7">
          <div class="accent-badge inline-flex items-center gap-2.5 px-3 py-1 rounded-full border font-mono text-[11px]" style="--badge-accent: var(--accent-emerald);">
            <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>${escapeHtml(profile.title)} • ${escapeHtml(profile.location)}</span>
          </div>

          <h1 class="hero-name-gradient font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mt-5">
            ${escapeHtml(profile.name)}
          </h1>

          <p class="mt-3 max-w-2xl font-display text-lg sm:text-xl font-medium leading-snug" style="color: var(--accent-sky);">
            ${escapeHtml(profile.tagline)}
          </p>

          <p class="mt-4 max-w-2xl text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            ${escapeHtml(profile.summary)}
          </p>

          <!-- Primary CTAs Raised Above Competency Tags -->
          <div class="mt-7 flex flex-wrap gap-3">
            <a
              href="#projects"
              class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 via-cyan-400 to-indigo-500 hover:brightness-110 text-slate-950 font-semibold text-sm transition-all shadow-md shadow-sky-500/20"
            >
              <span>Explore Projects</span>
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14m-6-6l6 6-6 6" />
              </svg>
            </a>
            <a
              href="${escapeHtml(profile.resumeUrl)}"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-white/[0.14] hover:border-sky-500 bg-white/70 dark:bg-white/[0.03] text-slate-800 dark:text-slate-100 font-semibold text-sm transition-colors"
            >
              Download Resume
            </a>
            <a
              href="#contact"
              class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-white/[0.14] hover:border-indigo-500 bg-white/70 dark:bg-white/[0.03] text-slate-800 dark:text-slate-100 font-semibold text-sm transition-colors"
            >
              Contact
            </a>
          </div>

          <!-- Core Architecture Strip -->
          <div class="mt-7">
            <p class="font-mono text-[10px] uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-2.5">
              Core Architecture &amp; Specialties
            </p>
            <div class="flex flex-wrap gap-1.5">
              ${profile.coreCompetencies
                .map((item, idx) =>
                  renderBadge(item, ACCENT_TOKENS[idx % ACCENT_TOKENS.length])
                )
                .join("")}
            </div>
          </div>

          <!-- Color-Coded Metrics Strip -->
          <div class="mt-8 pt-6 border-t border-slate-200/80 dark:border-white/[0.08] grid grid-cols-2 sm:grid-cols-4 gap-4">
            ${profile.metrics
              .map((m, idx) => {
                const color = metricAccents[idx % metricAccents.length];
                return `
              <div class="pl-3 border-l-2" style="border-color: ${color};">
                <p class="font-display font-bold text-lg" style="color: ${color};">${escapeHtml(m.value)}</p>
                <p class="text-[11.5px] text-slate-600 dark:text-slate-400 leading-snug mt-0.5">${escapeHtml(m.label)}</p>
              </div>
            `;
              })
              .join("")}
          </div>
        </div>

        <!-- Right Interactive Mobile Runtime Simulator -->
        <div class="lg:col-span-5 flex justify-center lg:justify-end">
          <div id="device-simulator" class="phone-tilt-stage w-full max-w-[320px]">
            <div id="phone-ambient-glow" class="phone-ambient-glow" style="--phone-accent: ${initialProject.accent};"></div>
            <div id="phone-shell" class="phone-shell">
              <div class="phone-screen">
                <!-- Mobile Status Bar & Dynamic Island -->
                <div class="px-4 pt-3 pb-2 flex items-center justify-between text-[10px] font-mono text-slate-400">
                  <span class="text-emerald-400">60.0 FPS</span>
                  <div class="phone-dynamic-island flex items-center justify-end px-2">
                    <span class="w-2 h-2 rounded-full bg-emerald-400/90"></span>
                  </div>
                  <span class="text-sky-400">DART 3</span>
                </div>

                <!-- Live App Preview Stage -->
                <div
                  id="phone-screen-stage"
                  role="tabpanel"
                  class="px-4 py-3 min-h-[292px] flex flex-col justify-center"
                >
                  ${renderPhonePreviewScreen(initialProject)}
                </div>

                <!-- Mini Mobile App Dock / Accessible Tablist -->
                <div
                  role="tablist"
                  aria-label="Featured mobile app previews"
                  class="px-2 py-2.5 border-t border-white/[0.08] bg-white/[0.02] grid gap-1"
                  style="grid-template-columns: repeat(${data.projects.length > 5 ? 3 : data.projects.length}, minmax(0, 1fr));"
                >
                  ${data.projects
                    .map(
                      (p, idx) => `
                    <button
                      type="button"
                      role="tab"
                      aria-selected="${idx === 0 ? "true" : "false"}"
                      aria-controls="phone-screen-stage"
                      class="phone-tab-btn px-1 py-1.5 rounded-lg font-mono text-[9.5px] truncate transition-colors ${
                        idx === 0
                          ? "bg-white/15 text-white font-semibold"
                          : "text-slate-400 hover:text-slate-200"
                      }"
                      data-project-index="${idx}"
                      title="${escapeHtml(p.title)}"
                    >
                      ${escapeHtml(shortLabels[p.id] || p.title)}
                    </button>
                  `
                    )
                    .join("")}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderExperiences() {
    const container = document.getElementById("experience-container");
    if (!container) return;

    const expAccents = [
      "var(--accent-emerald)",
      "var(--accent-sky)",
      "var(--accent-indigo)",
      "var(--accent-amber)",
    ];

    const cards = data.experiences
      .map((exp, index) => {
        const initiallyExpanded = index === 0;
        const accent = expAccents[index % expAccents.length];
        const bullets = exp.highlights
          .map((item, idx) => {
            const hiddenClass = !initiallyExpanded && idx >= 3 ? "hidden extra-bullet" : "";
            return `
              <li class="${hiddenClass} flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                <span class="mt-2 w-1.5 h-1.5 rounded-full shrink-0" style="background-color: ${accent};"></span>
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
              class="exp-toggle-btn mt-4 inline-flex items-center gap-1.5 text-xs font-mono hover:underline"
              style="color: ${accent};"
              aria-expanded="${initiallyExpanded}"
              aria-controls="exp-list-${index}"
              data-exp-index="${index}"
              data-expanded="${initiallyExpanded}"
              data-total="${exp.highlights.length}"
            >
              ${
                initiallyExpanded
                  ? "− Show fewer responsibilities"
                  : `+ Show all ${exp.highlights.length} responsibilities`
              }
            </button>
          `
            : "";

        return `
          <div class="reveal relative pl-7 sm:pl-9" style="--reveal-delay: ${index * 60}ms;">
            <span
              class="absolute left-0 top-7 w-3 h-3 rounded-full border-2"
              style="background-color: ${exp.isCurrent ? accent : "transparent"}; border-color: ${accent};"
            ></span>
            <article
              class="spotlight-card p-6 rounded-2xl bg-white/95 dark:bg-brand-darkCard/90 border border-slate-200/80 dark:border-white/[0.08]"
              style="--spotlight-color: color-mix(in srgb, ${accent} 14%, transparent);"
            >
              <div class="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div class="flex flex-wrap items-center gap-2.5">
                    <h3 class="font-display text-xl font-bold text-slate-900 dark:text-slate-50">
                      ${escapeHtml(exp.company)}
                    </h3>
                    ${
                      exp.isCurrent
                        ? '<span class="accent-badge px-2 py-0.5 rounded-full font-mono text-[10px] border" style="--badge-accent: var(--accent-emerald);">Current</span>'
                        : ""
                    }
                  </div>
                  <p class="mt-0.5 text-sm font-medium" style="color: ${accent};">
                    ${escapeHtml(exp.role)} • ${escapeHtml(exp.location)}
                  </p>
                </div>
                <span
                  class="accent-badge px-2.5 py-1 rounded-lg font-mono text-[11px] border"
                  style="--badge-accent: ${accent};"
                >
                  ${escapeHtml(exp.period)}
                </span>
              </div>

              <ul class="mt-4 space-y-2" id="exp-list-${index}">
                ${bullets}
              </ul>

              ${toggleBtn}

              <div class="mt-5 pt-4 border-t border-slate-100 dark:border-white/[0.06] flex flex-wrap gap-1.5">
                ${exp.techTags.map((tag) => renderBadge(tag, accent)).join("")}
              </div>
            </article>
          </div>
        `;
      })
      .join("");

    container.innerHTML = `
      ${renderSectionHeader(
        "01 // EXPERIENCE",
        "Work Experience",
        "Over 6 years progressing from Junior Software Engineer to Senior Flutter Engineer across enterprise CRM, fintech, AI wellness, and on-demand delivery systems.",
        "var(--accent-sky)"
      )}
      <div class="relative space-y-5 before:content-[''] before:absolute before:left-[5px] before:top-8 before:bottom-8 before:w-px before:bg-gradient-to-b before:from-emerald-400/60 before:via-sky-400/50 before:to-amber-400/40">
        ${cards}
      </div>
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
        btn.setAttribute("aria-expanded", String(nextState));
        btn.textContent = nextState
          ? "− Show fewer responsibilities"
          : `+ Show all ${total} responsibilities`;
      });
    });
  }

  function matchProjectFilter(project, filterKey) {
    if (filterKey === "all") return true;
    const domain = project.domain.toLowerCase();
    if (filterKey === "enterprise") return domain.includes("enterprise") || domain.includes("crm");
    if (filterKey === "ai") return domain.includes("ai") || domain.includes("health");
    if (filterKey === "fintech") return domain.includes("fintech") || domain.includes("crypto");
    if (filterKey === "delivery") return domain.includes("delivery");
    if (filterKey === "medical") return domain.includes("medical") || domain.includes("b2b");
    return true;
  }

  function renderProjects() {
    const container = document.getElementById("projects-container");
    if (!container) return;

    const filterOptions = [
      { key: "all", label: "All Case Studies" },
      { key: "enterprise", label: "Enterprise CRM" },
      { key: "ai", label: "AI & Health" },
      { key: "fintech", label: "Fintech" },
      { key: "delivery", label: "On-Demand Delivery" },
      { key: "medical", label: "B2B Medical" },
    ];

    const cards = data.projects
      .map((project, index) => {
        const accent = resolveAccent(project.accent);
        const extraTechCount = project.techStack.length - 4;
        const hasApps = Array.isArray(project.apps) && project.apps.length > 0;
        const hasModules = Array.isArray(project.modules) && project.modules.length > 0;
        const isWideCard = hasApps || hasModules;
        const subItems = hasApps ? project.apps : hasModules ? project.modules : [];
        const appsMarkup = isWideCard
          ? `
            <div class="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
              ${subItems
                .map(
                  (item) => `
                <div class="p-4 rounded-xl bg-slate-50/90 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.07]">
                  <div class="flex items-center justify-between gap-2">
                    <h4 class="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                      ${escapeHtml(item.name)}
                    </h4>
                    <span class="accent-badge px-2 py-0.5 rounded-md font-mono text-[10px] border shrink-0" style="--badge-accent: ${accent};">
                      ${escapeHtml(item.role)}
                    </span>
                  </div>
                  <p class="mt-1.5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    ${escapeHtml(item.description)}
                  </p>
                </div>
              `
                )
                .join("")}
            </div>
          `
          : "";
        return `
        <article
          class="project-card-item ${isWideCard ? "md:col-span-2" : ""} reveal spotlight-card p-6 sm:p-7 rounded-2xl bg-white/95 dark:bg-brand-darkCard/90 border border-slate-200/80 dark:border-white/[0.08] flex flex-col justify-between"
          data-project-id="${escapeHtml(project.id)}"
          style="--reveal-delay: ${index * 70}ms; --spotlight-color: color-mix(in srgb, ${accent} 16%, transparent); border-top: 2px solid ${accent};"
        >
          <div>
            <div class="flex items-center justify-between gap-2">
              <p class="font-mono text-[11px] font-semibold uppercase tracking-wider" style="color: ${accent}">
                ${escapeHtml(project.domain)}
              </p>
              <span class="w-2.5 h-2.5 rounded-full" style="background-color: ${accent};"></span>
            </div>
            <h3 class="font-display text-2xl font-bold mt-2 text-slate-900 dark:text-slate-50">
              ${escapeHtml(project.title)}
            </h3>
            <p class="text-sm font-medium text-slate-700 dark:text-slate-300 mt-1">
              ${escapeHtml(project.subtitle)}
            </p>
            <p class="mt-3 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              ${escapeHtml(project.overview)}
            </p>

            ${appsMarkup}

            <ul class="mt-4 ${isWideCard ? "grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2" : "space-y-2"}">
              ${project.keyHighlights
                .slice(0, isWideCard ? 4 : 2)
                .map(
                  (h) => `
                <li class="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  <span class="mt-2 w-1.5 h-1.5 rounded-full shrink-0" style="background-color: ${accent}"></span>
                  <span>${escapeHtml(h)}</span>
                </li>
              `
                )
                .join("")}
            </ul>

            <div class="mt-4 flex flex-wrap gap-1.5">
              ${project.techStack.slice(0, isWideCard ? project.techStack.length : 4).map((tech) => renderBadge(tech, accent)).join("")}
              ${
                !isWideCard && extraTechCount > 0
                  ? `<span class="px-2 py-1 rounded-lg font-mono text-[11px] text-slate-500 dark:text-slate-400">+${extraTechCount}</span>`
                  : ""
              }
            </div>
          </div>

          <div class="mt-6 pt-4 border-t border-slate-100 dark:border-white/[0.06] flex flex-wrap items-center gap-3">
            <button
              type="button"
              class="open-project-btn accent-badge inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-opacity hover:opacity-90"
              style="--badge-accent: ${accent};"
              data-project-id="${escapeHtml(project.id)}"
            >
              <span>View Architecture &amp; Contributions</span>
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14m-6-6l6 6-6 6" />
              </svg>
            </button>
            ${
              project.storeUrl
                ? `
              <a
                href="${escapeHtml(project.storeUrl)}"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border border-slate-300 dark:border-white/[0.14] text-slate-700 dark:text-slate-200 hover:border-orange-500/60 transition-colors"
              >
                <span>${escapeHtml(project.storeLabel || "View Store Listing")}</span>
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M14 5h5m0 0v5m0-5L10 14M5 7v11a1 1 0 001 1h11" />
                </svg>
              </a>
            `
                : ""
            }
          </div>
        </article>
      `;
      })
      .join("");

    container.innerHTML = `
      ${renderSectionHeader(
        "02 // FEATURED PROJECTS",
        "Production Systems & Case Studies",
        "End-to-end mobile ecosystems engineered with custom Method Channels, multi-tenant architectures, AI workflows, and enterprise-grade security.",
        "var(--accent-indigo)"
      )}
      <div class="reveal mb-6 flex flex-wrap gap-2" role="group" aria-label="Filter projects by domain">
        ${filterOptions
          .map(
            (opt, idx) => `
          <button
            type="button"
            class="filter-chip ${idx === 0 ? "is-active" : ""} px-3.5 py-1.5 rounded-xl font-mono text-xs border border-slate-200 dark:border-white/[0.08] text-slate-600 dark:text-slate-300 hover:border-sky-500/40"
            data-filter="${escapeHtml(opt.key)}"
            aria-pressed="${idx === 0 ? "true" : "false"}"
          >
            ${escapeHtml(opt.label)}
          </button>
        `
          )
          .join("")}
      </div>
      <div id="projects-grid" class="grid grid-cols-1 md:grid-cols-2 gap-5">${cards}</div>
    `;

    container.querySelectorAll(".open-project-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-project-id");
        const project = data.projects.find((p) => p.id === id);
        if (project) openProjectModal(project, btn);
      });
    });

    container.querySelectorAll(".filter-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        const key = chip.getAttribute("data-filter") || "all";
        container.querySelectorAll(".filter-chip").forEach((btn) => {
          const active = btn === chip;
          btn.classList.toggle("is-active", active);
          btn.setAttribute("aria-pressed", String(active));
        });

        container.querySelectorAll(".project-card-item").forEach((card) => {
          const id = card.getAttribute("data-project-id");
          const project = data.projects.find((p) => p.id === id);
          const visible = project ? matchProjectFilter(project, key) : true;
          card.classList.toggle("hidden", !visible);
          if (visible) card.classList.add("is-visible");
        });
      });
    });
  }

  function renderSkills() {
    const container = document.getElementById("skills-container");
    if (!container) return;

    const cards = data.skillCategories
      .map((cat, index) => {
        const accent = ACCENT_TOKENS[index % ACCENT_TOKENS.length];
        return `
        <article
          class="reveal spotlight-card p-6 rounded-2xl bg-white/95 dark:bg-brand-darkCard/90 border border-slate-200/80 dark:border-white/[0.08]"
          style="--reveal-delay: ${index * 60}ms; --spotlight-color: color-mix(in srgb, ${accent} 14%, transparent); border-top: 2px solid ${accent};"
        >
          <div class="flex items-center gap-2.5">
            <span class="w-2.5 h-2.5 rounded-full" style="background-color: ${accent};"></span>
            <h3 class="font-display text-base font-bold text-slate-900 dark:text-slate-50">
              ${escapeHtml(cat.title)}
            </h3>
          </div>
          <div class="mt-4 flex flex-wrap gap-1.5">
            ${cat.skills.map((skill) => renderBadge(skill, accent)).join("")}
          </div>
        </article>
      `;
      })
      .join("");

    container.innerHTML = `
      ${renderSectionHeader(
        "03 // TECHNICAL SKILLS",
        "Engineering Stack & Capabilities",
        "Languages, state management frameworks, databases, mobile security protocols, and automated delivery pipelines.",
        "var(--accent-emerald)"
      )}
      <div class="grid grid-cols-1 md:grid-cols-2 gap-5">${cards}</div>
    `;
  }

  function renderEducation() {
    const container = document.getElementById("education-container");
    if (!container) return;
    const { education } = data;
    const accent = "var(--accent-amber)";

    container.innerHTML = `
      ${renderSectionHeader(
        "04 // EDUCATION",
        "Academic Background",
        "Undergraduate engineering foundation in Computer Science.",
        accent
      )}
      <div
        class="reveal spotlight-card p-6 sm:p-7 rounded-2xl bg-white/95 dark:bg-brand-darkCard/90 border border-slate-200/80 dark:border-white/[0.08] flex flex-col md:flex-row md:items-center justify-between gap-5"
        style="--spotlight-color: color-mix(in srgb, ${accent} 14%, transparent); border-left: 3px solid ${accent};"
      >
        <div class="flex items-start gap-4">
          <div class="accent-badge p-3 rounded-xl shrink-0 border" style="--badge-accent: ${accent};">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 14l9-5-9-5-9 5 9 5zm0 0v6m-6-3v3c0 1.66 2.69 3 6 3s6-1.34 6-3v-3" />
            </svg>
          </div>
          <div>
            <h3 class="font-display text-xl font-bold text-slate-900 dark:text-slate-50">
              ${escapeHtml(education.institution)} (${escapeHtml(education.university)})
            </h3>
            <p class="mt-1 text-sm sm:text-base font-medium" style="color: ${accent};">
              ${escapeHtml(education.degree)} • ${escapeHtml(education.location)}
            </p>
          </div>
        </div>
        <div class="flex flex-wrap gap-2">
          <span class="accent-badge px-3 py-1.5 rounded-lg font-mono text-xs border" style="--badge-accent: ${accent};">
            ${escapeHtml(education.period)}
          </span>
          <span class="accent-badge px-3 py-1.5 rounded-lg font-mono text-xs border" style="--badge-accent: ${accent};">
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
        "Open to Senior Flutter / Mobile Architect roles, cross-platform consulting, and technical leadership opportunities.",
        "var(--accent-violet)"
      )}
      <div class="reveal flex flex-wrap gap-3">
        <a
          href="mailto:${escapeHtml(profile.email)}"
          class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 via-cyan-400 to-indigo-500 hover:brightness-110 text-slate-950 font-semibold text-sm transition-all shadow-md shadow-sky-500/20"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3 8l9 6 9-6M5 6h14a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2z" />
          </svg>
          ${escapeHtml(profile.email)}
        </a>
        <button
          id="copy-email-btn"
          type="button"
          class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-white/[0.14] hover:border-emerald-500 bg-white/70 dark:bg-white/[0.03] text-slate-800 dark:text-slate-100 font-semibold text-sm transition-colors"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
          Copy Email
        </button>
        <a
          href="${escapeHtml(profile.resumeUrl)}"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-300 dark:border-white/[0.14] hover:border-sky-500 bg-white/70 dark:bg-white/[0.03] text-slate-800 dark:text-slate-100 font-semibold text-sm transition-colors"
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
            class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-300 dark:border-white/[0.14] hover:border-indigo-500 bg-white/70 dark:bg-white/[0.03] text-slate-800 dark:text-slate-100 font-semibold text-sm transition-colors"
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
            class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-300 dark:border-white/[0.14] hover:border-emerald-500 bg-white/70 dark:bg-white/[0.03] text-slate-800 dark:text-slate-100 font-semibold text-sm transition-colors"
          >
            LinkedIn
          </a>
        `
            : ""
        }
      </div>

      <div class="mt-10 pt-6 border-t border-slate-200/80 dark:border-white/[0.08] flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-slate-500 dark:text-slate-400">
        <p>© ${new Date().getFullYear()} ${escapeHtml(profile.name)} • Built with HTML, Tailwind CSS &amp; JavaScript</p>
        <p>${escapeHtml(profile.location)}</p>
      </div>
    `;

    const copyBtn = document.getElementById("copy-email-btn");
    copyBtn?.addEventListener("click", copyEmailToClipboard);
  }

  // Project Modal Controls (with focus trapping & restoration)
  const modal = document.getElementById("project-modal");
  const modalDomain = document.getElementById("modal-project-domain");
  const modalTitle = document.getElementById("modal-project-title");
  const modalSubtitle = document.getElementById("modal-project-subtitle");
  const modalBody = document.getElementById("project-modal-body");
  const modalCloseBtn = document.getElementById("project-modal-close");
  const modalBackdrop = document.getElementById("project-modal-backdrop");
  let isModalOpen = false;
  let lastModalTrigger = null;

  function openProjectModal(project, triggerEl) {
    if (!modal || !modalBody) return;
    lastModalTrigger = triggerEl || document.activeElement;
    isModalOpen = true;
    const accent = resolveAccent(project.accent);

    modalDomain.textContent = project.domain;
    modalDomain.style.color = accent;
    modalTitle.textContent = project.title;
    modalSubtitle.textContent = project.subtitle;

    const hasApps = Array.isArray(project.apps) && project.apps.length > 0;
    const hasModules = Array.isArray(project.modules) && project.modules.length > 0;
    const modalSubItems = hasApps ? project.apps : hasModules ? project.modules : [];
    const modalSubHeading = hasApps ? "Ecosystem Applications" : "Core Functional Modules";

    const statsSection =
      Array.isArray(project.stats) && project.stats.length > 0
        ? `
      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
        ${project.stats
          .map(
            (stat) => `
          <div class="p-3 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.08]">
            <p class="font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">${escapeHtml(stat.label)}</p>
            <p class="mt-0.5 text-xs font-semibold text-slate-900 dark:text-slate-100 break-words">${escapeHtml(stat.value)}</p>
          </div>
        `
          )
          .join("")}
      </div>
    `
        : "";

    const appsSection =
      modalSubItems.length > 0
        ? `
      <div>
        <h4 class="font-display text-lg font-bold text-slate-900 dark:text-slate-50 mb-3">${modalSubHeading}</h4>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          ${modalSubItems
            .map(
              (item) => `
            <div class="p-4 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.08]">
              <div class="flex items-start justify-between gap-2">
                <h5 class="font-display text-base font-bold text-slate-900 dark:text-slate-50">${escapeHtml(item.name)}</h5>
                <span class="accent-badge px-2 py-0.5 rounded-md font-mono text-[10px] border shrink-0" style="--badge-accent: ${accent};">${escapeHtml(item.role)}</span>
              </div>
              <p class="mt-2 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">${escapeHtml(item.description)}</p>
              ${
                Array.isArray(item.features) && item.features.length
                  ? `
                <ul class="mt-3 space-y-1.5">
                  ${item.features
                    .map(
                      (feat) => `
                    <li class="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                      <span class="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0" style="background-color: ${accent}"></span>
                      <span>${escapeHtml(feat)}</span>
                    </li>
                  `
                    )
                    .join("")}
                </ul>
              `
                  : ""
              }
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    `
        : "";

    const storeActionSection = project.storeUrl
      ? `
      <div class="pt-4 border-t border-slate-200/80 dark:border-white/[0.08] flex flex-wrap gap-3">
        <a
          href="${escapeHtml(project.storeUrl)}"
          target="_blank"
          rel="noopener noreferrer"
          class="accent-badge inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border transition-opacity hover:opacity-90"
          style="--badge-accent: ${accent};"
        >
          <span>${escapeHtml(project.storeLabel || "View Store Listing")}</span>
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M14 5h5m0 0v5m0-5L10 14M5 7v11a1 1 0 001 1h11" />
          </svg>
        </a>
      </div>
    `
      : "";

    modalBody.innerHTML = `
      <p class="text-base text-slate-600 dark:text-slate-300 leading-relaxed">${escapeHtml(project.overview)}</p>
      ${statsSection}
      ${appsSection}
      <div>
        <h4 class="font-display text-lg font-bold text-slate-900 dark:text-slate-50 mb-3">Architecture &amp; Product Highlights</h4>
        <ul class="space-y-2.5">
          ${project.keyHighlights
            .map(
              (item) => `
            <li class="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              <span class="mt-2 w-1.5 h-1.5 rounded-full shrink-0" style="background-color: ${accent}"></span>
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
              <span class="mt-2 w-1.5 h-1.5 rounded-full shrink-0" style="background-color: ${accent}"></span>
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
          ${project.techStack.map((tech) => renderBadge(tech, accent)).join("")}
        </div>
      </div>
      ${storeActionSection}
    `;

    modalBody.scrollTop = 0;
    modal.classList.remove("hidden");
    modal.classList.add("flex");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    window.requestAnimationFrame(() => {
      if (isModalOpen) {
        modal.classList.add("is-open");
        modalCloseBtn?.focus?.();
      }
    });
  }

  function closeProjectModal() {
    if (!modal || !isModalOpen) return;
    isModalOpen = false;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    const delay = prefersReducedMotion ? 0 : 230;
    window.setTimeout(() => {
      if (!isModalOpen) {
        modal.classList.add("hidden");
        modal.classList.remove("flex");
        lastModalTrigger?.focus?.();
        lastModalTrigger = null;
      }
    }, delay);
  }

  modalCloseBtn?.addEventListener("click", closeProjectModal);
  modalBackdrop?.addEventListener("click", closeProjectModal);

  // Mobile Drawer Controls (with focus trapping & restoration)
  const drawer = document.getElementById("mobile-drawer");
  const menuBtn = document.getElementById("mobile-menu-btn");
  const drawerCloseBtn = document.getElementById("mobile-drawer-close");
  const drawerBackdrop = document.getElementById("mobile-drawer-backdrop");
  let isDrawerOpen = false;
  let lastDrawerTrigger = null;

  function openDrawer() {
    if (!drawer) return;
    lastDrawerTrigger = document.activeElement || menuBtn;
    isDrawerOpen = true;
    drawer.classList.remove("hidden");
    drawer.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    window.requestAnimationFrame(() => {
      if (isDrawerOpen) {
        drawer.classList.add("is-open");
        drawerCloseBtn?.focus?.();
      }
    });
  }

  function closeDrawer() {
    if (!drawer || !isDrawerOpen) return;
    isDrawerOpen = false;
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    const delay = prefersReducedMotion ? 0 : 250;
    window.setTimeout(() => {
      if (!isDrawerOpen) {
        drawer.classList.add("hidden");
        lastDrawerTrigger?.focus?.();
        lastDrawerTrigger = null;
      }
    }, delay);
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
      ? '<svg class="w-4 h-4 text-amber-300" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>'
      : '<svg class="w-4 h-4 text-indigo-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" /></svg>';
  }

  function toggleTheme() {
    const isDark = document.documentElement.classList.toggle("dark");
    localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
    syncThemeIcon();
    return isDark;
  }

  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme === "light") {
    document.documentElement.classList.remove("dark");
  }
  syncThemeIcon();

  themeToggleBtn?.addEventListener("click", toggleTheme);

  // Command Palette (Cmd/Ctrl + K)
  const cmdPalette = document.getElementById("command-palette");
  const cmdBtn = document.getElementById("cmd-palette-btn");
  const cmdBackdrop = document.getElementById("cmd-palette-backdrop");
  const cmdCloseBtn = document.getElementById("cmd-palette-close");
  const cmdInput = document.getElementById("cmd-palette-input");
  const cmdList = document.getElementById("cmd-palette-list");
  let isCmdOpen = false;
  let lastCmdTrigger = null;
  let cmdActiveIdx = 0;
  let filteredCommands = [];

  function buildCommandItems() {
    const sectionItems = [
      { label: "Go to About", category: "Section", action: () => { window.location.hash = "#about"; } },
      { label: "Go to Work Experience", category: "Section", action: () => { window.location.hash = "#experience"; } },
      { label: "Go to Projects", category: "Section", action: () => { window.location.hash = "#projects"; } },
      { label: "Go to Technical Skills", category: "Section", action: () => { window.location.hash = "#skills"; } },
      { label: "Go to Education", category: "Section", action: () => { window.location.hash = "#education"; } },
      { label: "Go to Contact", category: "Section", action: () => { window.location.hash = "#contact"; } },
    ];

    const projectItems = data.projects.map((p) => ({
      label: `Inspect ${p.title}`,
      category: p.domain,
      action: () => openProjectModal(p, lastCmdTrigger),
    }));

    const actionItems = [
      {
        label: "Toggle Dark / Light Theme",
        category: "Action",
        action: () => {
          const dark = toggleTheme();
          showToast(dark ? "Switched to Dark Mode" : "Switched to Light Mode");
        },
      },
      {
        label: `Copy Email (${data.profile.email})`,
        category: "Action",
        action: copyEmailToClipboard,
      },
      {
        label: "Open Resume PDF",
        category: "Action",
        action: () => window.open?.(data.profile.resumeUrl, "_blank", "noopener"),
      },
    ];

    return [...sectionItems, ...projectItems, ...actionItems];
  }

  function renderCommandList(query = "") {
    if (!cmdList) return;
    const allItems = buildCommandItems();
    const q = query.trim().toLowerCase();
    filteredCommands = q
      ? allItems.filter(
          (item) =>
            item.label.toLowerCase().includes(q) ||
            item.category.toLowerCase().includes(q)
        )
      : allItems;

    if (cmdActiveIdx >= filteredCommands.length) {
      cmdActiveIdx = 0;
    }

    if (!filteredCommands.length) {
      cmdList.innerHTML =
        '<li class="px-3 py-6 text-center text-xs font-mono text-slate-400">No matching commands</li>';
      return;
    }

    cmdList.innerHTML = filteredCommands
      .map((item, idx) => {
        const selected = idx === cmdActiveIdx;
        return `
        <li>
          <button
            type="button"
            role="option"
            aria-selected="${selected}"
            data-cmd-index="${idx}"
            class="cmd-item-btn w-full px-3 py-2.5 rounded-xl flex items-center justify-between text-left text-sm transition-colors ${
              selected
                ? "bg-sky-500/15 text-sky-700 dark:text-sky-300"
                : "text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/[0.05]"
            }"
          >
            <span class="font-medium">${escapeHtml(item.label)}</span>
            <span class="font-mono text-[10px] uppercase tracking-wider text-slate-400">${escapeHtml(item.category)}</span>
          </button>
        </li>
      `;
      })
      .join("");

    cmdList.querySelectorAll(".cmd-item-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-cmd-index"));
        const chosen = filteredCommands[idx];
        if (chosen) {
          closeCommandPalette(false);
          chosen.action();
        }
      });
    });
  }

  function openCommandPalette() {
    if (!cmdPalette) return;
    lastCmdTrigger = document.activeElement || cmdBtn;
    isCmdOpen = true;
    cmdActiveIdx = 0;
    if (cmdInput) cmdInput.value = "";
    renderCommandList("");
    cmdPalette.classList.remove("hidden");
    cmdPalette.classList.add("flex");
    cmdPalette.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    window.requestAnimationFrame(() => {
      if (isCmdOpen) {
        cmdPalette.classList.add("is-open");
        cmdInput?.focus?.();
      }
    });
  }

  function closeCommandPalette(restoreFocus = true) {
    if (!cmdPalette || !isCmdOpen) return;
    isCmdOpen = false;
    cmdPalette.classList.remove("is-open");
    cmdPalette.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    const delay = prefersReducedMotion ? 0 : 220;
    window.setTimeout(() => {
      if (!isCmdOpen) {
        cmdPalette.classList.add("hidden");
        cmdPalette.classList.remove("flex");
        if (restoreFocus) {
          lastCmdTrigger?.focus?.();
        }
        lastCmdTrigger = null;
      }
    }, delay);
  }

  cmdBtn?.addEventListener("click", openCommandPalette);
  cmdCloseBtn?.addEventListener("click", () => closeCommandPalette(true));
  cmdBackdrop?.addEventListener("click", () => closeCommandPalette(true));
  cmdInput?.addEventListener("input", (event) => {
    cmdActiveIdx = 0;
    renderCommandList(event.target.value);
  });
  cmdInput?.addEventListener("keydown", (event) => {
    if (!filteredCommands.length) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      cmdActiveIdx = (cmdActiveIdx + 1) % filteredCommands.length;
      renderCommandList(cmdInput.value);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      cmdActiveIdx = (cmdActiveIdx - 1 + filteredCommands.length) % filteredCommands.length;
      renderCommandList(cmdInput.value);
    } else if (event.key === "Enter") {
      event.preventDefault();
      const chosen = filteredCommands[cmdActiveIdx];
      if (chosen) {
        closeCommandPalette(false);
        chosen.action();
      }
    }
  });

  // Isolated Behavioral Modules
  function initDeviceSimulator() {
    const simulator = document.getElementById("device-simulator");
    const phoneShell = document.getElementById("phone-shell");
    const ambientGlow = document.getElementById("phone-ambient-glow");
    const stage = document.getElementById("phone-screen-stage");
    if (!simulator || !stage) return;

    let activeIndex = 0;
    let autoTimer = null;
    let tiltRaf = null;

    function bindInspectButton() {
      const inspectBtn = document.getElementById("phone-inspect-btn");
      inspectBtn?.addEventListener("click", () => {
        const id = inspectBtn.getAttribute("data-project-id");
        const project = data.projects.find((p) => p.id === id);
        if (project) openProjectModal(project, inspectBtn);
      });
    }

    function setActiveProject(index) {
      const project = data.projects[index];
      if (!project) return;
      activeIndex = index;
      stage.innerHTML = renderPhonePreviewScreen(project);
      if (ambientGlow) {
        ambientGlow.style.setProperty("--phone-accent", project.accent);
      }
      bindInspectButton();

      simulator.querySelectorAll(".phone-tab-btn").forEach((btn, idx) => {
        const isActive = idx === index;
        btn.setAttribute("aria-selected", String(isActive));
        btn.classList.toggle("bg-white/15", isActive);
        btn.classList.toggle("text-white", isActive);
        btn.classList.toggle("font-semibold", isActive);
        btn.classList.toggle("text-slate-400", !isActive);
      });
    }

    bindInspectButton();

    simulator.querySelectorAll(".phone-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-project-index"));
        if (!Number.isNaN(idx)) {
          setActiveProject(idx);
          if (autoTimer) {
            window.clearInterval(autoTimer);
            autoTimer = null;
          }
        }
      });
    });

    if (!prefersReducedMotion && data.projects.length > 1) {
      autoTimer = window.setInterval(() => {
        setActiveProject((activeIndex + 1) % data.projects.length);
      }, 4500);

      simulator.addEventListener("mouseenter", () => {
        if (autoTimer) {
          window.clearInterval(autoTimer);
          autoTimer = null;
        }
      });
    }

    if (!prefersReducedMotion && canHover && phoneShell) {
      simulator.addEventListener("mousemove", (event) => {
        if (tiltRaf) return;
        tiltRaf = window.requestAnimationFrame(() => {
          tiltRaf = null;
          const rect = simulator.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          const x = (event.clientX - rect.left) / rect.width - 0.5;
          const y = (event.clientY - rect.top) / rect.height - 0.5;
          phoneShell.classList.add("is-tilting");
          phoneShell.style.transform = `rotateX(${(-y * 8).toFixed(2)}deg) rotateY(${(x * 10).toFixed(2)}deg)`;
        });
      });

      simulator.addEventListener("mouseleave", () => {
        phoneShell.classList.remove("is-tilting");
        phoneShell.style.transform = "";
      });
    }
  }

  function initScrollProgress() {
    const progressEl = document.getElementById("scroll-progress");
    const scrollTopBtn = document.getElementById("scroll-top-btn");
    let ticking = false;

    function update() {
      ticking = false;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (progressEl) {
        const pct = docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0;
        progressEl.style.width = `${pct.toFixed(2)}%`;
      }
      if (scrollTopBtn) {
        scrollTopBtn.classList.toggle("hidden", window.scrollY < 420);
      }
    }

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(update);
        }
      },
      { passive: true }
    );

    scrollTopBtn?.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  function initScrollSpy() {
    const sections = document.querySelectorAll("section[id], footer[id]");
    const navLinks = document.querySelectorAll(".nav-link");
    if (!sections.length || !navLinks.length || typeof IntersectionObserver !== "function") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
  }

  function initScrollReveal() {
    const elements = document.querySelectorAll(".reveal");
    if (!elements.length) return;

    if (prefersReducedMotion || typeof IntersectionObserver !== "function") {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
    );

    elements.forEach((el) => observer.observe(el));
  }

  function initSpotlightCards() {
    if (prefersReducedMotion || !canHover) return;
    document.querySelectorAll(".spotlight-card").forEach((card) => {
      card.addEventListener("mousemove", (event) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mouse-x", `${event.clientX - rect.left}px`);
        card.style.setProperty("--mouse-y", `${event.clientY - rect.top}px`);
      });
    });
  }

  // Global Keyboard Shortcuts & Focus Trapping
  document.addEventListener("keydown", (event) => {
    if (event.key && event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
      event.preventDefault();
      if (isCmdOpen) {
        closeCommandPalette(true);
      } else {
        openCommandPalette();
      }
      return;
    }

    if (event.key === "Escape") {
      closeCommandPalette(true);
      closeProjectModal();
      closeDrawer();
      return;
    }

    if (isModalOpen) handleTrapTab(modal, event);
    if (isDrawerOpen) handleTrapTab(drawer, event);
    if (isCmdOpen) handleTrapTab(cmdPalette, event);
  });

  // Render Sections & Initialize Motion Modules
  renderHero();
  renderExperiences();
  renderProjects();
  renderSkills();
  renderEducation();
  renderFooter();

  initDeviceSimulator();
  initScrollProgress();
  initScrollSpy();
  initScrollReveal();
  initSpotlightCards();
})();
