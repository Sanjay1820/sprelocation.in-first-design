/* ==========================================================================
   SHREEJI PRIME RELOCATION — V3 MODERN CORPORATE UI ENGINE
   Clean, fast, cohesive engine powering all 12 pages from `window.SITE_DATA`.
   ========================================================================== */

(function () {
  "use strict";

  const data = window.SITE_DATA;
  if (!data) return;

  const ICONS = {
    check:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    arrowRight:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',
    phone:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="16" height="16"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    star:
      '<svg viewBox="0 0 24 24" fill="currentColor" width="15" height="15"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    chevronDown:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" width="16" height="16"><polyline points="6 9 12 15 18 9"/></svg>',
    play:
      '<svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24"><polygon points="6 4 20 12 6 20 6 4"/></svg>',
    photo:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="13" height="13"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>',
    video:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="13" height="13"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>',
  };

  // 1. V3 FULL-BLEED HERO SLIDER WITH NUMBERED BOTTOM RAIL (Never pauses on hover!)
  function initHeroV3() {
    const track = document.getElementById("heroV3Track");
    const rail = document.getElementById("heroV3Rail");
    const progress = document.getElementById("heroV3Progress");
    if (!track || !rail) return;

    const slides = data.services;
    const DURATION = 4400;
    let current = 0;
    let timer = null;

    const COPY = {
      "industrial-shifting": "Precision dismantling, crane rigging, custom wooden crating, and heavy plant shifting across Pune MIDC and all of India.",
      "packers-and-movers": "Complete door-to-door home and office relocation with multi-layer protective packing, neat loading, and punctual unpacking.",
      "car-carrier": "Scratch-free enclosed hydraulic car carriers delivering sedans, luxury SUVs, and two-wheelers safely across India.",
      warehouse: "Clean, pest-controlled, 24×7 CCTV-monitored warehousing in Chikhali, Pune for household goods, stock, and machinery.",
      insurance: "Comprehensive all-risk transit insurance from pickup to final delivery for total financial peace of mind.",
      "lab-equipment-service": "Shock-proof, anti-static, vibration-controlled transport for sensitive scientific, diagnostic, pharma, and R&D instruments.",
    };

    track.innerHTML = slides
      .map(
        (s, i) => `
      <div class="hero-v3-slide" data-idx="${i}">
        <img class="hero-v3-img" src="${s.image}" alt="${s.title}" />
        <div class="hero-v3-scrim"></div>
        <div class="container hero-v3-inner">
          <div class="hero-v3-copy">
            <span class="hero-v3-tag">${s.num} / 0${slides.length} &nbsp;•&nbsp; ${s.tag}</span>
            <h1 class="hero-v3-title">${s.title}</h1>
            <p class="hero-v3-desc">${COPY[s.id] || s.shortDesc}</p>
            <div class="hero-v3-actions">
              <button class="btn btn-gold" type="button" data-open-quote="${s.title}">
                Request Free Quote ${ICONS.arrowRight}
              </button>
              <a class="btn btn-outline-light" href="${s.pageUrl}">
                Explore Service
              </a>
            </div>
          </div>
        </div>
      </div>`
      )
      .join("");

    rail.innerHTML = slides
      .map(
        (s, i) => `
      <button class="hero-rail-btn ${i === 0 ? "active" : ""}" type="button" data-slide="${i}">
        <span class="hero-rail-num">${s.num}</span>
        <span class="hero-rail-name">${s.title}</span>
      </button>`
      )
      .join("");

    function restartProgress() {
      if (!progress) return;
      progress.classList.remove("running");
      void progress.offsetWidth;
      progress.classList.add("running");
    }

    function goTo(index) {
      current = (index + slides.length) % slides.length;
      track.querySelectorAll(".hero-v3-slide").forEach((el, i) => {
        if (i === current) {
          el.classList.remove("active");
          void el.offsetWidth;
          el.classList.add("active");
        } else {
          el.classList.remove("active");
        }
      });
      rail.querySelectorAll(".hero-rail-btn").forEach((btn, i) =>
        btn.classList.toggle("active", i === current)
      );
      restartProgress();
    }

    function startAuto() {
      clearInterval(timer);
      timer = setInterval(() => goTo(current + 1), DURATION);
      restartProgress();
    }

    rail.querySelectorAll(".hero-rail-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        goTo(parseInt(btn.dataset.slide, 10));
        startAuto();
      });
    });

    requestAnimationFrame(() => goTo(0));
    startAuto();
  }

  // 2. STATS ROW
  function renderStats() {
    const el = document.getElementById("statsGrid");
    if (!el) return;
    el.innerHTML = data.stats
      .map(
        (s) => `
      <div class="stat-cell">
        <div class="stat-value" data-target="${s.number}" data-suffix="${s.suffix}">0<span>${s.suffix}</span></div>
        <div class="stat-label">${s.label}</div>
      </div>`
      )
      .join("");
  }

  // 3. ABOUT FEATURE ROWS
  function renderAboutHighlights() {
    const el = document.getElementById("aboutHighlights");
    if (!el) return;
    el.innerHTML = data.about.highlights
      .map(
        (h, i) => `
      <div class="feature-row">
        <span class="feature-row-num">0${i + 1}</span>
        <div><strong>${h.title}</strong><span>${h.text}</span></div>
      </div>`
      )
      .join("");
  }

  // 4. SERVICES FILTER & CLEAN CORPORATE CARDS
  function renderServiceFilters() {
    const el = document.getElementById("serviceFilters");
    if (!el) return;
    el.innerHTML = data.serviceCategories
      .map(
        (c, i) =>
          `<button class="filter-btn ${i === 0 ? "active" : ""}" data-filter="${c.id}" type="button">${c.label}</button>`
      )
      .join("");
    el.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        el.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderServices(btn.dataset.filter);
      });
    });
  }

  function renderServices(filter = "all") {
    const el = document.getElementById("servicesGrid");
    if (!el) return;
    const list = filter === "all" ? data.services : data.services.filter((s) => s.category === filter);
    el.innerHTML = list
      .map(
        (s) => `
      <article class="svc-card">
        <a href="${s.pageUrl}" class="svc-media">
          <img src="${s.image}" alt="${s.title}" loading="lazy" />
          <span class="svc-num">${s.num}</span>
        </a>
        <div class="svc-body">
          <span class="svc-cat">${s.tag}</span>
          <h3 class="svc-title"><a href="${s.pageUrl}">${s.title}</a></h3>
          <p class="svc-desc">${s.shortDesc}</p>
          <div class="svc-footer">
            <a class="svc-link" href="${s.pageUrl}">Explore Service ${ICONS.arrowRight}</a>
            <button class="svc-quote-btn" type="button" data-open-quote="${s.title}">Get Quote</button>
          </div>
        </div>
      </article>`
      )
      .join("");
  }

  // 5. DEDICATED INDIVIDUAL SERVICE PAGE RENDERER
  function renderServiceDetailPage() {
    const mount = document.getElementById("serviceDetailMount");
    if (!mount) return;
    const s = data.services.find((item) => item.id === mount.dataset.serviceId);
    if (!s) return;

    const sidebarLinks = data.services
      .map(
        (item) =>
          `<a href="${item.pageUrl}" class="sidebar-service-link ${item.id === s.id ? "active" : ""}"><span>${item.title}</span><span>${item.num}</span></a>`
      )
      .join("");
    const galleryHtml = (s.gallery || [s.image])
      .map((img) => `<img src="${img}" alt="${s.title}" loading="lazy" />`)
      .join("");

    mount.innerHTML = `
      <section class="page-hero">
        <div class="container page-hero-grid">
          <div>
            <nav class="breadcrumbs"><a href="index.html">Home</a><span>/</span><a href="services.html">Services</a><span>/</span><span class="current">${s.title}</span></nav>
            <span class="kicker">${s.tag} • ${s.num}</span>
            <h1 class="page-hero-title">${s.title}</h1>
            <p class="page-hero-desc">${s.shortDesc}</p>
            <div style="display:flex; flex-wrap:wrap; gap:12px; margin-top:24px;">
              <button class="btn btn-gold" type="button" data-open-quote="${s.title}">Request Quote ${ICONS.arrowRight}</button>
              <a class="btn btn-outline" href="tel:+91${data.brand.phones[0]}">${ICONS.phone} ${data.brand.phones[0]}</a>
            </div>
          </div>
          <div class="page-hero-img"><img src="${s.image}" alt="${s.title}" /></div>
        </div>
      </section>
      <section class="section">
        <div class="container detail-layout">
          <div>
            <div class="detail-main-img"><img src="${s.image}" alt="${s.title}" /></div>
            <div class="detail-block">
              <span class="kicker">Overview</span>
              <h2>${s.title} in Pune &amp; Pan-India</h2>
              <p>${s.fullDesc}</p>
            </div>
            <div class="detail-block">
              <span class="kicker">Deliverables</span>
              <h2>What's Included</h2>
              <div class="detail-feature-grid">${s.checklist.map((item) => `<div class="detail-feature-card">${ICONS.check}<span>${item}</span></div>`).join("")}</div>
            </div>
            <div class="detail-block">
              <span class="kicker">Gallery</span>
              <h2>Real Operations</h2>
              <div class="detail-gallery-pair">${galleryHtml}</div>
            </div>
          </div>
          <aside class="detail-sidebar">
            <div class="sidebar-card"><h3>All 6 Services</h3><div class="sidebar-service-list">${sidebarLinks}</div></div>
            <div class="sidebar-card sidebar-card-navy">
              <h3>Pune Dispatch Desk</h3>
              <p style="font-size:0.88rem; color:rgba(255,255,255,0.78);">Call anytime for an estimate on <strong>${s.title}</strong>.</p>
              <div class="sidebar-phone-list">${data.brand.phones.map((p) => `<a href="tel:+91${p}">${ICONS.phone} +91 ${p}</a>`).join("")}</div>
              <button class="btn btn-gold" style="width:100%;" type="button" data-open-quote="${s.title}">Get Free Quote</button>
            </div>
          </aside>
        </div>
      </section>`;
  }

  // 6. CLEAN MOVE ESTIMATOR CALCULATOR (PMR Inspired!)
  function initMoveCalculator() {
    const mount = document.getElementById("moveCalcMount");
    if (!mount) return;

    const TYPES = [
      { id: "1bhk", label: "1 BHK Home", service: "Packers and Movers", base: 6500, truck: "14 ft Container", crew: "3 Movers", mult: 1.0 },
      { id: "2bhk", label: "2 BHK Home", service: "Packers and Movers", base: 11500, truck: "17 ft Container", crew: "4–5 Movers", mult: 1.35 },
      { id: "3bhk", label: "3+ BHK Villa", service: "Packers and Movers", base: 18500, truck: "20 ft Container", crew: "6 Movers", mult: 1.75 },
      { id: "car", label: "Car Carrier", service: "Car Carrier", base: 7500, truck: "Hydraulic Carrier", crew: "2 Specialists", mult: 1.1 },
      { id: "industrial", label: "Industrial Plant", service: "Industrial Shifting", base: 28000, truck: "Flatbed + Crane", crew: "Rigging Crew", mult: 2.1 },
      { id: "lab", label: "Lab Equipment", service: "Lab Equipment Service", base: 19500, truck: "Air-Ride Vehicle", crew: "ESD Techs", mult: 1.55 },
      { id: "warehouse", label: "Warehouse", service: "Warehouse", base: 4500, truck: "Palletized Bay", crew: "Monthly Plan", mult: 0.9 },
    ];
    const DISTS = [
      { id: "local", label: "Within Pune", add: 0, time: "Same Day" },
      { id: "short", label: "100 – 500 km", add: 7500, time: "1 – 2 Days" },
      { id: "mid", label: "500 – 1,200 km", add: 15500, time: "2 – 3 Days" },
      { id: "long", label: "1,200+ km", add: 24500, time: "4 – 5 Days" },
    ];
    const ADDONS = [
      { id: "ins", label: "Transit Insurance", add: 2200 },
      { id: "crate", label: "Wooden Crating", add: 3800 },
      { id: "car2", label: "Extra Car Shift", add: 9500 },
    ];
    const state = { type: "2bhk", dist: "short", addons: new Set(["ins"]) };
    const inr = (n) => "₹" + (Math.round(n / 100) * 100).toLocaleString("en-IN");

    mount.innerHTML = `
      <div class="calc-grid">
        <div>
          <div class="calc-group">
            <span class="calc-label">01. Select Move Type</span>
            <div class="calc-pills">${TYPES.map((t) => `<button type="button" class="calc-pill ${t.id === state.type ? "active" : ""}" data-ctype="${t.id}">${t.label}</button>`).join("")}</div>
          </div>
          <div class="calc-group">
            <span class="calc-label">02. Approximate Distance</span>
            <div class="calc-pills">${DISTS.map((d) => `<button type="button" class="calc-pill ${d.id === state.dist ? "active" : ""}" data-cdist="${d.id}">${d.label}</button>`).join("")}</div>
          </div>
          <div class="calc-group">
            <span class="calc-label">03. Protection Add-Ons</span>
            <div class="calc-pills">${ADDONS.map((a) => `<button type="button" class="calc-pill calc-addon ${state.addons.has(a.id) ? "active" : ""}" data-caddon="${a.id}">+ ${a.label}</button>`).join("")}</div>
          </div>
        </div>
        <div class="calc-summary">
          <div>
            <span class="kicker kicker-light" id="calcTag">Indicative Budget</span>
            <div class="calc-price" id="calcPrice">₹18,500 – ₹22,900</div>
            <p style="font-size:0.86rem; color:rgba(255,255,255,0.74);">Includes protective packing, safe loading &amp; move supervision.</p>
            <div class="calc-meta">
              <div><label>Vehicle</label><strong id="calcTruck">17 ft Container</strong></div>
              <div><label>Est. Crew</label><strong id="calcCrew">4–5 Movers</strong></div>
              <div style="grid-column:span 2;"><label>Transit Time</label><strong id="calcTime">1 – 2 Days</strong></div>
            </div>
          </div>
          <button class="btn btn-gold" type="button" id="calcLockBtn" style="width:100%;">Lock Free Survey Quote ${ICONS.arrowRight}</button>
        </div>
      </div>`;

    function update() {
      const t = TYPES.find((x) => x.id === state.type);
      const d = DISTS.find((x) => x.id === state.dist);
      let extra = 0;
      state.addons.forEach((id) => { extra += ADDONS.find((x) => x.id === id).add; });
      const isStore = t.id === "warehouse";
      const low = isStore ? t.base + extra * 0.4 : t.base + d.add * t.mult * 0.8 + extra;
      document.getElementById("calcPrice").textContent = isStore ? `${inr(low)} – ${inr(low * 1.24)} / mo` : `${inr(low)} – ${inr(low * 1.24)}`;
      document.getElementById("calcTag").textContent = `${t.label} • ${isStore ? "Storage" : d.label}`;
      document.getElementById("calcTruck").textContent = t.truck;
      document.getElementById("calcCrew").textContent = t.crew;
      document.getElementById("calcTime").textContent = isStore ? "Flexible Plan" : d.time;
      document.getElementById("calcLockBtn").onclick = () => openQuoteModal(t.service);
    }

    mount.querySelectorAll("[data-ctype]").forEach((b) => b.addEventListener("click", () => {
      state.type = b.dataset.ctype;
      mount.querySelectorAll("[data-ctype]").forEach((x) => x.classList.toggle("active", x === b));
      update();
    }));
    mount.querySelectorAll("[data-cdist]").forEach((b) => b.addEventListener("click", () => {
      state.dist = b.dataset.cdist;
      mount.querySelectorAll("[data-cdist]").forEach((x) => x.classList.toggle("active", x === b));
      update();
    }));
    mount.querySelectorAll("[data-caddon]").forEach((b) => b.addEventListener("click", () => {
      const id = b.dataset.caddon;
      state.addons.has(id) ? state.addons.delete(id) : state.addons.add(id);
      b.classList.toggle("active");
      update();
    }));
    update();
  }

  // 7. GALLERY, PROCESS, TESTIMONIALS, FAQs
  function renderGallery(filter = "all") {
    const el = document.getElementById("galleryGrid");
    if (!el) return;
    const list = filter === "all" ? data.mediaGallery : data.mediaGallery.filter((m) => m.type === filter);
    el.innerHTML = list
      .map(
        (m) => `
      <div class="media-card ${m.featured && filter === "all" ? "media-featured" : ""}" data-media-id="${m.id}" role="button" tabindex="0">
        <img src="${m.thumbnail}" alt="${m.title}" loading="lazy" />
        <span class="media-badge ${m.type === "video" ? "media-badge-video" : ""}">${m.type === "video" ? ICONS.video + " Video" : ICONS.photo + " Photo"}</span>
        ${m.type === "video" ? `<div class="play-circle">${ICONS.play}</div>` : ""}
        <div class="media-overlay"><h4>${m.title}</h4><p>${m.subtitle}</p></div>
      </div>`
      )
      .join("");
    el.querySelectorAll("[data-media-id]").forEach((c) => c.addEventListener("click", () => openMediaModal(c.dataset.mediaId)));
  }

  function initGalleryFilters() {
    const el = document.getElementById("galleryFilters");
    if (!el) return;
    el.querySelectorAll(".filter-btn").forEach((btn) => btn.addEventListener("click", () => {
      el.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderGallery(btn.dataset.mediaFilter);
    }));
  }

  function renderProcess() {
    const el = document.getElementById("processGrid");
    if (!el) return;
    el.innerHTML = data.processSteps
      .map((p) => `<div class="process-step reveal"><div class="process-num">${p.num}</div><h3>${p.title}</h3><p>${p.desc}</p></div>`)
      .join("");
  }

  function renderTestimonials() {
    const el = document.getElementById("testimonialsGrid");
    if (!el) return;
    el.innerHTML = data.testimonials
      .map(
        (t) => `
      <article class="testimonial-card reveal">
        <div class="stars">${ICONS.star.repeat(5)}</div>
        <p class="testimonial-text">&ldquo;${t.quote}&rdquo;</p>
        <div class="testimonial-author">
          <div class="author-avatar">${t.initials}</div>
          <div class="author-info"><strong>${t.name}</strong><span>${t.role}</span></div>
        </div>
      </article>`
      )
      .join("");
  }

  function renderFaqs() {
    const el = document.getElementById("faqWrap");
    if (!el) return;
    el.innerHTML = data.faqs
      .map(
        (f, i) => `
      <div class="faq-item ${i === 0 ? "open" : ""}">
        <button class="faq-question" type="button" aria-expanded="${i === 0}"><span>${f.q}</span><span class="faq-chevron">${ICONS.chevronDown}</span></button>
        <div class="faq-answer" style="${i === 0 ? "max-height:240px;" : ""}"><div class="faq-answer-inner">${f.a}</div></div>
      </div>`
      )
      .join("");
    el.querySelectorAll(".faq-question").forEach((btn) => btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      const ans = item.querySelector(".faq-answer");
      const open = item.classList.contains("open");
      el.querySelectorAll(".faq-item").forEach((o) => {
        o.classList.remove("open");
        o.querySelector(".faq-question").setAttribute("aria-expanded", "false");
        o.querySelector(".faq-answer").style.maxHeight = null;
      });
      if (!open) {
        item.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
        ans.style.maxHeight = ans.scrollHeight + "px";
      }
    }));
  }

  function populateServiceDropdowns() {
    document.querySelectorAll("[data-service-select]").forEach((select) => {
      const first = select.options[0] ? select.options[0].outerHTML : '<option value="">Select Service</option>';
      select.innerHTML = first + data.services.map((s) => `<option value="${s.title}">${s.title}</option>`).join("");
    });
  }

  // Modals & Toast
  function openBackdrop(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.add("open");
    document.body.style.overflow = "hidden";
  }
  function closeAllModals() {
    document.querySelectorAll(".modal-backdrop.open").forEach((m) => m.classList.remove("open"));
    document.body.style.overflow = "";
  }
  function openQuoteModal(preselect = "") {
    const sel = document.getElementById("modalServiceSelect");
    if (sel && preselect) sel.value = preselect;
    openBackdrop("quoteModal");
  }
  function openMediaModal(id) {
    const m = data.mediaGallery.find((x) => x.id === id);
    if (!m) return;
    if (m.type === "video") {
      document.getElementById("mediaModalContent").innerHTML = `<div class="video-placeholder"><div class="video-placeholder-icon">${ICONS.play}</div><h3 style="margin-bottom:8px;">${m.title}</h3><p style="color:rgba(255,255,255,0.78); max-width:440px; margin:0 auto;">Video slot ready — upload your project reels directly once the dynamic CMS database is connected.</p></div>`;
      openBackdrop("mediaModal");
    } else {
      document.getElementById("lightboxContent").innerHTML = `<img src="${m.thumbnail}" alt="${m.title}" /><div class="lightbox-caption">${m.title} — ${m.subtitle}</div>`;
      openBackdrop("lightboxModal");
    }
  }

  document.addEventListener("click", (e) => {
    const q = e.target.closest("[data-open-quote]");
    if (q) { openQuoteModal(q.dataset.openQuote || ""); return; }
    if (e.target.closest("[data-close-modal]") || e.target.classList.contains("modal-backdrop")) closeAllModals();
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeAllModals(); });

  function showToast(msg) {
    const t = document.getElementById("toast");
    if (!t) return;
    t.innerHTML = `${ICONS.check}<span>${msg}</span>`;
    t.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => t.classList.remove("show"), 4000);
  }

  document.addEventListener("submit", (e) => {
    const form = e.target.closest(".js-quote-form");
    if (!form) return;
    e.preventDefault();
    const fd = new FormData(form);
    const phone = (fd.get("phone") || "").toString().trim();
    if (!phone) { showToast("Please enter your mobile number."); return; }
    const btn = form.querySelector('button[type="submit"]');
    const orig = btn.innerHTML;
    btn.disabled = true;
    btn.textContent = "Sending…";
    setTimeout(() => {
      btn.disabled = false;
      btn.innerHTML = orig;
      form.reset();
      closeAllModals();
      showToast(`Request received! Our team will call ${phone} shortly.`);
    }, 500);
  });

  // Chrome, Scroll Reveal & Counters
  function initChrome() {
    const h = document.getElementById("siteHeader");
    const t = document.getElementById("scrollTopBtn");
    window.addEventListener("scroll", () => {
      h?.classList.toggle("scrolled", window.scrollY > 20);
      t?.classList.toggle("visible", window.scrollY > 360);
    });
    t?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    const mt = document.getElementById("mobileToggle");
    const md = document.getElementById("mobileDrawer");
    mt?.addEventListener("click", () => md.classList.toggle("open"));
    md?.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => md.classList.remove("open")));
  }

  function observeAll() {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("visible"); obs.unobserve(en.target); }
      }),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal, .img-reveal").forEach((el) => obs.observe(el));
  }

  function initCounters() {
    const grid = document.getElementById("statsGrid");
    if (!grid) return;
    let ran = false;
    const obs = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting || ran) return;
      ran = true;
      grid.querySelectorAll(".stat-value").forEach((el) => {
        const target = parseFloat(el.dataset.target);
        const suffix = el.dataset.suffix || "";
        const dec = !Number.isInteger(target);
        const start = performance.now();
        function tick(now) {
          const p = Math.min((now - start) / 1100, 1);
          const v = target * (1 - Math.pow(1 - p, 3));
          el.innerHTML = `${dec ? v.toFixed(1) : Math.round(v).toLocaleString("en-IN")}<span>${suffix}</span>`;
          if (p < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.25 });
    obs.observe(grid);
  }

  initHeroV3();
  renderStats();
  renderAboutHighlights();
  renderServiceFilters();
  renderServices("all");
  renderServiceDetailPage();
  initMoveCalculator();
  renderGallery("all");
  initGalleryFilters();
  renderProcess();
  renderTestimonials();
  renderFaqs();
  populateServiceDropdowns();
  initChrome();
  observeAll();
  initCounters();
})();
