/* ==========================================================================
   SHREEJI PRIME RELOCATION — INTERACTIVE INDIA ROUTE MAP
   Pure crisp SVG map projected directly from real India lat/lon coordinates.
   Highlights live animated golden routes from Pune (Chikhali HQ) to major
   Indian relocation destinations with distance, transit time & 1-click quote.
   ========================================================================== */

(function () {
  "use strict";

  const mount = document.getElementById("indiaRouteMapMount");
  if (!mount) return;

  // Accurate lat/lon -> SVG projection box (480 x 540)
  const LAT_MIN = 6.5;
  const LAT_MAX = 37.2;
  const LON_MIN = 67.2;
  const LON_MAX = 97.6;
  const SVG_W = 480;
  const SVG_H = 540;
  const PAD = 20;

  function project(lat, lon) {
    const x = PAD + ((lon - LON_MIN) / (LON_MAX - LON_MIN)) * (SVG_W - PAD * 2);
    const y = PAD + ((LAT_MAX - lat) / (LAT_MAX - LAT_MIN)) * (SVG_H - PAD * 2);
    return [Math.round(x * 10) / 10, Math.round(y * 10) / 10];
  }

  // Real simplified India mainland boundary (lat, lon) — clockwise from Gujarat coast
  const INDIA_COORDS = [
    [23.7, 68.2], [22.8, 69.0], [21.6, 69.6], [20.7, 70.9], [21.6, 72.1],
    [22.3, 72.6], [21.1, 72.7], [19.8, 72.6], [19.0, 72.8], [17.8, 73.0],
    [16.0, 73.4], [14.8, 74.1], [13.0, 74.8], [11.2, 75.8], [9.9, 76.2],
    [8.2, 77.2], [8.1, 77.6], [9.3, 79.3], [10.8, 79.9], [13.1, 80.3],
    [15.8, 80.9], [16.9, 82.3], [17.7, 83.3], [19.3, 85.0], [20.8, 86.9],
    [21.6, 87.8], [22.1, 89.0], [23.6, 88.8], [25.2, 88.1], [26.4, 89.8],
    [26.0, 90.8], [25.1, 92.2], [23.5, 92.3], [22.0, 92.9], [23.9, 93.4],
    [25.6, 94.7], [27.0, 95.6], [28.2, 97.3], [29.2, 96.1], [28.1, 94.2],
    [27.6, 92.0], [27.0, 89.8], [27.9, 88.6], [26.8, 87.6], [26.6, 85.0],
    [27.7, 83.2], [28.8, 80.3], [30.1, 79.2], [31.5, 78.6], [33.2, 79.0],
    [35.2, 78.0], [36.9, 74.7], [34.8, 73.8], [33.3, 74.1], [32.3, 74.9],
    [31.0, 74.5], [29.3, 73.1], [27.8, 70.6], [26.8, 69.5], [25.3, 70.6],
    [24.3, 69.2], [23.9, 68.5]
  ];

  const landPath =
    INDIA_COORDS.map((c, i) => {
      const [x, y] = project(c[0], c[1]);
      return `${i === 0 ? "M" : "L"}${x},${y}`;
    }).join(" ") + " Z";

  // Pune Headquarters (Chikhali, Spine Road)
  const HQ = {
    name: "Pune (HQ)",
    sub: "Chikhali, Spine Road",
    lat: 18.63,
    lon: 73.82,
  };
  const [hx, hy] = project(HQ.lat, HQ.lon);

  // Major Indian Destinations served from Pune HQ
  const CITIES = [
    {
      id: "mumbai",
      name: "Mumbai",
      lat: 19.08, lon: 72.88,
      dx: -54, dy: -6,
      distance: "155 km",
      time: "Same Day",
      fleet: "Closed Truck / Car Carrier",
      desc: "Express daily relocation corridor for residential moves, corporate offices, and luxury cars across Mumbai & Navi Mumbai.",
    },
    {
      id: "ahmedabad",
      name: "Ahmedabad",
      lat: 23.02, lon: 72.57,
      dx: -68, dy: 4,
      distance: "660 km",
      time: "2 Days",
      fleet: "Container + Air-Ride",
      desc: "High-frequency Gujarat route ideal for household shifting, pharma lab equipment, and GIDC industrial machinery.",
    },
    {
      id: "surat",
      name: "Surat",
      lat: 21.17, lon: 72.83,
      dx: -44, dy: 4,
      distance: "415 km",
      time: "1 – 2 Days",
      fleet: "Closed Container",
      desc: "Direct overnight transport connecting Pune & Chikhali MIDC with Surat's textile, diamond, and industrial hubs.",
    },
    {
      id: "delhi",
      name: "Delhi NCR",
      lat: 28.61, lon: 77.21,
      dx: 10, dy: -8,
      distance: "1,430 km",
      time: "3 – 4 Days",
      fleet: "GPS Heavy Fleet",
      desc: "Long-haul insured relocation to Delhi, Gurgaon & Noida with live tracking for homes, cars, and corporate assets.",
    },
    {
      id: "jaipur",
      name: "Jaipur",
      lat: 26.91, lon: 75.79,
      dx: -50, dy: -6,
      distance: "1,190 km",
      time: "3 Days",
      fleet: "Enclosed Carrier",
      desc: "Safe door-to-door moving service linking Maharashtra with Rajasthan for households, vehicles, and commercial stock.",
    },
    {
      id: "indore",
      name: "Indore",
      lat: 22.72, lon: 75.86,
      dx: 10, dy: -4,
      distance: "590 km",
      time: "2 Days",
      fleet: "Closed Truck",
      desc: "Smooth NH-52 corridor serving MP industrial plants, diagnostic labs, and family relocations seamlessly.",
    },
    {
      id: "nagpur",
      name: "Nagpur",
      lat: 21.15, lon: 79.09,
      dx: 10, dy: 4,
      distance: "720 km",
      time: "2 Days",
      fleet: "Container + Flatbed",
      desc: "Direct Maharashtra Samruddhi corridor for rapid industrial cargo, warehousing transfers, and car transport.",
    },
    {
      id: "kolkata",
      name: "Kolkata",
      lat: 22.57, lon: 88.36,
      dx: -58, dy: -10,
      distance: "1,860 km",
      time: "4 – 5 Days",
      fleet: "All-India Container",
      desc: "Fully insured east-bound shifting with waterproof multi-layer packing and dedicated transit coordination.",
    },
    {
      id: "hyderabad",
      name: "Hyderabad",
      lat: 17.39, lon: 78.49,
      dx: 10, dy: 4,
      distance: "560 km",
      time: "1 – 2 Days",
      fleet: "Air-Ride / Enclosed",
      desc: "Popular IT & pharma corridor for precision lab equipment, household moves, and scratch-free car carriers.",
    },
    {
      id: "bengaluru",
      name: "Bengaluru",
      lat: 12.97, lon: 77.59,
      dx: -68, dy: 14,
      distance: "840 km",
      time: "2 – 3 Days",
      fleet: "GPS Enclosed Carrier",
      desc: "Our busiest South India lane serving IT families, R&D lab instruments, and enclosed luxury SUV transport.",
    },
    {
      id: "chennai",
      name: "Chennai",
      lat: 13.08, lon: 80.27,
      dx: 10, dy: 5,
      distance: "1,180 km",
      time: "3 – 4 Days",
      fleet: "Heavy & Enclosed Fleet",
      desc: "Reliable automotive, industrial CNC, and household shifting between Pune's auto belt and Chennai MIDC.",
    },
    {
      id: "goa",
      name: "Goa",
      lat: 15.49, lon: 73.83,
      dx: -36, dy: 10,
      distance: "450 km",
      time: "1 – 2 Days",
      fleet: "Closed Truck / SUV",
      desc: "Fast coastal route for holiday homes, villa furnishings, bikes, and car carrier transport to North & South Goa.",
    },
  ];

  // Build quadratic curved path from Pune HQ to target city
  function buildArc(cx, cy) {
    const mx = (hx + cx) / 2;
    const my = (hy + cy) / 2;
    const dist = Math.hypot(cx - hx, cy - hy);
    const bend = Math.min(46, dist * 0.22);
    // Curve gently upward/outward for visual elegance
    const nx = -(cy - hy) / (dist || 1);
    const ny = (cx - hx) / (dist || 1);
    const qx = Math.round((mx + nx * bend * 0.55) * 10) / 10;
    const qy = Math.round((my - Math.abs(ny) * bend * 0.35 - 12) * 10) / 10;
    return `M${hx},${hy} Q${qx},${qy} ${cx},${cy}`;
  }

  // Render Shell
  const arcsSvg = CITIES.map((c) => {
    const [cx, cy] = project(c.lat, c.lon);
    c._xy = [cx, cy];
    c._path = buildArc(cx, cy);
    return `<path class="route-arc" id="arc-${c.id}" d="${c._path}" />`;
  }).join("");

  const pinsSvg = CITIES.map((c) => {
    const [cx, cy] = c._xy;
    return `
      <g class="map-city-group" data-city-id="${c.id}" role="button" tabindex="0" aria-label="Select route to ${c.name}">
        <circle cx="${cx}" cy="${cy}" r="11" fill="transparent" />
        <circle class="map-city-dot" cx="${cx}" cy="${cy}" r="4.8" />
        <text class="map-city-label" x="${cx + c.dx}" y="${cy + c.dy}">${c.name}</text>
      </g>`;
  }).join("");

  const chipsHtml = CITIES.map(
    (c) => `
    <button class="city-chip" type="button" data-city-chip="${c.id}">
      <span>${c.name}</span>
      <span class="chip-km">${c.distance.split(" ")[0]}</span>
    </button>`
  ).join("");

  mount.innerHTML = `
    <div class="route-map-shell">
      <div class="route-map-canvas">
        <div class="route-map-legend">
          <span><i class="legend-dot legend-hq"></i>Pune HQ</span>
          <span><i class="legend-dot legend-city"></i>Active Routes</span>
        </div>

        <svg class="india-map-svg" viewBox="0 0 ${SVG_W} ${SVG_H}" aria-label="Interactive India Relocation Route Map from Pune">
          <defs>
            <linearGradient id="goldRouteGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#0d2b52" />
              <stop offset="50%" stop-color="#c99732" />
              <stop offset="100%" stop-color="#e2b955" />
            </linearGradient>
          </defs>

          <!-- Real Projected India Outline -->
          <path class="india-land" d="${landPath}" />

          <!-- Animated Route Arcs -->
          <g id="routeArcsLayer">${arcsSvg}</g>

          <!-- Active Moving Marker along Selected Arc -->
          <circle id="routeTruckPulse" r="6" fill="#0d2b52" stroke="#f3ce73" stroke-width="2.5" opacity="0">
            <animateMotion id="routeMotionAnim" dur="2.1s" repeatCount="indefinite" path="${CITIES[0]._path}" />
          </circle>

          <!-- Destination City Pins -->
          <g id="cityPinsLayer">${pinsSvg}</g>

          <!-- Pune HQ Glowing Hub -->
          <g>
            <circle class="hq-pulse-ring" cx="${hx}" cy="${hy}" r="11" />
            <circle class="hq-core-dot" cx="${hx}" cy="${hy}" r="7.5" />
            <text class="hq-badge-label" x="${hx + 12}" y="${hy + 4}">PUNE (HQ)</text>
          </g>
        </svg>
      </div>

      <div class="route-info-panel">
        <div class="route-active-card" id="routeActiveCard">
          <span class="route-corridor-tag">● Live Relocation Corridor</span>
          <div class="route-active-title">
            <span>Pune</span>
            <span class="arrow">→</span>
            <span id="routeCityName">Mumbai</span>
          </div>
          <p class="route-active-desc" id="routeCityDesc"></p>

          <div class="route-metrics">
            <div class="route-metric-box">
              <label>Distance</label>
              <strong id="routeDist">155 km</strong>
            </div>
            <div class="route-metric-box">
              <label>Est. Transit</label>
              <strong id="routeTime">Same Day</strong>
            </div>
            <div class="route-metric-box">
              <label>Fleet Option</label>
              <strong id="routeFleet">Closed Truck</strong>
            </div>
          </div>

          <button class="btn btn-gold" type="button" id="routeQuoteBtn" style="width:100%;">
            Get Quote: Pune → Mumbai
          </button>
        </div>

        <div class="route-city-chips-wrap">
          <h4>Select Your Destination City</h4>
          <div class="route-city-chips" id="routeCityChips">${chipsHtml}</div>
        </div>
      </div>
    </div>
  `;

  let activeIdx = 0;
  let userPaused = false;
  let timerId = null;

  function selectCity(cityId, fromUser = false) {
    const idx = CITIES.findIndex((c) => c.id === cityId);
    if (idx === -1) return;
    activeIdx = idx;
    const city = CITIES[idx];

    // Toggle active states
    mount.querySelectorAll(".route-arc").forEach((el) =>
      el.classList.toggle("active", el.id === `arc-${city.id}`)
    );
    mount.querySelectorAll(".map-city-group").forEach((el) =>
      el.classList.toggle("active", el.dataset.cityId === city.id)
    );
    mount.querySelectorAll(".city-chip").forEach((el) =>
      el.classList.toggle("active", el.dataset.cityChip === city.id)
    );

    // Update travelling beacon along active Bezier path
    const motion = document.getElementById("routeMotionAnim");
    const pulse = document.getElementById("routeTruckPulse");
    if (motion && pulse) {
      motion.setAttribute("path", city._path);
      pulse.setAttribute("opacity", "1");
      if (typeof motion.beginElement === "function") {
        try { motion.beginElement(); } catch (_) {}
      }
    }

    // Update details card with smooth bottom-to-top text rise
    const cityNameEl = document.getElementById("routeCityName");
    const cityDescEl = document.getElementById("routeCityDesc");
    cityNameEl.textContent = city.name;
    cityDescEl.textContent = city.desc;
    document.getElementById("routeDist").textContent = city.distance;
    document.getElementById("routeTime").textContent = city.time;
    document.getElementById("routeFleet").textContent = city.fleet;
    [cityNameEl, cityDescEl].forEach((el) => {
      el.classList.remove("route-text-rise");
      void el.offsetWidth;
      el.classList.add("route-text-rise");
    });
    const qBtn = document.getElementById("routeQuoteBtn");
    qBtn.textContent = `Get Quote: Pune → ${city.name}`;
    qBtn.onclick = () => {
      const mFrom = document.getElementById("mFrom");
      const mTo = document.getElementById("mTo");
      if (mFrom) mFrom.value = "Chikhali, Pune";
      if (mTo) mTo.value = city.name;
      // Trigger shared quote modal
      const dummy = document.createElement("button");
      dummy.dataset.openQuote = "Packers and Movers";
      dummy.style.display = "none";
      document.body.appendChild(dummy);
      dummy.click();
      dummy.remove();
    };

    if (fromUser) {
      userPaused = true;
      clearInterval(timerId);
    }
  }

  // Bind hover + click on map pins & city chips
  mount.querySelectorAll(".map-city-group").forEach((pin) => {
    pin.addEventListener("mouseenter", () => selectCity(pin.dataset.cityId, true));
    pin.addEventListener("click", () => selectCity(pin.dataset.cityId, true));
    pin.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        selectCity(pin.dataset.cityId, true);
      }
    });
  });

  mount.querySelectorAll(".city-chip").forEach((chip) => {
    chip.addEventListener("mouseenter", () => selectCity(chip.dataset.cityChip, true));
    chip.addEventListener("click", () => selectCity(chip.dataset.cityChip, true));
  });

  // Boot with Bengaluru highlighted first (super visually dramatic diagonal arc!)
  selectCity("bengaluru", false);

  // Subtle auto-showcase rotation every 4s until user hovers/clicks a city
  timerId = setInterval(() => {
    if (userPaused) return;
    activeIdx = (activeIdx + 1) % CITIES.length;
    selectCity(CITIES[activeIdx].id, false);
  }, 4000);
})();
