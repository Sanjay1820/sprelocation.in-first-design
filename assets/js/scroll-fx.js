/* ==========================================================================
   SHREEJI PRIME RELOCATION — SCROLL-DRIVEN CHOREOGRAPHY ENGINE
   Smooth 60fps requestAnimationFrame scroll effects:
   1. Live top scroll progress bar (Teal -> Cyan -> Burnt Amber)
   2. Kinetic opposing typography rows tied directly to window.scrollY
   3. Parallax depth on hero imagery & media panels
   4. Staggered bottom-to-top card reveals as you scroll
   5. Floating live scroll % indicator
   ========================================================================== */

(function () {
  "use strict";

  // 1. Inject thin top progress bar & scroll % pill automatically across all pages
  const bar = document.createElement("div");
  bar.className = "scroll-progress-bar";
  document.body.appendChild(bar);

  const pctPill = document.createElement("div");
  pctPill.className = "scroll-pct-pill";
  pctPill.innerHTML = 'SCROLL <span id="scrollPctNum">0%</span>';
  document.body.appendChild(pctPill);
  const pctNum = document.getElementById("scrollPctNum");

  // 2. Collect kinetic scroll rows & parallax elements
  const kineticRows = document.querySelectorAll(".kinetic-row");
  const parallaxEls = document.querySelectorAll("[data-parallax]");

  let ticking = false;
  function onScrollFrame() {
    ticking = false;
    const y = window.scrollY;
    const docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.min(100, Math.max(0, (y / docH) * 100));

    bar.style.width = pct.toFixed(2) + "%";
    if (pctNum) pctNum.textContent = Math.round(pct) + "%";
    pctPill.classList.toggle("visible", y > 180);

    // Kinetic opposing horizontal text rows driven directly by scroll position!
    kineticRows.forEach((row) => {
      const dir = parseFloat(row.dataset.dir || "1");
      const speed = parseFloat(row.dataset.speed || "0.22");
      const offset = ((y * speed) % 520) * dir;
      row.style.transform = `translate3d(${offset - (dir > 0 ? 240 : 60)}px, 0, 0)`;
    });

    // Subtle parallax depth on banner/images
    parallaxEls.forEach((el) => {
      const factor = parseFloat(el.dataset.parallax || "0.14");
      const rect = el.getBoundingClientRect();
      if (rect.bottom > -120 && rect.top < window.innerHeight + 120) {
        const shift = (rect.top - window.innerHeight * 0.5) * factor;
        el.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0) scale(1.06)`;
      }
    });
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(onScrollFrame);
      }
    },
    { passive: true }
  );
  onScrollFrame();

  // 3. Staggered Scroll-Triggered Card Reveals (works even on dynamically rendered cards!)
  function observeCards() {
    const cards = document.querySelectorAll(
      ".services-grid .svc-card, .testimonials-grid .testimonial-card, .process-grid .process-step"
    );
    if (!cards.length) return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const idx = Array.from(el.parentElement.children).indexOf(el);
            el.style.transitionDelay = `${(idx % 4) * 90}ms`;
            el.classList.add("in-view");
            obs.unobserve(el);
          }
        });
      },
      { threshold: 0.1 }
    );

    cards.forEach((c) => obs.observe(c));
  }

  // Run after main.js populates grids, and also observe filter updates
  requestAnimationFrame(() => setTimeout(observeCards, 60));
  document.addEventListener("click", (e) => {
    if (e.target.closest(".filter-btn")) {
      setTimeout(observeCards, 40);
    }
  });
})();
