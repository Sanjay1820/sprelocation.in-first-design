/* ==========================================================================
   SHREEJI PRIME RELOCATION — MULTI-PAGE DYNAMIC UI ENGINE
   Renders dynamic grids, individual service pages, modals, lightbox & forms
   cleanly from `window.SITE_DATA`.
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
      '<svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    chevronDown:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" width="16" height="16"><polyline points="6 9 12 15 18 9"/></svg>',
    play:
      '<svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24"><polygon points="6 4 20 12 6 20 6 4"/></svg>',
    shield:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="22" height="22"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>',
    lab:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="22" height="22"><path d="M10 2v7.31"/><path d="M14 9.3V1.99"/><path d="M8.5 2h7"/><path d="M14 9.3a6.5 6.5 0 1 1-4 0"/><path d="M5.52 16h12.96"/></svg>',
    clock:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="22" height="22"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
    truck:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="22" height="22"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>',
    photo:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="13" height="13"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>',
    video:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="13" height="13"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>',
  };

  // Stats Ribbon
  function renderStats() {
    const el = document.getElementById("statsGrid");
    if (!el) return;
    el.innerHTML = data.stats
      .map(
        (s) => `
      <div class="stat-item">
        <div class="stat-value" data-target="${s.number}" data-suffix="${s.suffix}">0<span>${s.suffix}</span></div>
        <div class="stat-label">${s.label}</div>
      </div>`
      )
      .join("");
  }

  // About Highlights
  function renderAboutHighlights() {
    const el = document.getElementById("aboutHighlights");
    if (!el) return;
    el.innerHTML = data.about.highlights
      .map(
        (h) => `
      <div class="highlight-item">
        <div class="highlight-icon">${ICONS.check}</div>
        <div><strong>${h.title}</strong><span>${h.text}</span></div>
      </div>`
      )
      .join("");
  }

  // Services Filter + Cards (each card links directly to its OWN dedicated page!)
  function renderServiceFilters() {
    const el = document.getElementById("serviceFilters");
    if (!el) return;
    el.innerHTML = data.serviceCategories
      .map(
        (c, i) => `
      <button class="filter-btn ${i === 0 ? "active" : ""}" data-filter="${c.id}" type="button">
        ${c.label}
      </button>`
      )
      .join("");

    el.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        el.querySelectorAll(".filter-btn").forEach((b) =>
          b.classList.remove("active")
        );
        btn.classList.add("active");
        renderServices(btn.dataset.filter);
      });
    });
  }

  function renderServices(filter = "all") {
    const el = document.getElementById("servicesGrid");
    if (!el) return;
    const list =
      filter === "all"
        ? data.services
        : data.services.filter((s) => s.category === filter);

    el.innerHTML = list
      .map(
        (s) => `
      <article class="service-card reveal visible">
        <a href="${s.pageUrl}" class="service-img-wrap" style="display:block;">
          <img src="${s.image}" alt="${s.title}" loading="lazy" />
          <span class="service-tag">${s.tag}</span>
          <span class="service-num">${s.num}</span>
        </a>
        <div class="service-content">
          <h3 class="service-title"><a href="${s.pageUrl}">${s.title}</a></h3>
          <p class="service-desc">${s.shortDesc}</p>
          <ul class="service-points">
            ${s.highlights
              .map((pt) => `<li>${ICONS.check}<span>${pt}</span></li>`)
              .join("")}
          </ul>
          <div class="service-footer">
            <a class="service-link-btn" href="${s.pageUrl}">
              <span>View Full Page</span>
              ${ICONS.arrowRight}
            </a>
            <button class="service-quote-mini" type="button" data-quote-service="${s.title}">
              Get Quote
            </button>
          </div>
        </div>
      </article>`
      )
      .join("");

    el.querySelectorAll("[data-quote-service]").forEach((btn) => {
      btn.addEventListener("click", () => openQuoteModal(btn.dataset.quoteService));
    });
  }

  // Dedicated Individual Service Page Renderer
  function renderServiceDetailPage() {
    const mount = document.getElementById("serviceDetailMount");
    if (!mount) return;
    const sid = mount.dataset.serviceId;
    const s = data.services.find((item) => item.id === sid);
    if (!s) return;

    const sidebarLinks = data.services
      .map(
        (item) => `
      <a href="${item.pageUrl}" class="sidebar-service-link ${item.id === s.id ? "active" : ""}">
        <span>${item.title}</span>
        <span>${item.num}</span>
      </a>`
      )
      .join("");

    const galleryHtml = (s.gallery || [s.image])
      .map((imgUrl) => `<img src="${imgUrl}" alt="${s.title} Real Photo" loading="lazy" />`)
      .join("");

    mount.innerHTML = `
      <section class="page-hero">
        <div class="container page-hero-grid">
          <div>
            <nav class="breadcrumbs" aria-label="Breadcrumb">
              <a href="index.html">Home</a>
              <span class="sep">/</span>
              <a href="services.html">Services</a>
              <span class="sep">/</span>
              <span class="current">${s.title}</span>
            </nav>
            <span class="eyebrow">${s.tag} Service • ${s.num}</span>
            <h1 class="page-hero-title">${s.title}</h1>
            <p class="page-hero-desc">${s.shortDesc}</p>
            <div style="display:flex; flex-wrap:wrap; gap:12px; margin-top:26px;">
              <button class="btn btn-gold" type="button" data-open-quote="${s.title}">
                Book Free Estimate ${ICONS.arrowRight}
              </button>
              <a class="btn btn-outline" href="tel:+91${data.brand.phones[0]}">
                ${ICONS.phone} Call ${data.brand.phones[0]}
              </a>
            </div>
          </div>
          <div class="page-hero-img">
            <img src="${s.image}" alt="${s.title}" />
          </div>
        </div>
      </section>

      <section class="section section-white">
        <div class="container detail-layout">
          <div>
            <div class="detail-main-img">
              <img src="${s.image}" alt="${s.title} real photograph" />
            </div>

            <div class="detail-block">
              <span class="eyebrow">Service Overview</span>
              <h2>Reliable ${s.title} in Pune &amp; Pan-India</h2>
              <p>${s.fullDesc}</p>
              <p>
                Every ${s.title.toLowerCase()} assignment is overseen by a dedicated Shreeji Prime Relocation coordinator from our Spine Road, Chikhali headquarters — ensuring punctuality, transparent documentation, and complete safety of your assets.
              </p>
            </div>

            <div class="detail-block">
              <span class="eyebrow">What's Included</span>
              <h2>Key Service Deliverables</h2>
              <div class="detail-feature-grid">
                ${s.checklist
                  .map(
                    (item) => `
                  <div class="detail-feature-card">
                    ${ICONS.check}
                    <span>${item}</span>
                  </div>`
                  )
                  .join("")}
              </div>
            </div>

            <div class="detail-block">
              <span class="eyebrow">Real Photographs</span>
              <h2>From Our Operations</h2>
              <div class="detail-gallery-pair">${galleryHtml}</div>
            </div>
          </div>

          <aside class="detail-sidebar">
            <div class="sidebar-card">
              <h3>All 6 Services</h3>
              <div class="sidebar-service-list">${sidebarLinks}</div>
            </div>

            <div class="sidebar-card sidebar-card-navy">
              <h3>Need a Quick Quote?</h3>
              <p style="font-size:0.9rem; color:rgba(226,232,240,0.86); line-height:1.6;">
                Speak directly with our Pune relocation desk for an instant estimate on <strong>${s.title}</strong>.
              </p>
              <div class="sidebar-phone-list">
                ${data.brand.phones
                  .map((p) => `<a href="tel:+91${p}">${ICONS.phone} +91 ${p}</a>`)
                  .join("")}
              </div>
              <button class="btn btn-gold" style="width:100%;" type="button" data-open-quote="${s.title}">
                Request Free Quote
              </button>
              <a
                class="btn btn-outline-light"
                style="width:100%; margin-top:10px;"
                href="https://wa.me/${data.brand.whatsappNumber}?text=Hello%20Shreeji%20Prime%20Relocation%2C%20I%20need%20a%20quote%20for%20${encodeURIComponent(s.title)}."
                target="_blank"
                rel="noopener"
              >
                WhatsApp Us
              </a>
            </div>
          </aside>
        </div>
      </section>
    `;
  }

  // Gallery
  function renderGallery(filter = "all") {
    const el = document.getElementById("galleryGrid");
    if (!el) return;
    const list =
      filter === "all"
        ? data.mediaGallery
        : data.mediaGallery.filter((m) => m.type === filter);

    el.innerHTML = list
      .map(
        (m) => `
      <div class="media-card ${m.featured && filter === "all" ? "media-featured" : ""}" data-media-id="${m.id}" role="button" tabindex="0" aria-label="View ${m.title}">
        <img src="${m.thumbnail}" alt="${m.title}" loading="lazy" />
        <span class="media-badge ${m.type === "video" ? "media-badge-video" : ""}">
          ${m.type === "video" ? ICONS.video + " Video • " + m.duration : ICONS.photo + " Photo"}
        </span>
        ${m.type === "video" ? `<div class="play-circle">${ICONS.play}</div>` : ""}
        <div class="media-overlay">
          <h4>${m.title}</h4>
          <p>${m.subtitle}</p>
        </div>
      </div>`
      )
      .join("");

    el.querySelectorAll("[data-media-id]").forEach((card) => {
      const trigger = () => openMediaModal(card.dataset.mediaId);
      card.addEventListener("click", trigger);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          trigger();
        }
      });
    });
  }

  function initGalleryFilters() {
    const el = document.getElementById("galleryFilters");
    if (!el) return;
    el.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        el.querySelectorAll(".filter-btn").forEach((b) =>
          b.classList.remove("active")
        );
        btn.classList.add("active");
        renderGallery(btn.dataset.mediaFilter);
      });
    });
  }

  // Process, Why Us, Testimonials, FAQs
  function renderProcess() {
    const el = document.getElementById("processGrid");
    if (!el) return;
    el.innerHTML = data.processSteps
      .map(
        (p) => `
      <div class="process-step reveal visible">
        <div class="process-num">${p.num}</div>
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
      </div>`
      )
      .join("");
  }

  function renderWhyPillars() {
    const el = document.getElementById("whyPillars");
    if (!el) return;
    el.innerHTML = data.whyPillars
      .map(
        (p) => `
      <div class="why-pillar">
        <div class="why-pillar-icon">${ICONS[p.icon] || ICONS.shield}</div>
        <h4>${p.title}</h4>
        <p>${p.desc}</p>
      </div>`
      )
      .join("");
  }

  function renderTestimonials() {
    const el = document.getElementById("testimonialsGrid");
    if (!el) return;
    el.innerHTML = data.testimonials
      .map(
        (t) => `
      <article class="testimonial-card reveal visible">
        <div class="quote-mark">&ldquo;</div>
        <div class="stars" aria-label="5 out of 5 stars">${ICONS.star.repeat(5)}</div>
        <p class="testimonial-text">${t.quote}</p>
        <div class="testimonial-author">
          <div class="author-avatar">${t.initials}</div>
          <div class="author-info">
            <strong>${t.name}</strong>
            <span>${t.role}</span>
          </div>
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
        <button class="faq-question" type="button" aria-expanded="${i === 0}">
          <span>${f.q}</span>
          <span class="faq-chevron">${ICONS.chevronDown}</span>
        </button>
        <div class="faq-answer" style="${i === 0 ? "max-height: 260px;" : ""}">
          <div class="faq-answer-inner">${f.a}</div>
        </div>
      </div>`
      )
      .join("");

    el.querySelectorAll(".faq-question").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".faq-item");
        const answer = item.querySelector(".faq-answer");
        const isOpen = item.classList.contains("open");
        el.querySelectorAll(".faq-item").forEach((other) => {
          other.classList.remove("open");
          other.querySelector(".faq-question").setAttribute("aria-expanded", "false");
          other.querySelector(".faq-answer").style.maxHeight = null;
        });
        if (!isOpen) {
          item.classList.add("open");
          btn.setAttribute("aria-expanded", "true");
          answer.style.maxHeight = answer.scrollHeight + "px";
        }
      });
    });
  }

  function populateServiceDropdowns() {
    document.querySelectorAll("[data-service-select]").forEach((select) => {
      const firstOption = select.options[0]
        ? select.options[0].outerHTML
        : '<option value="">Select Service</option>';
      select.innerHTML =
        firstOption +
        data.services
          .map((s) => `<option value="${s.title}">${s.title}</option>`)
          .join("");
    });
  }

  // Modals
  function openBackdrop(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeAllModals() {
    document.querySelectorAll(".modal-backdrop.open").forEach((m) =>
      m.classList.remove("open")
    );
    document.body.style.overflow = "";
  }

  function openQuoteModal(preselectService = "") {
    const select = document.getElementById("modalServiceSelect");
    if (select && preselectService) select.value = preselectService;
    openBackdrop("quoteModal");
  }

  function openMediaModal(mediaId) {
    const m = data.mediaGallery.find((item) => item.id === mediaId);
    if (!m) return;
    if (m.type === "video") {
      const container = document.getElementById("mediaModalContent");
      if (m.videoUrl) {
        container.innerHTML = `<video src="${m.videoUrl}" controls autoplay style="width:100%; display:block; background:#000;"></video>`;
      } else {
        container.innerHTML = `
          <div class="video-placeholder">
            <div class="video-placeholder-icon">${ICONS.play}</div>
            <span class="eyebrow eyebrow-light eyebrow-center">Video Showcase Ready</span>
            <h3 style="font-family:var(--font-display); font-size:1.85rem; margin-bottom:10px; color:#fff;">${m.title}</h3>
            <p style="max-width:480px; margin:0 auto 24px; color:rgba(226,232,240,0.86); font-size:0.95rem;">
              This dedicated video slot is ready for your own project reels, packing walkthroughs, or client testimonials — manage directly from your admin database in Phase 2.
            </p>
            <a class="btn btn-gold btn-sm" href="https://wa.me/${data.brand.whatsappNumber}" target="_blank" rel="noopener">Connect on WhatsApp</a>
          </div>`;
      }
      openBackdrop("mediaModal");
    } else {
      const lb = document.getElementById("lightboxContent");
      lb.innerHTML = `
        <img src="${m.thumbnail}" alt="${m.title}" />
        <div class="lightbox-caption">${m.title} — ${m.subtitle}</div>`;
      openBackdrop("lightboxModal");
    }
  }

  // Global delegated click handlers (works for dynamically injected buttons too!)
  document.addEventListener("click", (e) => {
    const quoteBtn = e.target.closest("[data-open-quote]");
    if (quoteBtn) {
      openQuoteModal(quoteBtn.dataset.openQuote || "");
      return;
    }
    if (e.target.closest("[data-close-modal]") || e.target.classList.contains("modal-backdrop")) {
      closeAllModals();
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeAllModals();
  });

  // Toast & Quote Forms
  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.innerHTML = `${ICONS.check}<span>${message}</span>`;
    toast.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toast.classList.remove("show"), 4200);
  }

  document.addEventListener("submit", (e) => {
    const form = e.target.closest(".js-quote-form");
    if (!form) return;
    e.preventDefault();
    const fd = new FormData(form);
    const name = (fd.get("name") || "").toString().trim();
    const phone = (fd.get("phone") || "").toString().trim();
    const service = (fd.get("service") || "General Relocation").toString().trim();
    const from = (fd.get("from") || "").toString().trim();
    const to = (fd.get("to") || "").toString().trim();

    if (!name || !phone) {
      showToast("Please enter your name and mobile number.");
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    const original = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.textContent = "Submitting Request…";

    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.innerHTML = original;
      form.reset();
      closeAllModals();
      showToast(`Thank you, ${name}! Our team will call ${phone} shortly.`);

      const waBtn = document.getElementById("dynamicWaNote");
      if (waBtn) {
        const msg = encodeURIComponent(
          `Hello Shreeji Prime Relocation,\nName: ${name}\nPhone: ${phone}\nService: ${service}\nFrom: ${from || "Pune"}\nTo: ${to || "Destination"}`
        );
        waBtn.href = `https://wa.me/${data.brand.whatsappNumber}?text=${msg}`;
      }
    }, 550);
  });

  // Sticky Header, Scroll Top & Mobile Menu
  function initChrome() {
    const header = document.getElementById("siteHeader");
    const topBtn = document.getElementById("scrollTopBtn");
    window.addEventListener("scroll", () => {
      const y = window.scrollY;
      header?.classList.toggle("scrolled", y > 24);
      topBtn?.classList.toggle("visible", y > 360);
    });
    topBtn?.addEventListener("click", () =>
      window.scrollTo({ top: 0, behavior: "smooth" })
    );

    const mobileToggle = document.getElementById("mobileToggle");
    const mobileDrawer = document.getElementById("mobileDrawer");
    mobileToggle?.addEventListener("click", () => {
      const isOpen = mobileDrawer.classList.toggle("open");
      mobileToggle.setAttribute("aria-expanded", String(isOpen));
    });
    mobileDrawer?.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        mobileDrawer.classList.remove("open");
        mobileToggle?.setAttribute("aria-expanded", "false");
      })
    );
  }

  // Reveal Observer & Counters
  function observeReveals() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
  }

  function initCounters() {
    const statsEl = document.getElementById("statsGrid");
    if (!statsEl) return;
    let ran = false;
    const obs = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting || ran) return;
        ran = true;
        statsEl.querySelectorAll(".stat-value").forEach((el) => {
          const target = parseFloat(el.dataset.target);
          const suffix = el.dataset.suffix || "";
          const isDecimal = !Number.isInteger(target);
          const start = performance.now();
          function step(now) {
            const p = Math.min((now - start) / 1100, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            const val = target * eased;
            const formatted = isDecimal
              ? val.toFixed(1)
              : Math.round(val).toLocaleString("en-IN");
            el.innerHTML = `${formatted}<span>${suffix}</span>`;
            if (p < 1) requestAnimationFrame(step);
          }
          requestAnimationFrame(step);
        });
      },
      { threshold: 0.3 }
    );
    obs.observe(statsEl);
  }

  // Hero Auto-Sliding Service Banner Slider (all 6 real service images!)
  function initHeroSlider() {
    const slider = document.getElementById("heroServiceSlider");
    const track = document.getElementById("heroSlidesTrack");
    const dotsWrap = document.getElementById("heroSliderDots");
    const progress = document.getElementById("heroProgressBar");
    const prevBtn = document.getElementById("heroPrevBtn");
    const nextBtn = document.getElementById("heroNextBtn");
    if (!slider || !track || !dotsWrap) return;

    const slides = data.services;
    const DURATION = 4200;
    let current = 0;
    let timer = null;
    let paused = false;

    const HERO_COPY = {
      "industrial-shifting": {
        headline: "Industrial <em>Shifting</em>",
        sub: "Safe engineering-grade dismantling, crane rigging, custom wooden crating & plant shifting across Pune MIDC and all of India.",
      },
      "packers-and-movers": {
        headline: "Packers &amp; <em>Movers</em>",
        sub: "Stress-free door-to-door home and office relocation with multi-layer protective packing, safe loading & timely unpacking.",
      },
      "car-carrier": {
        headline: "Car Carrier <em>Service</em>",
        sub: "Scratch-free enclosed hydraulic car carriers delivering your sedan, SUV, or two-wheeler safely across every Indian city.",
      },
      warehouse: {
        headline: "Warehouse &amp; <em>Storage</em>",
        sub: "Clean, pest-controlled, 24×7 CCTV-monitored warehousing in Chikhali, Pune for household goods, machinery & commercial stock.",
      },
      insurance: {
        headline: "Transit <em>Insurance</em>",
        sub: "Comprehensive all-risk cargo protection from pickup to delivery — giving you total financial peace of mind on every move.",
      },
      "lab-equipment-service": {
        headline: "Lab Equipment <em>Service</em>",
        sub: "Shock-proof, anti-static, vibration-controlled relocation for sensitive scientific, diagnostic, pharma & R&D instruments.",
      },
    };

    track.innerHTML = slides
      .map((s, i) => {
        const copy = HERO_COPY[s.id] || {
          headline: s.title,
          sub: s.shortDesc,
        };
        return `
      <div class="hero-full-slide" data-slide-idx="${i}">
        <img class="hero-full-slide-bg" src="${s.image}" alt="${s.title} - Shreeji Prime Relocation" />
        <div class="hero-full-scrim"></div>
        <div class="container hero-full-content-wrap">
          <div class="hero-full-text">
            <span class="hero-full-pill">${s.num} / 0${slides.length} &nbsp;•&nbsp; ${s.tag}</span>
            <h1 class="hero-full-title"><span class="hero-title-mask"><span>${copy.headline}</span></span></h1>
            <p class="hero-full-desc">${copy.sub}</p>
            <div class="hero-full-actions">
              <button class="btn btn-gold" type="button" data-open-quote="${s.title}">
                Get Free Quote ${ICONS.arrowRight}
              </button>
              <a href="${s.pageUrl}" class="btn btn-outline-light">
                Explore ${s.title}
              </a>
            </div>
            <div class="hero-full-phones">
              ${data.brand.phones
                .map((p) => `<a href="tel:+91${p}">${ICONS.phone} ${p}</a>`)
                .join("")}
            </div>
          </div>
        </div>
      </div>`;
      })
      .join("");

    dotsWrap.innerHTML = slides
      .map(
        (s, i) =>
          `<button class="hero-dot ${i === 0 ? "active" : ""}" type="button" data-go-slide="${i}" aria-label="Show ${s.title}"></button>`
      )
      .join("");

    function restartProgress() {
      if (!progress) return;
      progress.classList.remove("running");
      void progress.offsetWidth; // trigger reflow to restart smoothly
      progress.classList.add("running");
    }

    function goTo(index) {
      current = (index + slides.length) % slides.length;
      track.querySelectorAll(".hero-full-slide").forEach((el, i) => {
        if (i === current) {
          // Force clean bottom-to-top CSS keyframe replay on every slide change
          el.classList.remove("active");
          void el.offsetWidth;
          el.classList.add("active");
        } else {
          el.classList.remove("active");
        }
      });
      dotsWrap.querySelectorAll(".hero-dot").forEach((el, i) =>
        el.classList.toggle("active", i === current)
      );
      restartProgress();
    }

    function startAuto() {
      clearInterval(timer);
      timer = setInterval(() => {
        if (!paused) goTo(current + 1);
      }, DURATION);
      restartProgress();
    }

    prevBtn?.addEventListener("click", () => {
      goTo(current - 1);
      startAuto();
    });
    nextBtn?.addEventListener("click", () => {
      goTo(current + 1);
      startAuto();
    });
    dotsWrap.querySelectorAll(".hero-dot").forEach((dot) => {
      dot.addEventListener("click", () => {
        goTo(parseInt(dot.dataset.goSlide, 10));
        startAuto();
      });
    });

    // Pause cleanly on hover
    slider.addEventListener("mouseenter", () => {
      paused = true;
      slider.classList.add("paused");
    });
    slider.addEventListener("mouseleave", () => {
      paused = false;
      slider.classList.remove("paused");
    });

    // Touch swipe on mobile
    let touchStartX = 0;
    slider.addEventListener("touchstart", (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    slider.addEventListener("touchend", (e) => {
      const dx = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(dx) > 45) {
        goTo(dx < 0 ? current + 1 : current - 1);
        startAuto();
      }
    }, { passive: true });

    // Trigger Slide 1 immediately with bottom-to-top text entrance on load
    requestAnimationFrame(() => goTo(0));
    startAuto();
  }

  // Boot page modules conditionally
  initHeroSlider();
  renderStats();
  renderAboutHighlights();
  renderServiceFilters();
  renderServices("all");
  renderServiceDetailPage();
  renderGallery("all");
  initGalleryFilters();
  renderProcess();
  renderWhyPillars();
  renderTestimonials();
  renderFaqs();
  populateServiceDropdowns();
  initChrome();
  observeReveals();
  initCounters();
})();
