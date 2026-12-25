/* ==========================================================================
   SHREEJI PRIME RELOCATION — ENTERPRISE V2 INTERACTIVE MODULES
   1. Expanding 3-Segment Pathway Panels (Writer inspired)
   2. Tabbed Service Spotlight Showcase w/ Curtain Image Wipe
   3. Interactive Move Estimator Calculator (PMR inspired)
   4. Scroll-triggered Curtain Image Reveals
   ========================================================================== */

(function () {
  "use strict";

  const data = window.SITE_DATA;
  if (!data) return;

  const CHECK_ICON =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>';
  const ARROW_ICON =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" width="16" height="16"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>';

  // 1. EXPANDING 3-SEGMENT PATHWAY PANELS
  const pathwayWrap = document.getElementById("pathwayGrid");
  if (pathwayWrap) {
    const panels = pathwayWrap.querySelectorAll(".pathway-panel");
    panels.forEach((panel) => {
      panel.addEventListener("mouseenter", () => {
        panels.forEach((p) => p.classList.remove("active"));
        panel.classList.add("active");
      });
    });
  }

  // 2. INTERACTIVE TABBED SERVICE SPOTLIGHT (w/ Curtain Image Wipe!)
  const spotlightMount = document.getElementById("serviceSpotlightMount");
  if (spotlightMount) {
    const services = data.services;

    function renderSpotlight(activeId) {
      const s = services.find((item) => item.id === activeId) || services[0];
      spotlightMount.querySelectorAll(".spotlight-tab-btn").forEach((btn) =>
        btn.classList.toggle("active", btn.dataset.spotId === s.id)
      );

      const stage = document.getElementById("spotlightStage");
      if (!stage) return;
      stage.innerHTML = `
        <div class="spotlight-img-box">
          <img src="${s.image}" alt="${s.title}" />
        </div>
        <div class="spotlight-info">
          <span class="eyebrow">${s.num} • ${s.tag} Division</span>
          <h3>${s.title}</h3>
          <p>${s.shortDesc}</p>
          <ul class="spotlight-checks">
            ${s.checklist
              .slice(0, 4)
              .map((pt) => `<li>${CHECK_ICON}<span>${pt}</span></li>`)
              .join("")}
          </ul>
          <div style="display:flex; flex-wrap:wrap; gap:12px;">
            <button class="btn btn-gold btn-sm" type="button" data-open-quote="${s.title}">
              Get Free Quote ${ARROW_ICON}
            </button>
            <a href="${s.pageUrl}" class="btn btn-outline btn-sm">
              View Full Page
            </a>
          </div>
        </div>
      `;
    }

    spotlightMount.innerHTML = `
      <div class="spotlight-shell">
        <div class="spotlight-tabs">
          ${services
            .map(
              (s, i) => `
            <button class="spotlight-tab-btn ${i === 0 ? "active" : ""}" type="button" data-spot-id="${s.id}">
              <span class="spotlight-tab-left">
                <span class="spotlight-tab-num">${s.num}</span>
                <span>
                  <span class="spotlight-tab-title">${s.title}</span>
                  <span class="spotlight-tab-sub">${s.tag}</span>
                </span>
              </span>
            </button>`
            )
            .join("")}
        </div>
        <div class="spotlight-stage" id="spotlightStage"></div>
      </div>
    `;

    spotlightMount.querySelectorAll(".spotlight-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => renderSpotlight(btn.dataset.spotId));
    });

    renderSpotlight(services[0].id);
  }

  // 3. INTERACTIVE MOVE ESTIMATOR CALCULATOR (PM Relocations Inspired!)
  const estMount = document.getElementById("moveEstimatorMount");
  if (estMount) {
    const TYPES = [
      { id: "1bhk", label: "1 BHK Home", service: "Packers and Movers", base: 6500, truck: "14 ft Closed Truck", crew: "3 Movers", mult: 1.0 },
      { id: "2bhk", label: "2 BHK Home", service: "Packers and Movers", base: 11500, truck: "17 ft Container", crew: "4–5 Movers", mult: 1.35 },
      { id: "3bhk", label: "3+ BHK / Villa", service: "Packers and Movers", base: 18500, truck: "20 ft Container", crew: "6 Movers", mult: 1.75 },
      { id: "car", label: "Car Carrier", service: "Car Carrier", base: 7500, truck: "Hydraulic Carrier", crew: "2 Specialists", mult: 1.1 },
      { id: "industrial", label: "Industrial Plant", service: "Industrial Shifting", base: 28000, truck: "Flatbed + Crane", crew: "Rigging Team", mult: 2.1 },
      { id: "lab", label: "Lab Equipment", service: "Lab Equipment Service", base: 19500, truck: "Air-Ride Vehicle", crew: "ESD Tech Crew", mult: 1.55 },
      { id: "warehouse", label: "Warehouse", service: "Warehouse", base: 4500, truck: "Palletized Bay", crew: "Monthly Storage", mult: 0.9 },
    ];

    const DISTANCES = [
      { id: "local", label: "Within Pune", add: 0, time: "Same Day" },
      { id: "short", label: "100 – 500 km", add: 7500, time: "1 – 2 Days" },
      { id: "mid", label: "500 – 1,200 km", add: 15500, time: "2 – 3 Days" },
      { id: "long", label: "1,200+ km (Pan-India)", add: 24500, time: "4 – 5 Days" },
    ];

    const ADDONS = [
      { id: "insurance", label: "Transit Insurance", add: 2200 },
      { id: "crating", label: "Wooden Crating", add: 3800 },
      { id: "car", label: "Extra Car Shift", add: 9500 },
    ];

    let state = {
      type: "2bhk",
      dist: "short",
      addons: new Set(["insurance"]),
    };

    function formatINR(n) {
      return "₹" + (Math.round(n / 100) * 100).toLocaleString("en-IN");
    }

    function updateEstimate() {
      const t = TYPES.find((x) => x.id === state.type) || TYPES[0];
      const d = DISTANCES.find((x) => x.id === state.dist) || DISTANCES[0];
      let addonCost = 0;
      state.addons.forEach((id) => {
        const a = ADDONS.find((x) => x.id === id);
        if (a) addonCost += a.add;
      });

      const isStorage = t.id === "warehouse";
      const low = isStorage
        ? t.base + addonCost * 0.4
        : t.base + d.add * t.mult * 0.8 + addonCost;
      const high = low * 1.24;

      const rangeEl = document.getElementById("estPriceRange");
      rangeEl.textContent = isStorage
        ? `${formatINR(low)} – ${formatINR(high)} / mo`
        : `${formatINR(low)} – ${formatINR(high)}`;

      rangeEl.classList.remove("route-text-rise");
      void rangeEl.offsetWidth;
      rangeEl.classList.add("route-text-rise");

      document.getElementById("estTruck").textContent = t.truck;
      document.getElementById("estCrew").textContent = t.crew;
      document.getElementById("estTime").textContent = isStorage ? "Flexible Plan" : d.time;
      document.getElementById("estLabelTop").textContent = isStorage
        ? `Estimated Monthly Storage • ${t.label}`
        : `Estimated Budget • ${t.label} (${d.label})`;

      const lockBtn = document.getElementById("estLockBtn");
      lockBtn.onclick = () => {
        const dummy = document.createElement("button");
        dummy.dataset.openQuote = t.service;
        dummy.style.display = "none";
        document.body.appendChild(dummy);
        dummy.click();
        dummy.remove();
      };
    }

    estMount.innerHTML = `
      <div class="estimator-shell">
        <div>
          <div class="est-group">
            <span class="est-label">1. What Are You Moving?</span>
            <div class="est-pills" id="estTypes">
              ${TYPES.map(
                (t) =>
                  `<button type="button" class="est-pill ${t.id === state.type ? "active" : ""}" data-type="${t.id}">${t.label}</button>`
              ).join("")}
            </div>
          </div>

          <div class="est-group">
            <span class="est-label">2. Approximate Distance</span>
            <div class="est-pills" id="estDists">
              ${DISTANCES.map(
                (d) =>
                  `<button type="button" class="est-pill ${d.id === state.dist ? "active" : ""}" data-dist="${d.id}">${d.label}</button>`
              ).join("")}
            </div>
          </div>

          <div class="est-group">
            <span class="est-label">3. Optional Protection Add-Ons</span>
            <div class="est-pills" id="estAddons">
              ${ADDONS.map(
                (a) =>
                  `<button type="button" class="est-pill est-addon-pill ${state.addons.has(a.id) ? "active" : ""}" data-addon="${a.id}">+ ${a.label}</button>`
              ).join("")}
            </div>
          </div>
        </div>

        <div class="est-result-card">
          <span class="route-corridor-tag" id="estLabelTop">Estimated Budget • 2 BHK Home</span>
          <div class="est-price-tag" id="estPriceRange">₹18,500 – ₹22,900</div>
          <p style="font-size:0.86rem; color:rgba(226,232,240,0.82);">Includes standard multi-layer packing, loading &amp; dedicated move coordinator.</p>

          <div class="est-result-meta">
            <div class="est-meta-item">
              <label>Vehicle Type</label>
              <strong id="estTruck">17 ft Container</strong>
            </div>
            <div class="est-meta-item">
              <label>Est. Crew</label>
              <strong id="estCrew">4–5 Movers</strong>
            </div>
            <div class="est-meta-item" style="grid-column: span 2;">
              <label>Estimated Transit Time</label>
              <strong id="estTime">1 – 2 Days</strong>
            </div>
          </div>

          <button class="btn btn-gold" type="button" id="estLockBtn" style="width:100%;">
            Lock Exact Free Survey Quote ${ARROW_ICON}
          </button>
          <div class="est-disclaimer">*Indicative range. Final written quote provided after free survey.</div>
        </div>
      </div>
    `;

    estMount.querySelectorAll("[data-type]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.type = btn.dataset.type;
        estMount.querySelectorAll("[data-type]").forEach((b) =>
          b.classList.toggle("active", b === btn)
        );
        updateEstimate();
      });
    });
    estMount.querySelectorAll("[data-dist]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.dist = btn.dataset.dist;
        estMount.querySelectorAll("[data-dist]").forEach((b) =>
          b.classList.toggle("active", b === btn)
        );
        updateEstimate();
      });
    });
    estMount.querySelectorAll("[data-addon]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.addon;
        if (state.addons.has(id)) state.addons.delete(id);
        else state.addons.add(id);
        btn.classList.toggle("active");
        updateEstimate();
      });
    });

    updateEstimate();
  }

  // 4. SCROLL-LINKED CURTAIN IMAGE REVEALS
  const curtainEls = document.querySelectorAll(".curtain-reveal");
  if (curtainEls.length) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16 }
    );
    curtainEls.forEach((el) => obs.observe(el));
  }
})();
