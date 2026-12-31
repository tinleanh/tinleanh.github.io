/* ============================================================================
   Tin Le Anh — Portfolio Interactions, Filters, Modal, Form & Print CV
   ============================================================================ */

(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* 1. Render Standards Ribbon */
  function renderStandards() {
    const el = document.getElementById("standards-ribbon");
    if (!el) return;
    el.innerHTML = data.standards
      .map((std) => `<span class="standard-pill">${escapeHtml(std)}</span>`)
      .join("");
  }

  /* 2. Render Featured Portfolio & Filter Tabs */
  function initPortfolio() {
    const filterBar = document.getElementById("portfolio-filters");
    const grid = document.getElementById("portfolio-grid");
    if (!grid) return;

    const categories = ["All", "Renewable Energy", "Transport & Infra", "Climate & Tech", "Agro & Industrial", "Remediation & Waste"];
    let activeCat = "All";

    function renderFilters() {
      if (!filterBar) return;
      filterBar.innerHTML = categories.map((cat) => {
        const count = cat === "All"
          ? data.featuredProjects.length
          : data.featuredProjects.filter((p) => p.category === cat).length;
        return `
          <button type="button" class="filter-btn ${cat === activeCat ? "is-active" : ""}" data-cat="${escapeHtml(cat)}">
            <span>${escapeHtml(cat)}</span>
            <span class="filter-count">${count}</span>
          </button>
        `;
      }).join("");

      filterBar.querySelectorAll(".filter-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeCat = btn.getAttribute("data-cat") || "All";
          renderFilters();
          renderGrid();
        });
      });
    }

    function renderGrid() {
      const items = activeCat === "All"
        ? data.featuredProjects
        : data.featuredProjects.filter((p) => p.category === activeCat);

      grid.innerHTML = items.map((proj) => `
        <article class="project-card" role="button" tabindex="0" data-project-id="${escapeHtml(proj.id)}" aria-label="View details for ${escapeHtml(proj.title)}">
          <div class="project-card-top">
            <span class="category-badge" data-cat="${escapeHtml(proj.category)}">${escapeHtml(proj.category)}</span>
            <span class="project-year">${escapeHtml(proj.year)}</span>
          </div>
          <h3>${escapeHtml(proj.title)}</h3>
          <p class="project-card-summary">${escapeHtml(proj.summary)}</p>
          <div class="project-meta-rows">
            <div class="project-meta-line">
              <i data-lucide="landmark"></i>
              <span><strong>${escapeHtml(proj.client)}</strong></span>
            </div>
            <div class="project-meta-line">
              <i data-lucide="map-pin"></i>
              <span>${escapeHtml(proj.country)}</span>
            </div>
          </div>
          <span class="project-card-cta">
            View standards &amp; scope
            <i data-lucide="arrow-right"></i>
          </span>
        </article>
      `).join("");

      if (window.lucide) window.lucide.createIcons({ nodes: grid.querySelectorAll("[data-lucide]") });

      grid.querySelectorAll(".project-card").forEach((card) => {
        const open = () => openProjectModal(card.getAttribute("data-project-id"));
        card.addEventListener("click", open);
        card.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            open();
          }
        });
      });
    }

    renderFilters();
    renderGrid();
  }

  /* 3. Project Detail Modal */
  const modalBackdrop = document.getElementById("project-modal");
  const modalContent = document.getElementById("project-modal-content");
  let lastFocused = null;

  function openProjectModal(id) {
    const proj = data.featuredProjects.find((p) => p.id === id);
    if (!proj || !modalBackdrop || !modalContent) return;
    lastFocused = document.activeElement;

    modalContent.innerHTML = `
      <div class="modal-header">
        <button type="button" class="modal-close" id="modal-close-btn" aria-label="Close modal">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
        </button>
        <div class="modal-kicker">${escapeHtml(proj.category)} &middot; ${escapeHtml(proj.year)}</div>
        <h3 id="modal-title">${escapeHtml(proj.title)}</h3>
      </div>
      <div class="modal-body">
        <p style="font-size:15px;line-height:1.65;color:#334155;">${escapeHtml(proj.summary)}</p>

        <div class="modal-facts">
          <div class="modal-fact">
            <div class="modal-fact-label">Client / Lender</div>
            <div class="modal-fact-value">${escapeHtml(proj.client)}</div>
          </div>
          <div class="modal-fact">
            <div class="modal-fact-label">Jurisdiction</div>
            <div class="modal-fact-value">${escapeHtml(proj.country)}</div>
          </div>
          <div class="modal-fact">
            <div class="modal-fact-label">Timeline</div>
            <div class="modal-fact-value">${escapeHtml(proj.year)}</div>
          </div>
        </div>

        <div>
          <div class="modal-section-label">International Standards Applied</div>
          <div class="modal-standards">
            ${proj.standards.map((s) => `<span class="modal-standard-pill">${escapeHtml(s)}</span>`).join("")}
          </div>
        </div>

        <div>
          <div class="modal-section-label">Key Advisory Activities</div>
          <ul class="modal-activities">
            ${proj.activities.map((a) => `
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/></svg>
                <span>${escapeHtml(a)}</span>
              </li>
            `).join("")}
          </ul>
        </div>
      </div>
    `;

    modalBackdrop.classList.add("is-open");
    modalBackdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    const closeBtn = document.getElementById("modal-close-btn");
    if (closeBtn) {
      closeBtn.addEventListener("click", closeProjectModal);
      closeBtn.focus();
    }
  }

  function closeProjectModal() {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove("is-open");
    modalBackdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
  }

  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", (e) => {
      if (e.target === modalBackdrop) closeProjectModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modalBackdrop.classList.contains("is-open")) {
        closeProjectModal();
      }
    });
  }

  /* 4. Render Career Timeline */
  function renderTimeline() {
    const el = document.getElementById("career-timeline");
    if (!el) return;
    el.innerHTML = data.careerTimeline.map((item) => {
      const orgLine = item.employmentType
        ? `${escapeHtml(item.org)} &middot; ${escapeHtml(item.employmentType)}`
        : escapeHtml(item.org);

      const contextHtml = (item.project || item.client) ? `
        <div class="timeline-context">
          ${item.project ? `<div><strong>Name of project:</strong> ${escapeHtml(item.project)}</div>` : ""}
          ${item.client ? `<div><strong>Client:</strong> ${escapeHtml(item.client)}</div>` : ""}
        </div>
      ` : "";

      const groupsHtml = (item.groups || []).map((g) => `
        <div class="timeline-group">
          ${g.heading ? `<div class="timeline-group-heading">${escapeHtml(g.heading)}:</div>` : ""}
          <ul class="timeline-bullets">
            ${g.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
          </ul>
        </div>
      `).join("");

      const skillsHtml = item.skills ? `
        <div class="timeline-skills">
          <i data-lucide="award"></i>
          <span>${escapeHtml(item.skills)}</span>
        </div>
      ` : "";

      return `
        <div class="timeline-item ${item.isCurrent ? "is-current" : ""} reveal">
          <span class="timeline-dot" aria-hidden="true"></span>
          <div class="timeline-card">
            <div class="timeline-head">
              <span class="timeline-period">${escapeHtml(item.period)}${item.duration ? ` &middot; ${escapeHtml(item.duration)}` : ""}</span>
              ${item.isCurrent ? `<span class="timeline-current-badge">Present</span>` : ""}
            </div>
            <div class="timeline-role-row">
              <div class="timeline-role-info">
                <div class="timeline-role-title">${escapeHtml(item.role)}</div>
                <div class="timeline-org-line">${orgLine}</div>
                ${item.location ? `<div class="timeline-location"><i data-lucide="map-pin"></i><span>${escapeHtml(item.location)}</span></div>` : ""}
              </div>
              ${item.logo ? `<img src="${escapeHtml(item.logo)}" alt="${escapeHtml(item.logoAlt || item.org)}" class="timeline-company-logo" loading="lazy" />` : ""}
            </div>
            ${contextHtml}
            ${groupsHtml}
            ${skillsHtml}
          </div>
        </div>
      `;
    }).join("");
  }

  /* 5. Render Education & Background */
  function renderEducation() {
    const degEl = document.getElementById("degree-list");
    if (degEl) {
      degEl.innerHTML = data.education.map((e) => `
        <div class="degree-item">
          <div class="degree-logo-wrap">
            ${e.logo
              ? `<img src="${escapeHtml(e.logo)}" alt="${escapeHtml(e.logoAlt || e.institution)}" class="degree-logo" loading="lazy" />`
              : `<div class="degree-year">${escapeHtml(e.year)}</div>`}
          </div>
          <div class="degree-body">
            <div class="degree-head">
              <h4>${escapeHtml(e.degree)}</h4>
              <span class="degree-year-pill">${escapeHtml(e.year)}</span>
            </div>
            <p>${escapeHtml(e.institution)}</p>
          </div>
        </div>
      `).join("");
    }
  }

  /* 6. Sticky Navbar, Active Link Highlight & Mobile Drawer */
  function initNavigation() {
    const navbar = document.getElementById("navbar");
    const mobileBtn = document.getElementById("mobile-menu-btn");
    const mobileDrawer = document.getElementById("mobile-drawer");
    const navLinks = document.querySelectorAll(".nav-links a[href^='#']");
    const sections = Array.from(navLinks)
      .map((a) => document.querySelector(a.getAttribute("href")))
      .filter(Boolean);

    window.addEventListener("scroll", () => {
      if (navbar) navbar.classList.toggle("scrolled", window.scrollY > 14);
      const scrollPos = window.scrollY + 130;
      let currentId = sections[0] ? sections[0].id : "";
      sections.forEach((sec) => {
        if (sec.offsetTop <= scrollPos) currentId = sec.id;
      });
      navLinks.forEach((a) => {
        a.classList.toggle("active", a.getAttribute("href") === `#${currentId}`);
      });
    }, { passive: true });

    if (mobileBtn && mobileDrawer) {
      mobileBtn.addEventListener("click", () => {
        const isOpen = mobileDrawer.classList.toggle("open");
        mobileBtn.setAttribute("aria-expanded", String(isOpen));
      });
      mobileDrawer.querySelectorAll("a, button").forEach((el) => {
        el.addEventListener("click", () => {
          mobileDrawer.classList.remove("open");
          mobileBtn.setAttribute("aria-expanded", "false");
        });
      });
    }

    // Print CV Buttons
    document.querySelectorAll("[data-action='print-cv']").forEach((btn) => {
      btn.addEventListener("click", () => window.print());
    });
  }

  /* 7. Scroll Reveal Animations */
  function initReveal() {
    const targets = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      targets.forEach((t) => t.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });
    targets.forEach((t) => io.observe(t));
  }

  /* 8. Copy Buttons (personal email, work email, etc.) & Contact Form */
  function initContact() {
    document.querySelectorAll("[data-copy]").forEach((copyBtn) => {
      copyBtn.addEventListener("click", async () => {
        const value = copyBtn.getAttribute("data-copy") || data.profile.email;
        let ok = false;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          try {
            await navigator.clipboard.writeText(value);
            ok = true;
          } catch (_) {
            ok = false;
          }
        }
        if (!ok) {
          const ta = document.createElement("textarea");
          ta.value = value;
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          try { ok = document.execCommand("copy"); } catch (_) {}
          document.body.removeChild(ta);
        }
        if (ok) {
          const originalHtml = copyBtn.innerHTML;
          copyBtn.classList.add("copied");
          copyBtn.innerHTML = `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg><span>Copied!</span>`;
          setTimeout(() => {
            copyBtn.classList.remove("copied");
            copyBtn.innerHTML = originalHtml;
          }, 2200);
        }
      });
    });

    const form = document.getElementById("contact-form");
    const errEl = document.getElementById("form-error");
    const confirmEl = document.getElementById("form-confirmation");
    const confirmStatusEl = document.getElementById("confirm-status-text");
    const submitBtn = document.getElementById("contact-submit-btn");
    const resetBtn = document.getElementById("form-reset-btn");
    const mailtoFallback = document.getElementById("confirm-mailto");

    if (form && confirmEl) {
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const name = form.querySelector("#contact-name").value.trim();
        const email = form.querySelector("#contact-email").value.trim();
        const topicEl = form.querySelector("#contact-topic");
        const topic = topicEl ? topicEl.value : "General Message";
        const org = form.querySelector("#contact-org").value.trim();
        const message = form.querySelector("#contact-message").value.trim();

        if (!name || !email || !message) {
          errEl.textContent = "Please complete your name, email address, and message before submitting.";
          errEl.classList.add("is-visible");
          return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          errEl.textContent = "Please enter a valid email address.";
          errEl.classList.add("is-visible");
          return;
        }

        errEl.classList.remove("is-visible");

        // Save copy locally so messages are never lost even when offline
        try {
          const saved = JSON.parse(localStorage.getItem("tin_portfolio_messages") || "[]");
          saved.unshift({ name, email, topic, org, message, sentAt: new Date().toISOString() });
          localStorage.setItem("tin_portfolio_messages", JSON.stringify(saved.slice(0, 20)));
        } catch (_) {}

        const subject = `[Portfolio] ${topic} — ${org || name}`;
        const body = `Topic: ${topic}\nName: ${name}\nEmail: ${email}\nOrganization: ${org || "N/A"}\n\n${message}`;
        if (mailtoFallback) {
          mailtoFallback.href = `mailto:${data.profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        }

        const originalBtnHtml = submitBtn ? submitBtn.innerHTML : "";
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.innerHTML = `<span>Sending...</span>`;
        }

        let delivered = false;
        if (window.location.protocol === "http:" || window.location.protocol === "https:") {
          try {
            const res = await fetch(`https://formsubmit.co/ajax/${data.profile.email}`, {
              method: "POST",
              headers: { "Content-Type": "application/json", "Accept": "application/json" },
              body: JSON.stringify({
                name,
                email,
                topic,
                organization: org || "N/A",
                message,
                _subject: subject,
                _template: "table"
              })
            });
            if (res.ok) delivered = true;
          } catch (_) {
            delivered = false;
          }
        }

        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnHtml;
        }

        const confirmName = document.getElementById("confirm-name");
        if (confirmName) confirmName.textContent = name;
        if (confirmStatusEl) {
          confirmStatusEl.innerHTML = delivered
            ? `Your message about <strong>${escapeHtml(topic)}</strong> has been sent directly to <strong>${escapeHtml(data.profile.email)}</strong>.`
            : `Your message about <strong>${escapeHtml(topic)}</strong> has been saved safely. Click below to open your email client and send it straight to <strong>${escapeHtml(data.profile.email)}</strong>.`;
        }

        form.style.display = "none";
        confirmEl.classList.add("is-visible");
      });
    }

    if (resetBtn && form && confirmEl) {
      resetBtn.addEventListener("click", () => {
        form.reset();
        form.style.display = "";
        confirmEl.classList.remove("is-visible");
      });
    }
  }

  /* 9. Visitor Counter (live online API with graceful localStorage fallback) */
  function initVisitorCounter() {
    const countEl = document.getElementById("visitor-count");
    const labelEl = document.getElementById("visitor-label");
    if (!countEl) return;

    function showLocalFallback() {
      let localCount = 1;
      try {
        const key = "tin_portfolio_local_visits";
        localCount = parseInt(localStorage.getItem(key) || "0", 10) + 1;
        localStorage.setItem(key, String(localCount));
      } catch (_) {}
      countEl.textContent = localCount.toLocaleString();
      if (labelEl) labelEl.textContent = localCount === 1 ? "visit (local)" : "visits (local)";
    }

    if (window.location.protocol === "http:" || window.location.protocol === "https:") {
      // Avoid double-incrementing within the same browser session
      const sessionKey = "tin_portfolio_visit_counted";
      let alreadyCounted = false;
      try { alreadyCounted = sessionStorage.getItem(sessionKey) === "1"; } catch (_) {}

      const endpoint = alreadyCounted
        ? "https://api.counterapi.dev/v1/tin-leanh-portfolio/visits"
        : "https://api.counterapi.dev/v1/tin-leanh-portfolio/visits/up";

      fetch(endpoint)
        .then((r) => (r.ok ? r.json() : Promise.reject(new Error("counter unavailable"))))
        .then((json) => {
          if (json && typeof json.count === "number") {
            try { sessionStorage.setItem(sessionKey, "1"); } catch (_) {}
            countEl.textContent = json.count.toLocaleString();
            if (labelEl) labelEl.textContent = json.count === 1 ? "visitor" : "visitors";
          } else {
            showLocalFallback();
          }
        })
        .catch(() => showLocalFallback());
    } else {
      showLocalFallback();
    }
  }

  /* 10. Project Gallery & Lightbox */
  function initGallery() {
    const filterBar = document.getElementById("gallery-filters");
    const grid = document.getElementById("gallery-grid");
    const items = window.GALLERY_ITEMS || [];
    if (!grid) return;

    const categories = [
      "All Visuals",
      "Site Inspections & Audits",
      "GIS & Technical Modelling",
      "Renewable Energy",
      "Infrastructure & Rail"
    ];
    let activeCat = "All Visuals";
    let currentFiltered = items;
    let lightboxSlides = [];
    let currentIndex = 0;
    const cardSlideState = {};

    function getFiltered() {
      return activeCat === "All Visuals"
        ? items
        : items.filter((it) => it.category === activeCat);
    }

    function getCardPhotos(it) {
      if (Array.isArray(it.images) && it.images.length > 0) return it.images;
      return [{ src: it.image || "", objectPosition: it.objectPosition || "", caption: it.caption || "" }];
    }

    function buildLightboxSlides(list) {
      const slides = [];
      list.forEach((it, cardIdx) => {
        const photos = getCardPhotos(it);
        photos.forEach((p, photoIdx) => {
          slides.push({
            cardIdx,
            photoIdx,
            title: it.title,
            location: it.location,
            year: it.year,
            category: it.category,
            recommendedPath: it.recommendedPath,
            image: p.src,
            objectPosition: p.objectPosition,
            caption: p.caption || it.caption
          });
        });
      });
      return slides;
    }

    function getSlideIndex(cardIdx, photoIdx) {
      const idx = lightboxSlides.findIndex((s) => s.cardIdx === cardIdx && s.photoIdx === photoIdx);
      return idx >= 0 ? idx : 0;
    }

    function renderFilters() {
      if (!filterBar) return;
      filterBar.innerHTML = categories.map((cat) => {
        const count = cat === "All Visuals"
          ? items.length
          : items.filter((it) => it.category === cat).length;
        return `
          <button type="button" class="filter-btn ${cat === activeCat ? "is-active" : ""}" data-gcat="${escapeHtml(cat)}">
            <span>${escapeHtml(cat)}</span>
            <span class="filter-count">${count}</span>
          </button>
        `;
      }).join("");

      filterBar.querySelectorAll(".filter-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeCat = btn.getAttribute("data-gcat") || "All Visuals";
          renderFilters();
          renderGrid();
        });
      });
    }

    function renderGrid() {
      currentFiltered = getFiltered();
      lightboxSlides = buildLightboxSlides(currentFiltered);
      if (currentFiltered.length === 0) {
        grid.innerHTML = `
          <div class="empty-state-card">
            <i data-lucide="images"></i>
            <p>No visuals added in this category yet. Update <code>GALLERY_ITEMS</code> in <code>js/data.js</code>.</p>
          </div>
        `;
        if (window.lucide) window.lucide.createIcons({ nodes: grid.querySelectorAll("[data-lucide]") });
        return;
      }

      grid.innerHTML = currentFiltered.map((it, idx) => {
        const photos = getCardPhotos(it);
        const curIdx = Math.min(cardSlideState[it.id] || 0, photos.length - 1);
        cardSlideState[it.id] = curIdx;
        const activePhoto = photos[curIdx];
        const hasAlbum = photos.length > 1;
        const imgStyle = activePhoto.objectPosition ? ` style="object-position:${escapeHtml(activePhoto.objectPosition)};"` : "";
        const mediaHtml = activePhoto.src
          ? `
            <div class="gallery-frame-inner has-photo">
              <img src="${escapeHtml(activePhoto.src)}" alt="${escapeHtml(it.title)}" class="gallery-real-img" loading="lazy" draggable="false"${imgStyle} />
              <div class="gallery-wm-shield" aria-hidden="true"></div>
              <span class="gallery-wm-badge" aria-hidden="true">&copy; Tin Le Anh</span>
              ${hasAlbum ? `
                <span class="gallery-album-badge" aria-label="${photos.length} photos">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
                  <span class="album-counter-text">${curIdx + 1} / ${photos.length}</span>
                </span>
                <button type="button" class="gallery-album-arrow prev" data-album-step="-1" aria-label="Previous photo in album">
                  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
                </button>
                <button type="button" class="gallery-album-arrow next" data-album-step="1" aria-label="Next photo in album">
                  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
                </button>
                <div class="gallery-album-dots" aria-label="Select photo in album">
                  ${photos.map((_, pIdx) => `
                    <button type="button" class="gallery-album-dot ${pIdx === curIdx ? "is-active" : ""}" data-album-dot="${pIdx}" aria-label="Show photo ${pIdx + 1} of ${photos.length}"></button>
                  `).join("")}
                </div>
              ` : ""}
              <span class="gallery-zoom-hint" aria-hidden="true">
                <i data-lucide="zoom-in"></i>
              </span>
            </div>
          `
          : `
            <div class="upload-placeholder">
              <i data-lucide="image-plus"></i>
              <span class="upload-placeholder-text">Drop image: <strong>${escapeHtml(it.recommendedPath)}</strong> &mdash; 16:9 recommended</span>
            </div>
          `;
        return `
          <article class="gallery-card${activePhoto.src ? " has-photo-card" : ""}" role="button" tabindex="0" data-gallery-idx="${idx}" aria-label="Open visual: ${escapeHtml(it.title)}">
            <div class="gallery-frame">${mediaHtml}</div>
            <div class="gallery-caption">
              <h3>${escapeHtml(it.title)}</h3>
              <div class="gallery-location">
                <i data-lucide="map-pin"></i>
                <span>${escapeHtml(it.location)}</span>
              </div>
              <p class="gallery-card-desc">${escapeHtml(activePhoto.caption || it.caption)}</p>
            </div>
          </article>
        `;
      }).join("");

      if (window.lucide) window.lucide.createIcons({ nodes: grid.querySelectorAll("[data-lucide]") });

      grid.querySelectorAll(".gallery-card").forEach((card) => {
        const cardIdx = Number(card.getAttribute("data-gallery-idx") || 0);
        const it = currentFiltered[cardIdx];
        const photos = getCardPhotos(it);

        function updateCardSlide(newIdx) {
          cardSlideState[it.id] = (newIdx + photos.length) % photos.length;
          const p = photos[cardSlideState[it.id]];
          const img = card.querySelector(".gallery-real-img");
          const desc = card.querySelector(".gallery-card-desc");
          const counter = card.querySelector(".album-counter-text");
          if (img) {
            img.src = p.src;
            img.style.objectPosition = p.objectPosition || "";
          }
          if (desc) desc.textContent = p.caption || it.caption;
          if (counter) counter.textContent = `${cardSlideState[it.id] + 1} / ${photos.length}`;
          card.querySelectorAll(".gallery-album-dot").forEach((d, di) => {
            d.classList.toggle("is-active", di === cardSlideState[it.id]);
          });
        }

        card.querySelectorAll("[data-album-step]").forEach((btn) => {
          btn.addEventListener("click", (e) => {
            e.stopPropagation();
            updateCardSlide((cardSlideState[it.id] || 0) + Number(btn.getAttribute("data-album-step")));
          });
        });

        card.querySelectorAll("[data-album-dot]").forEach((dot) => {
          dot.addEventListener("click", (e) => {
            e.stopPropagation();
            updateCardSlide(Number(dot.getAttribute("data-album-dot") || 0));
          });
        });

        const open = () => openLightbox(getSlideIndex(cardIdx, cardSlideState[it.id] || 0));
        card.addEventListener("click", open);
        card.addEventListener("keydown", (e) => {
          if (e.target !== card) return;
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            open();
          }
        });
      });
    }

    const lightbox = document.getElementById("gallery-lightbox");
    const lbContent = document.getElementById("gallery-lightbox-content");
    let lbLastFocus = null;

    function renderLightboxFrame() {
      const it = lightboxSlides[currentIndex];
      if (!it || !lbContent) return;

      const mediaHtml = it.image
        ? `
          <div class="lightbox-img-wrap">
            <img src="${escapeHtml(it.image)}" alt="${escapeHtml(it.title)}" class="lightbox-real-img" draggable="false" />
            <div class="gallery-wm-shield" aria-hidden="true"></div>
            <span class="gallery-wm-badge" aria-hidden="true">&copy; Tin Le Anh</span>
          </div>
        `
        : `
          <div class="upload-placeholder upload-placeholder-lg">
            <svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>
            <span class="upload-placeholder-title">Upload-Ready Gallery Frame</span>
            <span class="upload-placeholder-text">Drop image: <strong>${escapeHtml(it.recommendedPath)}</strong> &mdash; 16:9 recommended</span>
          </div>
        `;

      const thumbsHtml = lightboxSlides.length > 1 ? `
        <div class="lightbox-thumbs" role="tablist" aria-label="Gallery thumbnails">
          ${lightboxSlides.map((t, i) => `
            <button type="button" class="lightbox-thumb ${i === currentIndex ? "is-active" : ""}" data-thumb-idx="${i}" aria-label="View item ${i + 1}: ${escapeHtml(t.title)}">
              ${t.image
                ? `<img src="${escapeHtml(t.image)}" alt="" />`
                : `<span class="lightbox-thumb-placeholder">${i + 1}</span>`}
            </button>
          `).join("")}
        </div>
      ` : "";

      lbContent.innerHTML = `
        <button type="button" class="lightbox-close" id="lb-close" aria-label="Close lightbox">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
        </button>
        <div class="lightbox-stage">
          ${lightboxSlides.length > 1 ? `
            <button type="button" class="lightbox-nav prev" id="lb-prev" aria-label="Previous visual">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
            </button>
          ` : ""}
          <div class="lightbox-frame${it.image ? " is-navigable" : ""}" id="lb-frame" title="${lightboxSlides.length > 1 ? "Click left or right side to navigate photos" : ""}">${mediaHtml}</div>
          ${lightboxSlides.length > 1 ? `
            <button type="button" class="lightbox-nav next" id="lb-next" aria-label="Next visual">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
            </button>
          ` : ""}
        </div>
        <div class="lightbox-caption">
          <div class="lightbox-meta-row">
            <h3 id="lightbox-title">${escapeHtml(it.title)}</h3>
            <span class="lightbox-counter">${currentIndex + 1} / ${lightboxSlides.length}</span>
          </div>
          <div class="lightbox-sub">${escapeHtml(it.location)}</div>
          <p>${escapeHtml(it.caption)}</p>
          ${thumbsHtml}
        </div>
      `;

      const btnClose = document.getElementById("lb-close");
      const btnPrev = document.getElementById("lb-prev");
      const btnNext = document.getElementById("lb-next");
      const lbFrame = document.getElementById("lb-frame");
      if (btnClose) btnClose.addEventListener("click", closeLightbox);
      if (btnPrev) btnPrev.addEventListener("click", () => stepLightbox(-1));
      if (btnNext) btnNext.addEventListener("click", () => stepLightbox(1));
      if (lbFrame && lightboxSlides.length > 1) {
        lbFrame.addEventListener("click", (e) => {
          const rect = lbFrame.getBoundingClientRect();
          const clickX = e.clientX - rect.left;
          stepLightbox(clickX < rect.width / 2 ? -1 : 1);
        });
      }
      lbContent.querySelectorAll(".lightbox-thumb").forEach((btn) => {
        btn.addEventListener("click", () => {
          currentIndex = Number(btn.getAttribute("data-thumb-idx") || 0);
          renderLightboxFrame();
        });
      });
    }

    function openLightbox(idx) {
      if (!lightbox || !lightboxSlides.length) return;
      lbLastFocus = document.activeElement;
      currentIndex = idx;
      renderLightboxFrame();
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      const closeBtn = document.getElementById("lb-close");
      if (closeBtn) closeBtn.focus();
    }

    function stepLightbox(delta) {
      currentIndex = (currentIndex + delta + lightboxSlides.length) % lightboxSlides.length;
      renderLightboxFrame();
    }

    function closeLightbox() {
      if (!lightbox) return;
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      if (lbLastFocus && typeof lbLastFocus.focus === "function") lbLastFocus.focus();
    }

    if (lightbox) {
      lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) closeLightbox();
      });
      grid.addEventListener("contextmenu", (e) => {
        if (e.target.closest(".gallery-frame-inner.has-photo")) e.preventDefault();
      });
      grid.addEventListener("dragstart", (e) => {
        if (e.target.closest(".gallery-frame-inner.has-photo")) e.preventDefault();
      });

      document.addEventListener("keydown", (e) => {
        if (!lightbox.classList.contains("is-open")) return;
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowLeft") stepLightbox(-1);
        if (e.key === "ArrowRight") stepLightbox(1);
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
          e.preventDefault();
        }
      });
      lightbox.addEventListener("contextmenu", (e) => {
        if (e.target.closest(".lightbox-stage") || e.target.closest(".lightbox-thumbs")) e.preventDefault();
      });
      lightbox.addEventListener("dragstart", (e) => {
        if (e.target.closest(".lightbox-stage") || e.target.closest(".lightbox-thumbs")) e.preventDefault();
      });
    }

    renderFilters();
    renderGrid();
  }

  /* 11. My Studies & Research + Article Reader Modal */
  function initStudies() {
    const filterBar = document.getElementById("studies-filters");
    const grid = document.getElementById("studies-grid");
    const articles = window.STUDY_ARTICLES || [];
    if (!grid) return;

    const categories = [
      "All Studies",
      "Climate & GHG",
      "GIS & Hydrology",
      "Acoustic & Wind",
      "ESG & Safeguards"
    ];
    let activeCat = "All Studies";

    function renderFilters() {
      if (!filterBar) return;
      filterBar.innerHTML = categories.map((cat) => {
        const count = cat === "All Studies"
          ? articles.length
          : articles.filter((a) => a.category === cat).length;
        return `
          <button type="button" class="filter-btn ${cat === activeCat ? "is-active" : ""}" data-scat="${escapeHtml(cat)}">
            <span>${escapeHtml(cat)}</span>
            <span class="filter-count">${count}</span>
          </button>
        `;
      }).join("");

      filterBar.querySelectorAll(".filter-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeCat = btn.getAttribute("data-scat") || "All Studies";
          renderFilters();
          renderGrid();
        });
      });
    }

    function renderGrid() {
      const items = activeCat === "All Studies"
        ? articles
        : articles.filter((a) => a.category === activeCat);

      if (items.length === 0) {
        grid.innerHTML = `
          <div class="empty-state-card studies-coming-soon">
            <i data-lucide="book-open"></i>
            <p>Research notes, GIS workflows, and technical studies are currently in preparation and will be published here soon.</p>
          </div>
        `;
        if (window.lucide) window.lucide.createIcons({ nodes: grid.querySelectorAll("[data-lucide]") });
        return;
      }

      grid.innerHTML = items.map((a) => {
        const coverHtml = a.coverImage
          ? `<img src="${escapeHtml(a.coverImage)}" alt="${escapeHtml(a.title)}" class="study-cover-img" loading="lazy" />`
          : `
            <div class="upload-placeholder">
              <i data-lucide="bar-chart-3"></i>
              <span class="upload-placeholder-text">${escapeHtml(a.coverHint || "Upload Map / Chart / Cover Image")}</span>
            </div>
          `;
        return `
          <article class="study-card" role="button" tabindex="0" data-study-id="${escapeHtml(a.id)}" aria-label="Read study: ${escapeHtml(a.title)}">
            <div class="study-cover-frame">${coverHtml}</div>
            <div class="study-card-body">
              <div class="study-meta-row">
                <span class="study-cat-badge">${escapeHtml(a.category)}</span>
                <span class="study-status">${escapeHtml(a.date)} &middot; ${escapeHtml(a.readTime)}</span>
              </div>
              <h3>${escapeHtml(a.title)}</h3>
              <p class="study-summary">${escapeHtml(a.summary)}</p>
              <div class="study-tags">
                ${(a.tags || []).map((t) => `<span class="mini-tag">${escapeHtml(t)}</span>`).join("")}
              </div>
              <span class="study-read-cta">
                Read Study
                <i data-lucide="arrow-right"></i>
              </span>
            </div>
          </article>
        `;
      }).join("");

      if (window.lucide) window.lucide.createIcons({ nodes: grid.querySelectorAll("[data-lucide]") });

      grid.querySelectorAll(".study-card").forEach((card) => {
        const open = () => openStudyModal(card.getAttribute("data-study-id"));
        card.addEventListener("click", open);
        card.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            open();
          }
        });
      });
    }

    const studyModal = document.getElementById("study-modal");
    const studyContent = document.getElementById("study-modal-content");
    let studyLastFocus = null;

    function openStudyModal(id) {
      const a = articles.find((item) => item.id === id);
      if (!a || !studyModal || !studyContent) return;
      studyLastFocus = document.activeElement;

      const coverHtml = a.coverImage
        ? `<img src="${escapeHtml(a.coverImage)}" alt="${escapeHtml(a.title)}" class="reader-cover-img" />`
        : `
          <div class="upload-placeholder upload-placeholder-lg">
            <svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/></svg>
            <span class="upload-placeholder-title">Cover Image / Map / Chart Placeholder</span>
            <span class="upload-placeholder-text">${escapeHtml(a.coverHint || "Upload Map / Chart / Cover Image")}</span>
          </div>
        `;

      const blocksHtml = (a.contentBlocks || []).map((b) => {
        if (b.type === "heading") {
          return `<h4 class="reader-heading">${escapeHtml(b.text)}</h4>`;
        }
        if (b.type === "bullets") {
          return `<ul class="reader-bullets">${(b.items || []).map((i) => `<li>${escapeHtml(i)}</li>`).join("")}</ul>`;
        }
        if (b.type === "figure") {
          const figInner = b.image
            ? `<img src="${escapeHtml(b.image)}" alt="${escapeHtml(b.caption || "Figure")}" class="reader-figure-img" />`
            : `
              <div class="upload-placeholder reader-figure-placeholder">
                <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>
                <span class="upload-placeholder-text">${escapeHtml(b.hint || "Drop photo, GIS map, or chart here (16:9)")}</span>
              </div>
            `;
          return `
            <figure class="reader-figure">
              <div class="reader-figure-frame">${figInner}</div>
              ${b.caption ? `<figcaption>${escapeHtml(b.caption)}</figcaption>` : ""}
            </figure>
          `;
        }
        return `<p class="reader-text">${escapeHtml(b.text)}</p>`;
      }).join("");

      studyContent.innerHTML = `
        <div class="modal-header">
          <button type="button" class="modal-close" id="study-close-btn" aria-label="Close article reader">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </button>
          <div class="modal-kicker">${escapeHtml(a.category)} &middot; ${escapeHtml(a.date)} &middot; ${escapeHtml(a.readTime)}</div>
          <h3 id="study-modal-title">${escapeHtml(a.title)}</h3>
        </div>
        <div class="modal-body reader-body">
          <p class="reader-lead">${escapeHtml(a.summary)}</p>
          <div class="reader-cover-frame">${coverHtml}</div>
          <div class="reader-tags">
            ${(a.tags || []).map((t) => `<span class="modal-standard-pill">${escapeHtml(t)}</span>`).join("")}
          </div>
          <div class="reader-content">${blocksHtml}</div>
        </div>
      `;

      studyModal.classList.add("is-open");
      studyModal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      const closeBtn = document.getElementById("study-close-btn");
      if (closeBtn) {
        closeBtn.addEventListener("click", closeStudyModal);
        closeBtn.focus();
      }
    }

    function closeStudyModal() {
      if (!studyModal) return;
      studyModal.classList.remove("is-open");
      studyModal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      if (studyLastFocus && typeof studyLastFocus.focus === "function") studyLastFocus.focus();
    }

    if (studyModal) {
      studyModal.addEventListener("click", (e) => {
        if (e.target === studyModal) closeStudyModal();
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && studyModal.classList.contains("is-open")) {
          closeStudyModal();
        }
      });
    }

    renderFilters();
    renderGrid();
  }

  /* Boot */
  document.addEventListener("DOMContentLoaded", () => {
    renderStandards();
    initPortfolio();
    initGallery();
    initStudies();
    renderTimeline();
    renderEducation();
    initNavigation();
    initContact();
    initVisitorCounter();
    if (window.initGlobalMap) window.initGlobalMap();
    if (window.lucide) window.lucide.createIcons();
    initReveal();
  });
})();
