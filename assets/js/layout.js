/* ==========================================================================
   SHREEJI PRIME RELOCATION — SHARED MULTI-PAGE LAYOUT INJECTOR
   Injects consistent Top Bar, White Glass Header (with 6-Service Dropdown),
   Royal Navy Footer, Floating Actions, Quote Modal & Toast across all pages.
   ========================================================================== */

(function () {
  "use strict";

  const data = window.SITE_DATA;
  if (!data) return;

  const activePage = document.body.dataset.page || "home";
  const isServicePage = activePage.startsWith("service-") || activePage === "services";

  const serviceDropdownLinks = data.services
    .map(
      (s) =>
        `<a class="nav-dropdown-item ${activePage === s.id ? "active" : ""}" href="${s.pageUrl}">
          ${s.title} <span>${s.num}</span>
        </a>`
    )
    .join("");

  const mobileServiceLinks = data.services
    .map((s) => `<a href="${s.pageUrl}">${s.title}</a>`)
    .join("");

  // 1. TOP UTILITY BAR + STICKY HEADER
  const headerMount = document.getElementById("siteHeaderMount");
  if (headerMount) {
    headerMount.innerHTML = `
      <div class="topbar">
        <div class="container topbar-inner">
          <div class="topbar-left">
            <span class="topbar-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              ${data.brand.addressLine2}, ${data.brand.cityPin.split(",")[0]}
            </span>
            <span class="topbar-sep"></span>
            <span class="topbar-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              24×7 Safe Transit Support
            </span>
          </div>
          <div class="topbar-right">
            ${data.brand.phones
              .map(
                (p, i) => `
              ${i > 0 ? '<span class="topbar-sep"></span>' : ""}
              <a class="topbar-item" href="tel:+91${p}">
                ${i === 0 ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>' : ""}
                ${p}
              </a>`
              )
              .join("")}
          </div>
        </div>
      </div>

      <header class="site-header" id="siteHeader">
        <div class="container nav-inner">
          <a href="index.html" class="brand-link" aria-label="${data.brand.name} Home">
            <img src="${data.brand.logoMark}" alt="${data.brand.name} Emblem" class="brand-logo-mark" />
            <div class="brand-text">
              <span class="brand-name">SHREEJI <span>PRIME</span></span>
              <span class="brand-sub">${data.brand.subtitle}</span>
            </div>
          </a>

          <nav class="nav-menu" aria-label="Main Navigation">
            <a href="index.html" class="nav-link ${activePage === "home" ? "active" : ""}">Home</a>
            <a href="about.html" class="nav-link ${activePage === "about" ? "active" : ""}">About</a>
            <div class="nav-dropdown">
              <a href="services.html" class="nav-link nav-dropdown-trigger ${isServicePage ? "active" : ""}">
                Services
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
              </a>
              <div class="nav-dropdown-menu">
                ${serviceDropdownLinks}
              </div>
            </div>
            <a href="gallery.html" class="nav-link ${activePage === "gallery" ? "active" : ""}">Gallery</a>
            <a href="process.html" class="nav-link ${activePage === "process" ? "active" : ""}">Process</a>
            <a href="contact.html" class="nav-link ${activePage === "contact" ? "active" : ""}">Contact</a>
          </nav>

          <div class="nav-actions">
            <button class="btn btn-gold btn-sm" type="button" data-open-quote="">
              Get Free Quote
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </button>
          </div>

          <button class="mobile-toggle" id="mobileToggle" type="button" aria-label="Toggle Menu" aria-expanded="false">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" width="22" height="22">
              <line x1="3" y1="7" x2="21" y2="7" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="17" x2="21" y2="17" />
            </svg>
          </button>
        </div>

        <div class="mobile-drawer" id="mobileDrawer">
          <div class="mobile-nav-list">
            <a href="index.html">Home</a>
            <a href="about.html">About Us</a>
            <a href="services.html">All 6 Services</a>
            <div class="mobile-sub-links">${mobileServiceLinks}</div>
            <a href="gallery.html">Photos &amp; Videos</a>
            <a href="process.html">Process &amp; FAQ</a>
            <a href="contact.html">Contact &amp; Quote</a>
          </div>
          <button class="btn btn-gold" style="width:100%;" type="button" data-open-quote="">
            Request Free Estimate
          </button>
          <div class="mobile-phones">
            ${data.brand.phones.map((p) => `<a href="tel:+91${p}">📞 ${p}</a>`).join("")}
          </div>
        </div>
      </header>
    `;
  }

  // 2. FOOTER + FLOATING ACTIONS + GLOBAL QUOTE MODAL + TOAST
  const footerMount = document.getElementById("siteFooterMount");
  if (footerMount) {
    footerMount.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <div class="footer-logo-plate">
                <img src="${data.brand.logoFull}" alt="${data.brand.name}" />
              </div>
              <p class="footer-about">
                Professional industrial shifting, packers &amp; movers, car carrier, warehouse storage, transit insurance, and lab equipment relocation experts serving Pune &amp; all of India.
              </p>
            </div>

            <div class="footer-col">
              <h4>Quick Links</h4>
              <ul class="footer-links">
                <li><a href="index.html">Home</a></li>
                <li><a href="about.html">About Us</a></li>
                <li><a href="services.html">All Services</a></li>
                <li><a href="gallery.html">Photos &amp; Videos</a></li>
                <li><a href="process.html">Process &amp; FAQ</a></li>
                <li><a href="contact.html">Contact Us</a></li>
              </ul>
            </div>

            <div class="footer-col">
              <h4>Our Services</h4>
              <ul class="footer-links">
                ${data.services.map((s) => `<li><a href="${s.pageUrl}">${s.title}</a></li>`).join("")}
              </ul>
            </div>

            <div class="footer-col">
              <h4>Contact Pune Desk</h4>
              <p class="footer-contact-text">
                ${data.brand.addressLine1},<br />
                ${data.brand.addressLine2},<br />
                ${data.brand.cityPin}
              </p>
              <div class="footer-phone-list">
                ${data.brand.phones.map((p) => `<a href="tel:+91${p}">📞 +91 ${p}</a>`).join("")}
              </div>
            </div>
          </div>

          <div class="footer-bottom">
            <div>© 2026 <span>${data.brand.name}</span>. All Rights Reserved.</div>
            <div>${data.brand.tagline}</div>
          </div>
        </div>
      </footer>

      <div class="floating-actions">
        <button class="fab fab-top" id="scrollTopBtn" type="button" aria-label="Scroll to top">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" width="20" height="20"><polyline points="18 15 12 9 6 15"/></svg>
        </button>
        <a class="fab fab-call" href="tel:+91${data.brand.phones[0]}" aria-label="Call ${data.brand.name}" title="Call ${data.brand.phones[0]}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" width="22" height="22"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
        </a>
        <a class="fab fab-whatsapp" href="https://wa.me/${data.brand.whatsappNumber}?text=Hello%20Shreeji%20Prime%20Relocation%2C%20I%20would%20like%20a%20quote." target="_blank" rel="noopener" aria-label="WhatsApp Us" title="WhatsApp Us">
          <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12.002 2C6.486 2 2 6.486 2 12c0 1.854.504 3.59 1.383 5.08L2 22l5.06-1.326A9.946 9.946 0 0 0 12.002 22C17.515 22 22 17.514 22 12S17.515 2 12.002 2zm0 18.2c-1.56 0-3.025-.44-4.273-1.2l-.306-.187-3.003.787.802-2.928-.205-.318A8.165 8.165 0 0 1 3.802 12c0-4.521 3.679-8.2 8.2-8.2 4.52 0 8.198 3.679 8.198 8.2 0 4.521-3.678 8.2-8.198 8.2z"/></svg>
        </a>
      </div>

      <div class="modal-backdrop" id="quoteModal" role="dialog" aria-modal="true" aria-label="Request Free Quote">
        <div class="modal-dialog" style="max-width:600px;">
          <button class="modal-close" type="button" data-close-modal aria-label="Close">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" width="18" height="18"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
          <div class="modal-body">
            <span class="eyebrow">Fast Estimate</span>
            <h3>Request a Free Relocation Quote</h3>
            <p style="color:var(--text-muted); font-size:0.93rem; margin-bottom:22px;">
              Our Pune dispatch desk will call you right back with a clear quote.
            </p>
            <form class="js-quote-form">
              <div class="form-grid">
                <div class="form-group">
                  <label for="mName">Full Name *</label>
                  <input class="form-control" id="mName" name="name" type="text" placeholder="Your Name" required />
                </div>
                <div class="form-group">
                  <label for="mPhone">Phone Number *</label>
                  <input class="form-control" id="mPhone" name="phone" type="tel" placeholder="Mobile Number" required />
                </div>
                <div class="form-group full">
                  <label for="modalServiceSelect">Service Required *</label>
                  <select class="form-control" id="modalServiceSelect" name="service" data-service-select required>
                    <option value="">Choose a Service</option>
                  </select>
                </div>
                <div class="form-group">
                  <label for="mFrom">Moving From</label>
                  <input class="form-control" id="mFrom" name="from" type="text" placeholder="Pickup Location" />
                </div>
                <div class="form-group">
                  <label for="mTo">Moving To</label>
                  <input class="form-control" id="mTo" name="to" type="text" placeholder="Destination" />
                </div>
              </div>
              <div class="form-actions">
                <button class="btn btn-gold" style="width:100%;" type="submit">
                  Get My Free Estimate
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <div class="modal-backdrop" id="mediaModal" role="dialog" aria-modal="true" aria-label="Video Showcase">
        <div class="modal-dialog" style="max-width:740px; overflow:hidden;">
          <button class="modal-close" type="button" data-close-modal aria-label="Close">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" width="18" height="18"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
          <div id="mediaModalContent"></div>
        </div>
      </div>

      <div class="modal-backdrop" id="lightboxModal" role="dialog" aria-modal="true" aria-label="Photo Preview">
        <button class="modal-close" type="button" data-close-modal aria-label="Close" style="top:24px; right:24px;">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" width="18" height="18"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
        <div class="modal-dialog lightbox-dialog" id="lightboxContent"></div>
      </div>

      <div class="toast" id="toast" role="status" aria-live="polite"></div>
    `;
  }
})();
