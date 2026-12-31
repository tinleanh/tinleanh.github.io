/* ============================================================================
   Interactive Global Footprint Map
   Powered by d3-geo + topojson-client + world-atlas/countries-110m.json
   ============================================================================ */

(function () {
  "use strict";

  const SVG_W = 1000;
  const SVG_H = 500;
  const HIDE_DELAY_MS = 360;

  function initGlobalMap() {
    const svgEl = document.getElementById("world-map-svg");
    const stageEl = document.getElementById("map-stage");
    const tooltipEl = document.getElementById("map-tooltip");
    const pillsContainer = document.getElementById("country-pills");
    const drawerEl = document.getElementById("country-detail-drawer");
    const printMatrixEl = document.getElementById("print-country-matrix");

    if (!svgEl || !window.d3 || !window.topojson || !window.PORTFOLIO_DATA) return;

    const countriesData = window.PORTFOLIO_DATA.countries;
    const byIso = new Map();
    countriesData.forEach((c) => byIso.set(c.isoNumeric, c));

    const loadAtlas = window.__WORLD_ATLAS_110M__
      ? Promise.resolve(window.__WORLD_ATLAS_110M__)
      : fetch("./vendor/countries-110m.json").then((r) => r.json());

    loadAtlas.then((atlas) => {
      renderMap(atlas, countriesData, byIso, {
        svgEl,
        stageEl,
        tooltipEl,
        pillsContainer,
        drawerEl,
        printMatrixEl
      });
    }).catch((err) => {
      console.error("Failed to load world atlas:", err);
      renderFallbackPills(countriesData, pillsContainer, drawerEl, () => {});
    });
  }

  function createSvgEl(tag, attrs) {
    const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
    if (attrs) {
      Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, String(v)));
    }
    return el;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderMap(atlas, countriesData, byIso, dom) {
    const { svgEl, stageEl, tooltipEl, pillsContainer, drawerEl, printMatrixEl } = dom;

    const worldGeo = window.topojson.feature(atlas, atlas.objects.countries);
    const filteredFeatures = worldGeo.features.filter((f) => String(f.id) !== "010");
    const collection = { type: "FeatureCollection", features: filteredFeatures };

    const projection = window.d3.geoNaturalEarth1().fitExtent(
      [[18, 18], [SVG_W - 18, SVG_H - 18]],
      collection
    );
    const pathGen = window.d3.geoPath(projection);

    // Clear SVG
    svgEl.innerHTML = "";
    svgEl.setAttribute("viewBox", `0 0 ${SVG_W} ${SVG_H}`);

    // Subtle ocean sphere + graticule
    const bgGroup = createSvgEl("g", { class: "map-backdrop" });
    bgGroup.appendChild(createSvgEl("path", {
      class: "map-sphere",
      d: pathGen({ type: "Sphere" }) || ""
    }));
    bgGroup.appendChild(createSvgEl("path", {
      class: "map-graticule",
      d: pathGen(window.d3.geoGraticule10()) || ""
    }));
    svgEl.appendChild(bgGroup);

    // Countries layer
    const countriesGroup = createSvgEl("g", { class: "map-countries" });
    const pathByIso = new Map();

    // Draw inactive countries first, then active countries on top for crisp borders
    const ordered = [...filteredFeatures].sort((a, b) => {
      const aAct = byIso.has(String(a.id).padStart(3, "0")) ? 1 : 0;
      const bAct = byIso.has(String(b.id).padStart(3, "0")) ? 1 : 0;
      return aAct - bAct;
    });

    ordered.forEach((feature) => {
      const rawId = String(feature.id || "").padStart(3, "0");
      const meta = byIso.get(rawId);
      const d = pathGen(feature);
      if (!d) return;

      const path = createSvgEl("path", {
        d,
        class: meta ? "country-path active" : "country-path",
        "data-iso": rawId
      });

      if (meta) {
        path.setAttribute("tabindex", "0");
        path.setAttribute("role", "button");
        path.setAttribute(
          "aria-label",
          `${meta.name}: ${meta.projects.length} project${meta.projects.length === 1 ? "" : "s"}`
        );
        pathByIso.set(rawId, path);
      }

      countriesGroup.appendChild(path);
    });

    svgEl.appendChild(countriesGroup);

    // Compute Asia-Pacific focus viewBox using exact target active country bounds
    const apacFeatures = filteredFeatures.filter((f) => {
      const id = String(f.id || "").padStart(3, "0");
      return byIso.has(id) && id !== "840";
    });
    let apacViewBox = { x: 0, y: 0, w: SVG_W, h: SVG_H };
    if (apacFeatures.length > 0) {
      let bx0 = Infinity, by0 = Infinity, bx1 = -Infinity, by1 = -Infinity;
      apacFeatures.forEach((feat) => {
        const b = pathGen.bounds(feat);
        if (Number.isFinite(b[0][0])) bx0 = Math.min(bx0, b[0][0]);
        if (Number.isFinite(b[0][1])) by0 = Math.min(by0, b[0][1]);
        if (Number.isFinite(b[1][0])) bx1 = Math.max(bx1, b[1][0]);
        if (Number.isFinite(b[1][1])) by1 = Math.max(by1, b[1][1]);
      });
      const padX = 36;
      const padY = 28;
      let w = Math.max(280, (bx1 - bx0) + padX * 2);
      let h = Math.max(140, (by1 - by0) + padY * 2);
      const targetAspect = SVG_W / SVG_H;
      if (w / h > targetAspect) {
        h = w / targetAspect;
      } else {
        w = h * targetAspect;
      }
      const cx = (bx0 + bx1) / 2;
      const cy = (by0 + by1) / 2;
      apacViewBox = {
        x: Math.max(0, Math.min(SVG_W - w, cx - w / 2)),
        y: Math.max(0, Math.min(SVG_H - h, cy - h / 2)),
        w: Math.min(SVG_W, w),
        h: Math.min(SVG_H, h)
      };
    }

    // Pulsing Marker Pins (Singapore, Timor-Leste, Los Angeles, and Home Base HCMC)
    const pinsGroup = createSvgEl("g", { class: "map-pins" });
    const pinByIso = new Map();
    const labelOffsets = {
      "702": { dx: -16, dy: 24, anchor: "end", text: "Singapore" },
      "626": { dx: 12, dy: 24, anchor: "start", text: "Timor-Leste" },
      "840": { dx: -10, dy: 18, anchor: "end", text: "Los Angeles" },
      "704": { dx: 22, dy: -18, anchor: "start", text: "Viet Nam (HQ)" }
    };

    countriesData.filter((c) => c.hasPin && c.coords).forEach((country) => {
      const pt = projection(country.coords);
      if (!pt) return;
      const [px, py] = pt;
      const isHome = Boolean(country.isHomeBase);

      const g = createSvgEl("g", {
        class: "map-pin-group",
        "data-iso": country.isoNumeric,
        transform: `translate(${px.toFixed(2)}, ${py.toFixed(2)})`,
        tabindex: "0",
        role: "button",
        "aria-label": `${country.name} (${country.pinLabel || ""}): ${country.projects.length} project${country.projects.length === 1 ? "" : "s"}`
      });

      // Subtle leader line connecting pin to offset pill label
      const lbl = labelOffsets[country.isoNumeric];
      if (lbl) {
        g.appendChild(createSvgEl("line", {
          x1: 0,
          y1: 0,
          x2: lbl.anchor === "end" ? lbl.dx + 2 : lbl.dx - 2,
          y2: lbl.dy - 2,
          stroke: "rgba(15, 23, 42, 0.55)",
          "stroke-width": 0.9,
          "stroke-dasharray": "1.5,1.5"
        }));
      }

      // Pulsing ring
      g.appendChild(createSvgEl("circle", {
        class: isHome ? "pin-pulse home" : "pin-pulse",
        cx: 0,
        cy: 0,
        r: isHome ? 6 : 6.5
      }));

      // Secondary subtle halo for pulsing pins (SG & LA)
      if (!isHome) {
        const pulse2 = createSvgEl("circle", {
          class: "pin-pulse",
          cx: 0,
          cy: 0,
          r: 6.5,
          style: "animation-delay: 1.1s;"
        });
        g.appendChild(pulse2);
      }

      // Core dot
      g.appendChild(createSvgEl("circle", {
        class: isHome ? "pin-core home" : "pin-core",
        cx: 0,
        cy: 0,
        r: isHome ? 4.4 : 4.8
      }));

      // Clean compact label pill for pins
      if (lbl) {
        const approxW = lbl.text.length * 5.05 + 10;
        const rectX = lbl.anchor === "end" ? lbl.dx - approxW : lbl.dx - 2;
        const rect = createSvgEl("rect", {
          class: "pin-label-bg",
          x: rectX,
          y: lbl.dy - 9,
          width: approxW,
          height: 13,
          rx: 3
        });
        const text = createSvgEl("text", {
          class: "pin-label-text",
          x: lbl.anchor === "end" ? rectX + approxW - 5 : rectX + 5,
          y: lbl.dy + 0.5,
          "text-anchor": lbl.anchor
        });
        text.textContent = lbl.text;
        g.appendChild(rect);
        g.appendChild(text);
      }

      // Generous invisible hit target for easy hover & tap
      g.appendChild(createSvgEl("circle", {
        class: "pin-hit",
        cx: 0,
        cy: 0,
        r: 14
      }));

      pinsGroup.appendChild(g);
      pinByIso.set(country.isoNumeric, g);
    });

    svgEl.appendChild(pinsGroup);

    // State
    let currentView = { x: 0, y: 0, w: SVG_W, h: SVG_H };
    let animFrame = null;
    let hoveredIso = null;
    let pinnedIso = null;
    let hideTimer = null;
    let lastAnchorPoint = null;

    function setActiveVisuals(activeIso) {
      pathByIso.forEach((el, iso) => {
        el.classList.toggle("is-highlighted", iso === activeIso);
        el.classList.toggle("is-pinned", iso === pinnedIso);
      });
      pinByIso.forEach((el, iso) => {
        el.classList.toggle("is-highlighted", iso === activeIso || iso === pinnedIso);
      });
    }

    function applyViewBox(vb) {
      currentView = vb;
      svgEl.setAttribute("viewBox", `${vb.x.toFixed(2)} ${vb.y.toFixed(2)} ${vb.w.toFixed(2)} ${vb.h.toFixed(2)}`);
      // Adjust stroke & label scale lightly so zoom stays crisp
      const scale = Math.max(0.45, Math.min(1, vb.w / SVG_W));
      countriesGroup.querySelectorAll(".country-path").forEach((p) => {
        p.style.strokeWidth = `${(0.55 * scale + 0.1).toFixed(2)}`;
      });
      pinByIso.forEach((g) => {
        const transform = g.getAttribute("transform") || "";
        const baseMatch = transform.match(/translate\([^)]+\)/);
        if (baseMatch) {
          const pinScale = Math.max(0.62, Math.min(1, scale * 1.15));
          g.setAttribute("transform", `${baseMatch[0]} scale(${pinScale.toFixed(3)})`);
        }
      });
    }

    function animateViewBox(target, duration = 420) {
      if (animFrame) cancelAnimationFrame(animFrame);
      const start = { ...currentView };
      const t0 = performance.now();
      function step(now) {
        const progress = Math.min(1, (now - t0) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        applyViewBox({
          x: start.x + (target.x - start.x) * eased,
          y: start.y + (target.y - start.y) * eased,
          w: start.w + (target.w - start.w) * eased,
          h: start.h + (target.h - start.h) * eased
        });
        if (progress < 1) {
          animFrame = requestAnimationFrame(step);
        }
      }
      animFrame = requestAnimationFrame(step);
    }

    function zoomBy(factor) {
      const cx = currentView.x + currentView.w / 2;
      const cy = currentView.y + currentView.h / 2;
      const nw = Math.max(220, Math.min(SVG_W, currentView.w * factor));
      const nh = nw * (SVG_H / SVG_W);
      const nx = Math.max(0, Math.min(SVG_W - nw, cx - nw / 2));
      const ny = Math.max(0, Math.min(SVG_H - nh, cy - nh / 2));
      animateViewBox({ x: nx, y: ny, w: nw, h: nh }, 280);
    }

    function getAnchorInStage(iso, evt) {
      const stageRect = stageEl.getBoundingClientRect();
      if (evt && typeof evt.clientX === "number" && evt.clientX > 0) {
        return {
          x: evt.clientX - stageRect.left,
          y: evt.clientY - stageRect.top
        };
      }
      const country = byIso.get(iso);
      const pinEl = pinByIso.get(iso);
      if (pinEl) {
        const r = pinEl.getBoundingClientRect();
        return {
          x: r.left + r.width / 2 - stageRect.left,
          y: r.top + r.height / 2 - stageRect.top
        };
      }
      const pathEl = pathByIso.get(iso);
      if (pathEl) {
        const r = pathEl.getBoundingClientRect();
        return {
          x: r.left + r.width / 2 - stageRect.left,
          y: r.top + r.height / 2 - stageRect.top
        };
      }
      if (country && country.coords) {
        const pt = projection(country.coords);
        if (pt) {
          return {
            x: ((pt[0] - currentView.x) / currentView.w) * stageRect.width,
            y: ((pt[1] - currentView.y) / currentView.h) * stageRect.height
          };
        }
      }
      return { x: stageRect.width / 2, y: stageRect.height / 2 };
    }

    function positionTooltip(anchor) {
      if (window.innerWidth <= 640) return; // mobile CSS docks card cleanly
      const stageRect = stageEl.getBoundingClientRect();
      const tipW = tooltipEl.offsetWidth || 340;
      const tipH = tooltipEl.offsetHeight || 260;
      const pad = 14;

      let left = anchor.x + 18;
      if (left + tipW + pad > stageRect.width) {
        left = anchor.x - tipW - 18;
      }
      left = Math.max(pad, Math.min(stageRect.width - tipW - pad, left));

      let top = anchor.y - 36;
      if (top + tipH + pad > stageRect.height) {
        top = stageRect.height - tipH - pad;
      }
      top = Math.max(pad, top);

      tooltipEl.style.left = `${left}px`;
      tooltipEl.style.top = `${top}px`;
    }

    function buildTooltipHtml(country, isPinned) {
      const countLabel = `${country.projects.length} Project${country.projects.length === 1 ? "" : "s"}`;
      const itemsHtml = country.projects.map((p) => `
        <li class="tooltip-project-item">
          <div class="tooltip-project-title">${escapeHtml(p.title)}</div>
          <div class="tooltip-project-meta">
            <span class="tooltip-project-lender">${escapeHtml(p.client)}</span>
            <span>&middot;</span>
            <span>${escapeHtml(p.year)}</span>
          </div>
        </li>
      `).join("");

      const badgeTag = country.isHomeBase
        ? `<span class="tooltip-pinned-tag">Home Base</span>`
        : (country.isPulsePin ? `<span class="tooltip-pinned-tag">${escapeHtml(country.pinLabel)} Pin</span>` : "");

      return `
        <div class="tooltip-header">
          <div>
            <div class="tooltip-country-row">
              <span class="iso-badge">${escapeHtml(country.isoAlpha2)}</span>
              <span class="tooltip-title">${escapeHtml(country.name)}</span>
            </div>
            <div class="tooltip-meta">
              <span>${countLabel}</span>
              ${badgeTag}
              ${isPinned ? `<span class="tooltip-pinned-tag">Pinned</span>` : ""}
            </div>
          </div>
          <button type="button" class="tooltip-close" id="tooltip-close-btn" aria-label="Close country details">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </button>
        </div>
        <div class="tooltip-body">
          <ul class="tooltip-project-list">${itemsHtml}</ul>
        </div>
        <div class="tooltip-footer-note">
          <span>${isPinned ? "Click outside or press Esc to unpin" : "Click country to pin card"}</span>
          <span>${country.projects.length > 3 ? "Scroll list &darr;" : ""}</span>
        </div>
      `;
    }

    function showTooltip(iso, anchor, isPinned) {
      const country = byIso.get(iso);
      if (!country) return;
      clearTimeout(hideTimer);
      hoveredIso = iso;
      lastAnchorPoint = anchor;

      tooltipEl.innerHTML = buildTooltipHtml(country, isPinned);
      tooltipEl.classList.add("is-visible");
      tooltipEl.setAttribute("aria-hidden", "false");
      setActiveVisuals(iso);

      // Wait one tick for accurate offsetHeight
      requestAnimationFrame(() => positionTooltip(anchor));

      const closeBtn = tooltipEl.querySelector("#tooltip-close-btn");
      if (closeBtn) {
        closeBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          unpinAndHide();
        });
      }
    }

    function scheduleHide() {
      if (pinnedIso) return;
      clearTimeout(hideTimer);
      hideTimer = setTimeout(() => {
        if (pinnedIso) return;
        hoveredIso = null;
        tooltipEl.classList.remove("is-visible");
        tooltipEl.setAttribute("aria-hidden", "true");
        setActiveVisuals(null);
      }, HIDE_DELAY_MS);
    }

    function unpinAndHide() {
      pinnedIso = null;
      hoveredIso = null;
      clearTimeout(hideTimer);
      tooltipEl.classList.remove("is-visible");
      tooltipEl.setAttribute("aria-hidden", "true");
      setActiveVisuals(null);
    }

    function selectCountryFromOutside(iso, shouldFocus = false) {
      const country = byIso.get(iso);
      if (!country) return;
      pinnedIso = iso;
      setActiveVisuals(iso);
      renderDrawer(country, drawerEl, pillsContainer);

      if (shouldFocus && iso !== "840") {
        // Check if currently showing full world — softly focus APAC on small country pill click
        if (currentView.w > SVG_W * 0.92 && ["702", "626", "116", "418", "050"].includes(iso)) {
          animateViewBox(apacViewBox, 450);
          setViewBtnState("apac");
          setTimeout(() => {
            const anchor = getAnchorInStage(iso);
            showTooltip(iso, anchor, true);
          }, 470);
          return;
        }
      }
      if (shouldFocus && iso === "840" && currentView.w < SVG_W * 0.95) {
        animateViewBox({ x: 0, y: 0, w: SVG_W, h: SVG_H }, 450);
        setViewBtnState("world");
        setTimeout(() => {
          const anchor = getAnchorInStage(iso);
          showTooltip(iso, anchor, true);
        }, 470);
        return;
      }

      const anchor = getAnchorInStage(iso);
      showTooltip(iso, anchor, true);
    }

    // Bind events to country polygons and pins
    function bindTarget(el, iso) {
      el.addEventListener("mouseenter", (e) => {
        clearTimeout(hideTimer);
        if (pinnedIso && pinnedIso !== iso) {
          // Allow quick hover highlight without losing pinned card unless user clicks
          setActiveVisuals(iso);
          return;
        }
        const anchor = getAnchorInStage(iso, e);
        showTooltip(iso, anchor, pinnedIso === iso);
      });

      el.addEventListener("mousemove", (e) => {
        if (pinnedIso) return;
        if (hoveredIso === iso) {
          const anchor = getAnchorInStage(iso, e);
          lastAnchorPoint = anchor;
          positionTooltip(anchor);
        }
      });

      el.addEventListener("mouseleave", () => {
        if (pinnedIso) {
          setActiveVisuals(pinnedIso);
          return;
        }
        scheduleHide();
      });

      el.addEventListener("click", (e) => {
        e.stopPropagation();
        if (pinnedIso === iso) {
          unpinAndHide();
          return;
        }
        pinnedIso = iso;
        const anchor = getAnchorInStage(iso, e);
        showTooltip(iso, anchor, true);
        renderDrawer(byIso.get(iso), drawerEl, pillsContainer);
      });

      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          pinnedIso = iso;
          const anchor = getAnchorInStage(iso);
          showTooltip(iso, anchor, true);
          renderDrawer(byIso.get(iso), drawerEl, pillsContainer);
        }
      });
    }

    pathByIso.forEach((el, iso) => bindTarget(el, iso));
    pinByIso.forEach((el, iso) => bindTarget(el, iso));

    // Sticky hover inside tooltip
    tooltipEl.addEventListener("mouseenter", () => clearTimeout(hideTimer));
    tooltipEl.addEventListener("mouseleave", () => scheduleHide());

    // Click outside to unpin
    stageEl.addEventListener("click", (e) => {
      if (!e.target.closest(".country-path.active") && !e.target.closest(".map-pin-group") && !e.target.closest(".map-tooltip")) {
        unpinAndHide();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && pinnedIso) {
        unpinAndHide();
      }
    });

    window.addEventListener("resize", () => {
      if (tooltipEl.classList.contains("is-visible") && lastAnchorPoint) {
        const targetIso = pinnedIso || hoveredIso;
        if (targetIso) positionTooltip(getAnchorInStage(targetIso));
      }
    });

    // Map toolbar controls
    const btnWorld = document.getElementById("map-btn-world");
    const btnApac = document.getElementById("map-btn-apac");
    const btnZoomIn = document.getElementById("map-btn-zoom-in");
    const btnZoomOut = document.getElementById("map-btn-zoom-out");
    const btnReset = document.getElementById("map-btn-reset");

    function setViewBtnState(mode) {
      if (btnWorld) btnWorld.classList.toggle("is-active", mode === "world");
      if (btnApac) btnApac.classList.toggle("is-active", mode === "apac");
    }

    if (btnWorld) {
      btnWorld.addEventListener("click", () => {
        setViewBtnState("world");
        animateViewBox({ x: 0, y: 0, w: SVG_W, h: SVG_H }, 420);
      });
    }
    if (btnApac) {
      btnApac.addEventListener("click", () => {
        setViewBtnState("apac");
        animateViewBox(apacViewBox, 420);
      });
    }
    if (btnZoomIn) btnZoomIn.addEventListener("click", () => zoomBy(0.75));
    if (btnZoomOut) btnZoomOut.addEventListener("click", () => zoomBy(1.33));
    if (btnReset) {
      btnReset.addEventListener("click", () => {
        setViewBtnState("world");
        animateViewBox({ x: 0, y: 0, w: SVG_W, h: SVG_H }, 380);
        unpinAndHide();
      });
    }

    // Build clickable country pills + default drawer ready
    renderFallbackPills(countriesData, pillsContainer, drawerEl, (iso) => {
      selectCountryFromOutside(iso, true);
    });

    // Build print-friendly complete 14-jurisdiction table
    if (printMatrixEl) {
      printMatrixEl.innerHTML = `
        <h3 style="font-size:11pt;color:#0F3D2E;margin:0 0 6px;">Complete Global Project Footprint (14 Jurisdictions)</h3>
        <table class="print-country-table">
          <thead>
            <tr>
              <th style="width:18%;">Jurisdiction</th>
              <th style="width:7%;">Count</th>
              <th>Projects (Client / Lender &middot; Year)</th>
            </tr>
          </thead>
          <tbody>
            ${countriesData.map((c) => `
              <tr>
                <td><strong>${escapeHtml(c.name)}</strong> (${escapeHtml(c.isoAlpha2)})${c.isHomeBase ? "<br><small>Home Base</small>" : ""}</td>
                <td>${c.projects.length}</td>
                <td>${c.projects.map((p) => `${escapeHtml(p.title)} <em>(${escapeHtml(p.client)}, ${escapeHtml(p.year)})</em>`).join("; ")}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      `;
    }
  }

  function renderFallbackPills(countriesData, pillsContainer, drawerEl, onSelect) {
    if (!pillsContainer) return;
    pillsContainer.innerHTML = countriesData.map((c) => `
      <button type="button" class="country-pill" data-pill-iso="${escapeHtml(c.isoNumeric)}">
        <span class="country-pill-code">${escapeHtml(c.isoAlpha2)}</span>
        <span>${escapeHtml(c.name)}</span>
        <span class="country-pill-count">${c.projects.length}</span>
      </button>
    `).join("");

    pillsContainer.querySelectorAll(".country-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        const iso = btn.getAttribute("data-pill-iso");
        const country = countriesData.find((c) => c.isoNumeric === iso);
        if (!country) return;
        const alreadyOpen = btn.classList.contains("is-selected") && drawerEl && drawerEl.classList.contains("is-open");
        if (alreadyOpen) {
          btn.classList.remove("is-selected");
          drawerEl.classList.remove("is-open");
          return;
        }
        renderDrawer(country, drawerEl, pillsContainer);
        onSelect(iso);
      });
    });
  }

  function renderDrawer(country, drawerEl, pillsContainer) {
    if (!drawerEl || !country) return;
    if (pillsContainer) {
      pillsContainer.querySelectorAll(".country-pill").forEach((btn) => {
        btn.classList.toggle("is-selected", btn.getAttribute("data-pill-iso") === country.isoNumeric);
      });
    }

    drawerEl.innerHTML = `
      <div class="drawer-header">
        <div class="drawer-title-group">
          <span class="iso-badge dark">${escapeHtml(country.isoAlpha2)}</span>
          <div>
            <h3>${escapeHtml(country.name)}</h3>
            <div class="drawer-subtitle">${escapeHtml(country.note || "Project Jurisdiction")} &middot; ${country.projects.length} Project${country.projects.length === 1 ? "" : "s"}</div>
          </div>
        </div>
        <button type="button" class="btn btn-ghost btn-sm" id="drawer-close-btn">Close</button>
      </div>
      <div class="drawer-projects-grid">
        ${country.projects.map((p) => `
          <div class="drawer-project-card">
            <div class="title">${escapeHtml(p.title)}</div>
            <div class="meta">
              <span class="lender-chip">${escapeHtml(p.client)}</span>
              <span>${escapeHtml(p.year)}</span>
            </div>
          </div>
        `).join("")}
      </div>
    `;
    drawerEl.classList.add("is-open");

    const closeBtn = drawerEl.querySelector("#drawer-close-btn");
    if (closeBtn) {
      closeBtn.addEventListener("click", () => {
        drawerEl.classList.remove("is-open");
        if (pillsContainer) {
          pillsContainer.querySelectorAll(".country-pill").forEach((b) => b.classList.remove("is-selected"));
        }
      });
    }
  }

  window.initGlobalMap = initGlobalMap;
})();
