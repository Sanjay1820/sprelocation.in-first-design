/* Independent left/right entrance effects and accessible service navigation. */
(() => {
  "use strict";
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const elements = [...document.querySelectorAll("[data-enter]")];
  if (elements.length && "IntersectionObserver" in window && !reduced) {
    document.documentElement.classList.add("story-motion");
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("story-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -18px 0px" });
    elements.forEach(element => observer.observe(element));
  } else {
    elements.forEach(element => element.classList.add("story-visible"));
  }
  const navLinks = [...document.querySelectorAll("[data-story-nav]")];
  if (!navLinks.length) return;
  const rows = navLinks.map(link => document.getElementById(link.dataset.storyNav)).filter(Boolean);
  let activeId = "";
  function activate(id) {
    if (!id || activeId === id) return;
    activeId = id;
    for (const link of navLinks) {
      const active = link.dataset.storyNav === id;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
  }
  navLinks.forEach(link => link.addEventListener("click", () => activate(link.dataset.storyNav)));
  const hash = location.hash.slice(1);
  activate(rows.some(row => row.id === hash) ? hash : rows[0]?.id);
  let ticking = false;
  function update() {
    ticking = false;
    const target = Math.min(innerHeight * 0.38, 310);
    let current = rows[0];
    for (const row of rows) {
      if (row.getBoundingClientRect().top <= target) current = row;
      else break;
    }
    if (current) activate(current.id);
  }
  window.addEventListener("scroll", () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }, { passive: true });
  window.addEventListener("resize", update, { passive: true });
  update();
})();
