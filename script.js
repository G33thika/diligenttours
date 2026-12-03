/* ============================================================
   Diligent Tours Sri Lanka — interactions
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  /* ---------- Sticky navbar ---------- */
  const navbar = document.getElementById("navbar");
  const backToTop = document.getElementById("backToTop");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  const onScroll = () => {
    const y = window.scrollY;
    navbar.classList.toggle("scrolled", y > 40);
    backToTop.classList.toggle("visible", y > 500);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  const closeMenu = () => {
    navLinks.classList.remove("open");
    navbar.classList.remove("menu-open");
    menuToggle.setAttribute("aria-expanded", "false");
  };
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navbar.classList.toggle("menu-open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
  navLinks.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
  window.addEventListener("resize", () => { if (window.innerWidth > 992) closeMenu(); });

  /* ---------- Active nav link ---------- */
  const navAnchors = [...navLinks.querySelectorAll("a")];
  const sections = navAnchors
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);
  if ("IntersectionObserver" in window) {
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navAnchors.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${entry.target.id}`));
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach((s) => navObserver.observe(s));
  }

  /* ---------- Reveal on scroll ---------- */
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12 });
    revealItems.forEach((el) => revealObserver.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("show"));
  }

  /* ---------- Counters ---------- */
  const counters = document.querySelectorAll(".counter");
  const runCounter = (el) => {
    const target = Number(el.dataset.target || 0);
    const duration = 1600;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      el.textContent = Math.floor(progress * target).toLocaleString();
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if ("IntersectionObserver" in window) {
    const counterObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        runCounter(entry.target);
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.6 });
    counters.forEach((el) => counterObserver.observe(el));
  } else {
    counters.forEach((el) => { el.textContent = Number(el.dataset.target || 0).toLocaleString(); });
  }

  /* ---------- Destination filters ---------- */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const destCards = document.querySelectorAll(".dest-card");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.dataset.filter;
      destCards.forEach((card) => {
        card.classList.toggle("hidden", filter !== "all" && card.dataset.category !== filter);
      });
    });
  });

  /* ---------- Testimonial slider ---------- */
  const slides = [...document.querySelectorAll("#slides .slide")];
  const dotsWrap = document.getElementById("dots");
  let current = 0;
  let sliderTimer;

  slides.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "dot";
    dot.setAttribute("aria-label", `Show review ${i + 1}`);
    dot.addEventListener("click", () => showSlide(i));
    dotsWrap.appendChild(dot);
  });

  function showSlide(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.classList.toggle("active", i === current));
    [...dotsWrap.children].forEach((dot, i) => dot.classList.toggle("active", i === current));
  }
  function nextSlide() { showSlide(current + 1); }
  function startSlider() { sliderTimer = setInterval(nextSlide, 6500); }
  function stopSlider() { clearInterval(sliderTimer); }

  document.getElementById("nextBtn").addEventListener("click", () => { stopSlider(); nextSlide(); startSlider(); });
  document.getElementById("prevBtn").addEventListener("click", () => { stopSlider(); showSlide(current - 1); startSlider(); });
  showSlide(0);
  startSlider();
  document.querySelector(".slider")?.addEventListener("mouseenter", stopSlider);
  document.querySelector(".slider")?.addEventListener("mouseleave", startSlider);

  /* ---------- Itinerary modal ---------- */
  const itineraryData = {
    3: {
      title: "3 Days — Colombo & Sigiriya Escape",
      route: "Colombo → Sigiriya → Colombo",
      days: [
        "Day 1: Airport pickup, Colombo city tour and overnight stay.",
        "Day 2: Drive to Sigiriya, climb Lion Rock and visit the village.",
        "Day 3: Dambulla cave temple en route, return to Colombo for departure."
      ]
    },
    5: {
      title: "5 Days — Cultural Triangle",
      route: "Sigiriya → Dambulla → Kandy → Colombo",
      days: [
        "Day 1: Arrival and transfer to Sigiriya.",
        "Day 2: Sigiriya Rock Fortress and ancient villages.",
        "Day 3: Dambulla cave temples, then onward to Kandy.",
        "Day 4: Temple of the Tooth, Kandy lake and a cultural show.",
        "Day 5: Departure transfer to the airport."
      ]
    },
    7: {
      title: "7 Days — Hills & Shores",
      route: "Kandy → Nuwara Eliya → Ella → Mirissa → Galle",
      days: [
        "Day 1: Arrival and journey to Kandy.",
        "Day 2: Kandy sights, then into the hill country.",
        "Day 3: Nuwara Eliya tea plantations and waterfalls.",
        "Day 4: Scenic train to Ella and Nine Arch Bridge.",
        "Day 5: Down to Mirissa for beach time.",
        "Day 6: Whale watching and Galle Fort sunset.",
        "Day 7: Return to Colombo for departure."
      ]
    },
    10: {
      title: "10 Days — Wildlife & Wonders",
      route: "Sigiriya → Kandy → Yala → Ella → Colombo",
      days: [
        "Day 1: Arrival and transfer to Sigiriya.",
        "Day 2: Sigiriya and Dambulla.",
        "Day 3: Travel to Kandy via the ancient capitals.",
        "Day 4: Kandy and Peradeniya Gardens.",
        "Day 5: Train journey into Nuwara Eliya.",
        "Day 6: Tea country and waterfalls.",
        "Day 7: Ella and the Nine Arch Bridge.",
        "Day 8: Yala National Park safari.",
        "Day 9: Return toward Colombo with coastal stops.",
        "Day 10: Departure."
      ]
    },
    14: {
      title: "14 Days — Grand Sri Lanka",
      route: "Colombo → Sigiriya → Kandy → Ella → Yala → Mirissa → Galle",
      days: [
        "Days 1-2: Arrival and Colombo orientation.",
        "Days 3-4: Sigiriya, Dambulla and village life.",
        "Days 5-6: Kandy and the Temple of the Tooth.",
        "Days 7-8: Nuwara Eliya tea hills and the scenic train.",
        "Days 9-10: Ella, waterfalls and Nine Arch Bridge.",
        "Day 11: Yala wildlife safari.",
        "Days 12-13: Mirissa beach and Galle Fort.",
        "Day 14: Final transfer to the airport."
      ]
    }
  };

  const modal = document.getElementById("itineraryModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalRoute = document.getElementById("modalRoute");
  const modalDays = document.getElementById("modalDays");

  const openModal = (key) => {
    const data = itineraryData[key];
    if (!data) return;
    modalTitle.textContent = data.title;
    modalRoute.textContent = data.route;
    modalDays.replaceChildren(...data.days.map((d) => {
      const li = document.createElement("li");
      li.textContent = d;
      return li;
    }));
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  };
  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = "";
  };

  document.querySelectorAll(".itinerary-card").forEach((card) => {
    card.querySelector("button")?.addEventListener("click", () => openModal(card.dataset.itinerary));
  });
  modal.querySelectorAll("[data-close-modal]").forEach((el) => el.addEventListener("click", closeModal));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !modal.hidden) closeModal(); });

  /* ---------- Toast + inquiry form ---------- */
  const toast = document.getElementById("toast");
  let toastTimer;
  const showToast = (message) => {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 4000);
  };

  const inquiryForm = document.getElementById("inquiryForm");
  const whatsappNumber = "94702526278";
  const openWhatsApp = (message) => {
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    const opened = window.open(url, "_blank", "noopener,noreferrer");
    if (!opened) window.location.href = url;
  };
  inquiryForm?.addEventListener("submit", (e) => {
    e.preventDefault();

    const data = new FormData(inquiryForm);
    const value = (key) => String(data.get(key) || "").trim();
    const message = [
      "Ayubowan! New Tour Enquiry ✈️",
      "",
      `Name: ${value("name")}`,
      `Email: ${value("email")}`,
      `WhatsApp / Phone: ${value("phone") || "-"}`,
      `Preferred Travel Month: ${value("month") || "-"}`,
      `Travellers: ${value("travellers") || "-"}`,
      `Places you'd like to visit: ${value("places") || "-"}`,
      "",
      "Message:",
      value("message")
    ].join("\n");

    showToast("Opening WhatsApp with your enquiry...");
    openWhatsApp(message);
    inquiryForm.reset();
  });

  /* ---------- Itinerary planner ---------- */
  const plannerForm = document.getElementById("plannerForm");
  const planStopsEl = document.getElementById("planStops");
  const planSummaryEl = document.getElementById("planSummary");
  const plannerNote = document.getElementById("plannerNote");
  const planFrom = document.getElementById("planFrom");
  const planTo = document.getElementById("planTo");
  const planStart = document.getElementById("planStart");

  const AIRPORT = { name: "Bandaranaike International Airport (CMB)", lat: 7.1808, lng: 79.8841 };

  const destinations = {
    colombo:    { name: "Colombo", lat: 6.9271, lng: 79.8612, blurb: "City sights and easy connections.", activities: ["Colombo city tour", "Galle Face sunset", "Street food walk"] },
    negombo:    { name: "Negombo", lat: 7.2083, lng: 79.8358, blurb: "Beach town close to the airport.", activities: ["Lagoon boat ride", "Fish market visit", "Beach relax"] },
    sigiriya:   { name: "Sigiriya", lat: 7.9570, lng: 80.7603, blurb: "Lion Rock and ancient villages.", activities: ["Sigiriya Rock climb", "Village tour", "Pidurangala sunrise"] },
    dambulla:   { name: "Dambulla", lat: 7.8742, lng: 80.6511, blurb: "Cave temples and central location.", activities: ["Cave temple visit", "Local market walk", "Safari day trip"] },
    polonnaruwa:{ name: "Polonnaruwa", lat: 7.9403, lng: 81.0188, blurb: "Ancient kingdom ruins and cycling.", activities: ["Ancient city cycling", "Gal Vihara visit", "Parakrama Samudra"] },
    kandy:      { name: "Kandy", lat: 7.2906, lng: 80.6337, blurb: "Temple of the Tooth and cultural heartland.", activities: ["Temple of the Tooth", "Cultural dance show", "Kandy lake walk"] },
    nuwara:     { name: "Nuwara Eliya", lat: 6.9497, lng: 80.7891, blurb: "Tea country, cool air and waterfalls.", activities: ["Tea factory visit", "Gregory Lake", "Waterfall tour"] },
    ella:       { name: "Ella", lat: 6.8667, lng: 81.0466, blurb: "Nine Arch Bridge and scenic hill views.", activities: ["Nine Arch Bridge", "Little Adam's Peak", "Ella train ride"] },
    yala:       { name: "Yala", lat: 6.3725, lng: 81.5185, blurb: "Wildlife safari and nature.", activities: ["Leopard safari", "Bird watching", "Beach walk"] },
    mirissa:    { name: "Mirissa", lat: 5.9483, lng: 80.4716, blurb: "Beach time, whales and sunsets.", activities: ["Whale watching", "Coconut Tree Hill swing", "Secret beach visit"] },
    galle:      { name: "Galle", lat: 6.0535, lng: 80.2210, blurb: "Historic fort and southern coast charm.", activities: ["Galle Fort walk", "Lighthouse sunset", "Boutique shopping"] },
    bentota:    { name: "Bentota", lat: 6.4210, lng: 79.9958, blurb: "Relaxed beaches and river activities.", activities: ["River safari", "Water sports", "Beach relax"] },
    trinco:     { name: "Trincomalee", lat: 8.5874, lng: 81.2152, blurb: "East coast beaches and temples.", activities: ["Pigeon Island snorkel", "Koneswaram Temple", "Nilaveli beach"] },
    jaffna:     { name: "Jaffna", lat: 9.6615, lng: 80.0255, blurb: "Northern culture, food and history.", activities: ["Nallur Kovil", "Jaffna Fort", "Local food tour"] },
    arugam:     { name: "Arugam Bay", lat: 6.8404, lng: 81.8368, blurb: "Surf, lagoons and laid-back east coast.", activities: ["Surfing", "Lagoon safari", "Elephant Rock"] },
    anuradhapura:{ name: "Anuradhapura", lat: 8.3114, lng: 80.4037, blurb: "Sacred ancient city.", activities: ["Sacred city tour", "Cycling ruins", "Mihintale sunset"] }
  };

  const pickupActivities = {
    colombo: ["Colombo city tour", "Negombo Lagoon", "Local lunch stop"],
    negombo: ["Negombo Lagoon boat ride", "Fish market visit", "Beach relax"],
    kandy: ["Pinnawala Elephant Orphanage", "Spice garden visit", "Mawanella herbal garden"],
    sigiriya: ["Pinnawala Elephant Orphanage", "Dambulla Cave Temple", "Village lunch"],
    galle: ["Madu River safari", "Turtle hatchery", "Bentota beach stop"],
    trinco: ["Dambulla Cave Temple", "Habarana village lunch", "Minneriya viewpoint"],
    jaffna: ["Anuradhapura sacred city stop", "Elephant Pass viewpoint", "Local lunch stop"],
    arugam: ["Pinnawala Elephant Orphanage", "Ella viewpoint stop", "Ravana Falls"],
    nuwara: ["Ramboda Falls", "Tea factory visit", "Spice garden visit"],
    ella: ["Ravana Falls", "Ella train viewpoint", "Tea factory visit"],
    mirissa: ["Madu River safari", "Turtle hatchery", "Galle Fort stop"],
    yala: ["Rawana Falls stop", "Ella viewpoint", "Local lunch stop"],
    bentota: ["Madu River safari", "Turtle hatchery", "Bentota water sports"],
    dambulla: ["Pinnawala Elephant Orphanage", "Spice garden visit", "Village lunch"],
    polonnaruwa: ["Dambulla Cave Temple", "Habarana village lunch", "Minneriya viewpoint"],
    anuradhapura: ["Wilpattu viewpoint stop", "Local lunch stop", "Village visit"]
  };
  const pickupActsFor = (key) => pickupActivities[key] || ["Scenic stop", "Local lunch stop", "Photo stop"];

  // Templates are "next destinations after first night" (day 2 onward)
  const routeTemplates = {
    colombo: { 3:["sigiriya","colombo"], 5:["sigiriya","kandy","bentota","colombo"], 7:["sigiriya","kandy","nuwara","ella","mirissa","galle"] },
    negombo: { 3:["sigiriya","negombo"], 5:["sigiriya","kandy","galle","negombo"], 7:["sigiriya","kandy","nuwara","ella","mirissa","galle"] },
    kandy:   { 3:["nuwara","kandy"], 5:["nuwara","ella","yala","galle"], 7:["sigiriya","polonnaruwa","nuwara","ella","yala","galle"] },
    sigiriya:{ 3:["polonnaruwa","colombo"], 5:["polonnaruwa","kandy","dambulla","colombo"], 7:["polonnaruwa","anuradhapura","kandy","nuwara","ella","kandy"] },
    galle:   { 3:["mirissa","galle"], 5:["mirissa","yala","ella","colombo"], 7:["mirissa","yala","ella","nuwara","kandy","colombo"] },
    trinco:  { 3:["sigiriya","colombo"], 5:["sigiriya","polonnaruwa","kandy","colombo"], 7:["anuradhapura","sigiriya","polonnaruwa","kandy","dambulla","colombo"] },
    jaffna:  { 3:["anuradhapura","colombo"], 5:["anuradhapura","sigiriya","dambulla","colombo"], 7:["anuradhapura","trinco","sigiriya","polonnaruwa","kandy","colombo"] },
    arugam:  { 3:["yala","galle"], 5:["yala","ella","nuwara","kandy"], 7:["yala","ella","nuwara","kandy","sigiriya","colombo"] }
  };

  const buildTemplate = (days, startKey) => {
    if (days <= 1) return [startKey];
    const startRoutes = routeTemplates[startKey] || routeTemplates.colombo;
    const sizes = Object.keys(startRoutes).map(Number).sort((a, b) => a - b);
    let base = startRoutes[days] || startRoutes[sizes.find(s => s >= days)] || startRoutes[sizes[sizes.length - 1]] || ["kandy","colombo"];
    base = base.slice(0, Math.max(0, days - 1));
    const pool = ["dambulla", "polonnaruwa", "anuradhapura", "kandy", "nuwara", "ella", "yala", "mirissa", "galle", "bentota", "colombo"];
    let i = 0;
    while (base.length < days - 1) { const p = pool[i % pool.length]; if (p !== startKey) base.push(p); i++; }
    return [startKey, ...base].slice(0, days);
  };

  let plannerMap, plannerLine, plannerMarkers = [], currentPlan = null;

  const dayCount = (from, to) => Math.round((new Date(to + "T00:00:00") - new Date(from + "T00:00:00")) / 86400000) + 1;
  const fmtDate = (iso) => { if (!iso) return "-"; return new Date(iso + "T00:00:00").toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }); };

  const ensurePlannerMap = () => {
    if (plannerMap || !document.getElementById("plannerMap") || typeof L === "undefined") return;
    plannerMap = L.map("plannerMap", { scrollWheelZoom: false }).setView([7.7, 80.7], 7);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 18, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' }).addTo(plannerMap);
  };

  const destByName = (name) => Object.values(destinations).find((d) => d.name === name) || destinations.colombo;
  const destByKey = (key) => destinations[key] || destinations.colombo;
  const allLocationOptions = (selected) => Object.values(destinations).map((d) => `<option value="${d.name}" ${d.name === selected ? "selected" : ""}>${d.name}</option>`).join("");
  const actOptionsFor = (stop) => (stop.type === "pickup" ? pickupActsFor(stop.key) : (destByName(stop.name).activities || ["Sightseeing"]));

  const renderPlanner = () => {
    if (!currentPlan) return;
    const { stops, nights } = currentPlan;
    planSummaryEl.innerHTML = [
      `${currentPlan.days} Days / ${nights} Nights`, `${currentPlan.adults} Adults, ${currentPlan.kids} Kids`,
      currentPlan.vehicle, currentPlan.hotel, currentPlan.meal, `First night: ${destByKey(currentPlan.start).name}`,
      `${fmtDate(currentPlan.from)} - ${fmtDate(currentPlan.to)}`
    ].map((t) => `<span class="summary-chip">${t}</span>`).join("");

    planStopsEl.innerHTML = stops.map((stop, i) => {
      const nightLabel = i === 0 ? "Airport pickup & travel to first night" : (i < nights ? `Night ${i + 1} stay` : "Departure / final day");
      const acts = stop.activities || [];
      const opts = actOptionsFor(stop);
      return `
        <article class="plan-stop${stop.type === "pickup" ? " is-pickup" : ""}">
          <div class="stop-badge">${i + 1}</div>
          <div class="stop-main">
            <h5>Day ${i + 1}: ${stop.type === "pickup" ? `Airport Pickup → ${stop.name}` : stop.name}</h5>
            <p>${nightLabel} — ${stop.blurb}</p>
            ${stop.type !== "pickup" ? `<select class="stop-select" data-stop-index="${i}" aria-label="Change location for day ${i + 1}">${allLocationOptions(stop.name)}</select>` : `<p class="pickup-note">Route shown from Bandaranaike International Airport (CMB).</p>`}
            <div class="stop-activities">
              <div class="activities-head"><span>${stop.type === "pickup" ? "En-route Activities" : "Activities"}</span><button type="button" class="add-activity" data-act-index="${i}">+ Add activity</button></div>
              <div class="activities-list">
                ${acts.map((a, ai) => `
                  <div class="activity-row">
                    <select class="activity-select" data-stop="${i}" data-act="${ai}">${opts.map(opt => `<option value="${opt}" ${opt===a?"selected":""}>${opt}</option>`).join("")}</select>
                    <button type="button" class="remove-activity" data-stop="${i}" data-act="${ai}" aria-label="Remove activity">×</button>
                  </div>`).join("")}
              </div>
            </div>
          </div>
        </article>`;
    }).join("");

    planStopsEl.querySelectorAll(".stop-select").forEach((sel) => {
      sel.addEventListener("change", (e) => {
        const idx = Number(e.target.dataset.stopIndex);
        const d = destByName(e.target.value);
        const key = Object.keys(destinations).find(k => destinations[k].name === d.name) || "colombo";
        currentPlan.stops[idx] = { ...d, key, activities: [] };
        renderPlanner();
      });
    });
    planStopsEl.querySelectorAll(".add-activity").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.actIndex);
        const stop = currentPlan.stops[idx];
        const opts = actOptionsFor(stop);
        if (!stop.activities) stop.activities = [];
        stop.activities.push(opts[0] || "Sightseeing");
        renderPlanner();
      });
    });
    planStopsEl.querySelectorAll(".remove-activity").forEach((btn) => {
      btn.addEventListener("click", () => {
        const s = Number(btn.dataset.stop), a = Number(btn.dataset.act);
        currentPlan.stops[s].activities.splice(a, 1);
        renderPlanner();
      });
    });
    planStopsEl.querySelectorAll(".activity-select").forEach((sel) => {
      sel.addEventListener("change", (e) => {
        currentPlan.stops[Number(e.target.dataset.stop)].activities[Number(e.target.dataset.act)] = e.target.value;
      });
    });

    ensurePlannerMap();
    if (!plannerMap) return;
    plannerMarkers.forEach((m) => m.remove());
    const airportMarker = L.marker([AIRPORT.lat, AIRPORT.lng]).addTo(plannerMap).bindPopup(`<strong>Airport Pickup</strong><br>${AIRPORT.name}`);
    plannerMarkers = [airportMarker, ...stops.map((stop, i) => L.marker([stop.lat, stop.lng]).addTo(plannerMap).bindPopup(`<strong>Day ${i + 1}</strong><br>${stop.name}${stop.activities?.length ? "<br>• " + stop.activities.join("<br>• ") : ""}`))];
    const latlngs = [[AIRPORT.lat, AIRPORT.lng], ...stops.map((s) => [s.lat, s.lng])];
    if (plannerLine) plannerLine.remove();
    plannerLine = L.polyline(latlngs, { color: "#0b6e8f", weight: 4, opacity: 0.85 }).addTo(plannerMap);
    plannerMap.fitBounds(plannerLine.getBounds(), { padding: [28, 28] });
  };

  const generatePlan = () => {
    const from = planFrom.value, to = planTo.value;
    if (!from || !to) return;
    const days = dayCount(from, to);
    if (days < 1) { showToast("Please choose a valid date range."); return; }
    if (days > 14) showToast("For more than 14 days, please contact us for a custom plan.");

    const startKey = planStart.value || "colombo";
    const template = buildTemplate(Math.min(days, 14), startKey);
    const stops = template.map((k, i) => {
      const d = destByKey(k);
      return { ...d, key: k, type: i === 0 ? "pickup" : "stay", activities: [] };
    });
    while (stops.length < days) {
      const prev = stops[Math.max(0, stops.length - 2)];
      stops.splice(stops.length - 1, 0, { ...prev, type: "stay", activities: [] });
    }

    currentPlan = {
      from, to, days, nights: Math.max(days - 1, 0), start: startKey,
      adults: Number(document.getElementById("planAdults").value || 2),
      kids: Number(document.getElementById("planKids").value || 0),
      vehicle: document.getElementById("planVehicle").value,
      hotel: document.getElementById("planHotel").value,
      meal: document.getElementById("planMeal").value,
      preferredHotels: document.getElementById("planPreferredHotels").value.trim(),
      name: document.getElementById("planName").value.trim(),
      phone: document.getElementById("planPhone").value.trim(),
      notes: document.getElementById("planNotes").value.trim(),
      stops
    };
    plannerNote.textContent = `Suggested route: Airport pickup → ${destByKey(startKey).name} (first night), then ${days - 1} more day(s). Change stops or add activities below.`;
    renderPlanner();
  };

  const todayIso = new Date().toISOString().slice(0, 10);
  if (planFrom) {
    planFrom.min = todayIso; planTo.min = todayIso; planFrom.value = todayIso;
    const plus4 = new Date(); plus4.setDate(plus4.getDate() + 4); planTo.value = plus4.toISOString().slice(0, 10);
    planFrom.addEventListener("change", () => { planTo.min = planFrom.value; if (planTo.value < planFrom.value) planTo.value = planFrom.value; });
  }

  plannerForm?.addEventListener("submit", (e) => { e.preventDefault(); generatePlan(); });
  document.getElementById("getQuoteBtn")?.addEventListener("click", () => {
    if (!currentPlan) { showToast("Please generate a route first."); return; }
    currentPlan.adults = Number(document.getElementById("planAdults").value || 2);
    currentPlan.kids = Number(document.getElementById("planKids").value || 0);
    currentPlan.vehicle = document.getElementById("planVehicle").value;
    currentPlan.hotel = document.getElementById("planHotel").value;
    currentPlan.meal = document.getElementById("planMeal").value;
    currentPlan.preferredHotels = document.getElementById("planPreferredHotels").value.trim();
    currentPlan.name = document.getElementById("planName").value.trim();
    currentPlan.phone = document.getElementById("planPhone").value.trim();
    currentPlan.notes = document.getElementById("planNotes").value.trim();
    currentPlan.from = planFrom.value; currentPlan.to = planTo.value;
    currentPlan.days = dayCount(currentPlan.from, currentPlan.to);
    currentPlan.nights = Math.max(currentPlan.days - 1, 0);

    const route = [`Airport (CMB)`, ...currentPlan.stops.map((s) => s.name)].join(" → ");
    const stayLines = currentPlan.stops.map((s, i) => {
      const stay = i < currentPlan.nights ? `Night ${i + 1}` : `Day ${i + 1}`;
      const acts = s.activities?.length ? ` | Activities: ${s.activities.join(", ")}` : "";
      const prefix = i === 0 ? `Airport Pickup → ${s.name}` : s.name;
      return `  ${stay}: ${prefix}${acts}`;
    }).join("\n");
    const msg = [
      "Ayubowan! I would like a quote for this custom itinerary ✈️", "",
      `Name: ${currentPlan.name || "-"}`, `WhatsApp / Phone: ${currentPlan.phone || "-"}`,
      `Travel dates: ${fmtDate(currentPlan.from)} to ${fmtDate(currentPlan.to)}`,
      `Duration: ${currentPlan.days} days / ${currentPlan.nights} nights`,
      `Travellers: ${currentPlan.adults} adults, ${currentPlan.kids} kids`,
      `Vehicle: ${currentPlan.vehicle}`, `Hotel: ${currentPlan.hotel}`, `Meal plan: ${currentPlan.meal}`,
      `Preferred hotels: ${currentPlan.preferredHotels || "-"}`,
      `First night location: ${destByKey(currentPlan.start).name}`,
      "", "Suggested route:", route, "", "Day plan / Night stays:", stayLines || "  -",
      "", `Special requests: ${currentPlan.notes || "-"}`, "",
      "Please send me a quote for this selected itinerary."
    ].join("\n");
    showToast("Opening WhatsApp with your itinerary quote...");
    openWhatsApp(msg);
  });

  if (plannerForm) generatePlan();

  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  /* ---------- Footer year ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();
});
