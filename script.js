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
  const planPickup = document.getElementById("planPickup");
  const planDropoff = document.getElementById("planDropoff");

  const AIRPORT = { key: "airport", name: "Bandaranaike International Airport (CMB)", lat: 7.1808, lng: 79.8841, blurb: "International airport pickup / drop-off point." };

  const destinations = {
    colombo:     { name: "Colombo", lat: 6.9271, lng: 79.8612, blurb: "City sights and easy connections.", airportHrs: 1 },
    negombo:     { name: "Negombo", lat: 7.2083, lng: 79.8358, blurb: "Beach town close to the airport.", airportHrs: 0.5 },
    sigiriya:    { name: "Sigiriya", lat: 7.9570, lng: 80.7603, blurb: "Lion Rock and ancient villages.", airportHrs: 4 },
    dambulla:    { name: "Dambulla", lat: 7.8742, lng: 80.6511, blurb: "Cave temples and central location.", airportHrs: 4 },
    polonnaruwa: { name: "Polonnaruwa", lat: 7.9403, lng: 81.0188, blurb: "Ancient kingdom ruins and cycling.", airportHrs: 5.5 },
    anuradhapura:{ name: "Anuradhapura", lat: 8.3114, lng: 80.4037, blurb: "Sacred ancient city.", airportHrs: 4.5 },
    kandy:       { name: "Kandy", lat: 7.2906, lng: 80.6337, blurb: "Temple of the Tooth and cultural heartland.", airportHrs: 3.5 },
    nuwara:      { name: "Nuwara Eliya", lat: 6.9497, lng: 80.7891, blurb: "Tea country, cool air and waterfalls.", airportHrs: 5.5 },
    ella:        { name: "Ella", lat: 6.8667, lng: 81.0466, blurb: "Nine Arch Bridge and scenic hill views.", airportHrs: 6.5 },
    yala:        { name: "Yala", lat: 6.3725, lng: 81.5185, blurb: "Wildlife safari and nature.", airportHrs: 6.5 },
    mirissa:     { name: "Mirissa", lat: 5.9483, lng: 80.4716, blurb: "Beach time, whales and sunsets.", airportHrs: 3 },
    galle:       { name: "Galle", lat: 6.0535, lng: 80.2210, blurb: "Historic fort and southern coast charm.", airportHrs: 2.5 },
    bentota:     { name: "Bentota", lat: 6.4210, lng: 79.9958, blurb: "Relaxed beaches and river activities.", airportHrs: 2 },
    trinco:      { name: "Trincomalee", lat: 8.5874, lng: 81.2152, blurb: "East coast beaches and temples.", airportHrs: 6.5 },
    jaffna:      { name: "Jaffna", lat: 9.6615, lng: 80.0255, blurb: "Northern culture, food and history.", airportHrs: 8 },
    arugam:      { name: "Arugam Bay", lat: 6.8404, lng: 81.8368, blurb: "Surf, lagoons and laid-back east coast.", airportHrs: 7.5 }
  };
  const activitiesByKey = {
    colombo: ["Colombo city tour", "Galle Face sunset", "Street food walk"],
    negombo: ["Lagoon boat ride", "Fish market visit", "Beach relax"],
    sigiriya: ["Sigiriya Rock climb", "Village tour", "Pidurangala sunrise"],
    dambulla: ["Cave temple visit", "Local market walk", "Safari day trip"],
    polonnaruwa: ["Ancient city cycling", "Gal Vihara visit", "Parakrama Samudra"],
    anuradhapura: ["Sacred city tour", "Cycling ruins", "Mihintale sunset"],
    kandy: ["Temple of the Tooth", "Cultural dance show", "Kandy lake walk"],
    nuwara: ["Tea factory visit", "Gregory Lake", "Waterfall tour"],
    ella: ["Nine Arch Bridge", "Little Adam's Peak", "Ella train ride"],
    yala: ["Leopard safari", "Bird watching", "Beach walk"],
    mirissa: ["Whale watching", "Coconut Tree Hill swing", "Secret beach visit"],
    galle: ["Galle Fort walk", "Lighthouse sunset", "Boutique shopping"],
    bentota: ["River safari", "Water sports", "Beach relax"],
    trinco: ["Pigeon Island snorkel", "Koneswaram Temple", "Nilaveli beach"],
    jaffna: ["Nallur Kovil", "Jaffna Fort", "Local food tour"],
    arugam: ["Surfing", "Lagoon safari", "Elephant Rock"]
  };
  const pickupActivities = {
    colombo: ["Colombo city tour", "Negombo Lagoon", "Local lunch stop"],
    negombo: ["Negombo Lagoon boat ride", "Fish market visit", "Beach relax"],
    kandy: ["Pinnawala Elephant Orphanage", "Spice garden visit", "Mawanella herbal garden"],
    sigiriya: ["Pinnawala Elephant Orphanage", "Dambulla Cave Temple", "Village lunch"],
    galle: ["Madu River safari", "Turtle hatchery", "Bentota beach stop"],
    trinco: ["Dambulla Cave Temple", "Habarana village lunch", "Minneriya viewpoint"],
    jaffna: ["Anuradhapura sacred city stop", "Elephant Pass viewpoint", "Local lunch stop"],
    arugam: ["Ravana Falls", "Ella viewpoint stop", "Local lunch stop"],
    nuwara: ["Ramboda Falls", "Tea factory visit", "Spice garden visit"],
    ella: ["Ravana Falls", "Tea factory visit", "Ella viewpoint"],
    mirissa: ["Madu River safari", "Turtle hatchery", "Galle Fort stop"],
    yala: ["Ella viewpoint", "Ravana Falls stop", "Local lunch stop"],
    bentota: ["Madu River safari", "Turtle hatchery", "Water sports"],
    dambulla: ["Pinnawala Elephant Orphanage", "Spice garden visit", "Village lunch"],
    polonnaruwa: ["Dambulla Cave Temple", "Habarana village lunch", "Minneriya viewpoint"],
    anuradhapura: ["Wilpattu viewpoint stop", "Local lunch stop", "Village visit"]
  };

  const routeTemplates = {
    colombo: ["sigiriya","kandy","nuwara","ella","yala","mirissa","galle","bentota","colombo"],
    negombo: ["sigiriya","kandy","nuwara","ella","yala","mirissa","galle","negombo"],
    kandy:   ["sigiriya","polonnaruwa","nuwara","ella","yala","mirissa","galle","kandy"],
    sigiriya:["polonnaruwa","anuradhapura","dambulla","kandy","nuwara","ella","kandy","colombo"],
    galle:   ["mirissa","yala","ella","nuwara","kandy","sigiriya","bentota","galle"],
    trinco:  ["anuradhapura","sigiriya","polonnaruwa","kandy","nuwara","ella","colombo","trinco"],
    jaffna:  ["anuradhapura","trinco","sigiriya","polonnaruwa","kandy","dambulla","colombo","jaffna"],
    arugam:  ["yala","ella","nuwara","kandy","sigiriya","dambulla","colombo","galle"]
  };

  const buildTemplate = (days, startKey, endKey) => {
    if (days <= 1) return [startKey];
    const base = (routeTemplates[startKey] || routeTemplates.colombo).filter(k => k !== startKey);
    const middle = [];
    const wantEnd = !!endKey;
    const midCount = Math.max(0, days - (wantEnd ? 2 : 1));
    for (const k of base) {
      if (middle.length >= midCount) break;
      if (k !== endKey && !middle.includes(k)) middle.push(k);
    }
    const pool = ["dambulla","polonnaruwa","anuradhapura","kandy","nuwara","ella","yala","mirissa","galle","bentota","colombo","trinco","sigiriya"];
    let i = 0;
    while (middle.length < midCount) { const p = pool[i++ % pool.length]; if (p !== startKey && p !== endKey && !middle.includes(p)) middle.push(p); }
    return [startKey, ...middle, ...(wantEnd ? [endKey] : [])].slice(0, days);
  };

  let plannerMap, plannerLine, plannerMarkers = [], currentPlan = null;
  const dayCount = (from, to) => Math.round((new Date(to + "T00:00:00") - new Date(from + "T00:00:00")) / 86400000) + 1;
  const fmtDate = (iso) => { if (!iso) return "-"; return new Date(iso + "T00:00:00").toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }); };
  const ensurePlannerMap = () => {
    if (plannerMap || !document.getElementById("plannerMap") || typeof L === "undefined") return;
    plannerMap = L.map("plannerMap", { scrollWheelZoom: false }).setView([7.7, 80.7], 7);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 18, attribution: '&copy; OpenStreetMap' }).addTo(plannerMap);
  };
  const destByKey = (key) => destinations[key] || destinations.colombo;
  const keyByName = (name) => Object.keys(destinations).find(k => destinations[k].name === name) || "colombo";
  const allLocationOptions = (selected) => Object.values(destinations).map(d => `<option value="${d.name}" ${d.name===selected?"selected":""}>${d.name}</option>`).join("");
  const actOptionsFor = (stop) => stop.type === "pickup" ? (pickupActivities[stop.key] || ["Scenic stop","Local lunch stop"]) : (activitiesByKey[stop.key] || ["Sightseeing"]);

  const transferWarning = (key, kind, enabled) => {
    if (!enabled) return "";
    const hrs = destByKey(key).airportHrs || 0;
    if (hrs >= 5) return `<div class="transfer-warning">⚠️ ${destByKey(key).name} is about ${hrs}+ hours from the airport. ${kind === "dropoff" ? "Last-night drop-off" : "Pickup"} may be tiring — consider Negombo/Colombo for easier airport transfer.</div>`;
    if (hrs >= 3.5) return `<div class="transfer-note">ℹ️ ${destByKey(key).name} is around ${hrs} hours from the airport. Plan ${kind} timing accordingly.</div>`;
    return "";
  };

  const syncPlanMeta = () => {
    if (!currentPlan) return;
    currentPlan.adults = Number(document.getElementById("planAdults").value || 2);
    currentPlan.kids = Number(document.getElementById("planKids").value || 0);
    currentPlan.vehicle = document.getElementById("planVehicle").value;
    currentPlan.hotel = document.getElementById("planHotel").value;
    currentPlan.meal = document.getElementById("planMeal").value;
    currentPlan.pickup = !!planPickup?.checked;
    currentPlan.dropoff = !!planDropoff?.checked;
    currentPlan.preferredHotels = document.getElementById("planPreferredHotels").value.trim();
    currentPlan.name = document.getElementById("planName").value.trim();
    currentPlan.phone = document.getElementById("planPhone").value.trim();
    currentPlan.notes = document.getElementById("planNotes").value.trim();
    currentPlan.from = planFrom.value; currentPlan.to = planTo.value;
    currentPlan.days = dayCount(currentPlan.from, currentPlan.to);
    currentPlan.nights = Math.max(currentPlan.days - 1, 0);
    currentPlan.start = currentPlan.stops?.[0]?.key || currentPlan.start || "colombo";
    currentPlan.end = currentPlan.stops?.[currentPlan.stops.length - 1]?.key || currentPlan.end || "negombo";
  };

  const renderPlanner = () => {
    if (!currentPlan) return;
    syncPlanMeta();
    const { stops, nights } = currentPlan;
    const lastKey = stops[stops.length - 1]?.key;
    planSummaryEl.innerHTML = [
      `${currentPlan.days} Days / ${nights} Nights`, `${currentPlan.adults} Adults, ${currentPlan.kids} Kids`,
      currentPlan.vehicle, currentPlan.hotel, currentPlan.meal,
      ...(nights ? [`Suggested first night: ${destByKey(currentPlan.start).name}`, `Suggested last night: ${destByKey(lastKey).name}`] : ["Day trip — no overnight stay"]),
      currentPlan.pickup ? "Pickup ✓" : "No pickup", currentPlan.dropoff ? "Drop-off ✓" : "No drop-off",
      `${fmtDate(currentPlan.from)} - ${fmtDate(currentPlan.to)}`
    ].map(t => `<span class="summary-chip">${t}</span>`).join("");

    const finalOpts = activitiesByKey[lastKey] || ["Sightseeing"];
    const finalActs = currentPlan.finalActivities || [];
    const stopCards = nights === 0 ? "" : stops.map((stop, i) => {
      const acts = stop.activities || [];
      const opts = actOptionsFor(stop);
      const isLast = i === stops.length - 1;
      const warnings = (i === 0 ? transferWarning(stop.key, "pickup", currentPlan.pickup) : "") + (isLast ? transferWarning(stop.key, "dropoff", currentPlan.dropoff) : "");
      const title = i === 0 && currentPlan.pickup ? `Airport Pickup → ${stop.name}` : stop.name;
      const sub = i === 0 && currentPlan.pickup ? `Airport pickup & travel to first night — ${stop.blurb}` : `Night ${i + 1} stay — ${stop.blurb}`;
      return `
        <article class="plan-stop${i===0 && currentPlan.pickup ? " is-pickup" : ""}${isLast && currentPlan.dropoff ? " is-dropoff" : ""}">
          <div class="stop-badge">${i + 1}</div>
          <div class="stop-main">
            <h5>Day ${i + 1}: ${title}</h5>
            <p>${sub}</p>
            ${warnings}
            <select class="stop-select" data-stop-index="${i}" aria-label="Change location for night ${i + 1}">${allLocationOptions(stop.name)}</select>
            <div class="stop-activities">
              <div class="activities-head"><span>${i===0 && currentPlan.pickup ? "En-route / Day Activities" : "Activities"}</span><button type="button" class="add-activity" data-act-index="${i}">+ Add activity</button></div>
              <div class="activities-list">${acts.map((a, ai) => `
                <div class="activity-row">
                  <select class="activity-select" data-stop="${i}" data-act="${ai}">${opts.map(o=>`<option value="${o}" ${o===a?"selected":""}>${o}</option>`).join("")}</select>
                  <button type="button" class="remove-activity" data-stop="${i}" data-act="${ai}" aria-label="Remove activity">×</button>
                </div>`).join("")}</div>
            </div>
          </div>
        </article>`;
    }).join("");

    const finalCard = currentPlan.days > nights ? `
      <article class="plan-stop plan-final-day">
        <div class="stop-badge">${currentPlan.days}</div>
        <div class="stop-main">
          <h5>Day ${currentPlan.days}: ${currentPlan.dropoff ? "Airport Drop-off" : "Departure"}</h5>
          <div class="stop-activities">
            <div class="activities-head"><span>Activities</span><button type="button" class="add-activity" data-final-activity="1">+ Add activity</button></div>
            <div class="activities-list">${finalActs.map((a, ai) => `
              <div class="activity-row">
                <select class="activity-select" data-final-act="${ai}">${finalOpts.map(o=>`<option value="${o}" ${o===a?"selected":""}>${o}</option>`).join("")}</select>
                <button type="button" class="remove-activity" data-final-remove="${ai}" aria-label="Remove activity">×</button>
              </div>`).join("")}</div>
          </div>
        </div>
      </article>` : "";

    planStopsEl.innerHTML = stopCards + finalCard;

    planStopsEl.querySelectorAll(".stop-select").forEach(sel => sel.addEventListener("change", e => {
      const idx = Number(e.target.dataset.stopIndex);
      const key = keyByName(e.target.value);
      currentPlan.stops[idx] = { ...destByKey(key), key, activities: [] };
      selectedHotels = [];
      if (idx === 0) currentPlan.start = key;
      if (idx === currentPlan.stops.length - 1) currentPlan.end = key;
      renderPlanner();
    }));
    planStopsEl.querySelectorAll(".add-activity").forEach(btn => btn.addEventListener("click", () => {
      if (btn.dataset.finalActivity) {
        currentPlan.finalActivities.push(finalOpts[0] || "Sightseeing");
      } else {
        const idx = Number(btn.dataset.actIndex); const stop = currentPlan.stops[idx];
        const opts = actOptionsFor(stop); stop.activities = stop.activities || []; stop.activities.push(opts[0] || "Sightseeing");
      }
      renderPlanner();
    }));
    planStopsEl.querySelectorAll(".remove-activity").forEach(btn => btn.addEventListener("click", () => {
      if (btn.dataset.finalRemove !== undefined) currentPlan.finalActivities.splice(Number(btn.dataset.finalRemove), 1);
      else currentPlan.stops[Number(btn.dataset.stop)].activities.splice(Number(btn.dataset.act), 1);
      renderPlanner();
    }));
    planStopsEl.querySelectorAll(".activity-select").forEach(sel => sel.addEventListener("change", e => {
      if (e.target.dataset.finalAct !== undefined) currentPlan.finalActivities[Number(e.target.dataset.finalAct)] = e.target.value;
      else currentPlan.stops[Number(e.target.dataset.stop)].activities[Number(e.target.dataset.act)] = e.target.value;
    }));

    renderPricing();

    ensurePlannerMap();
    if (!plannerMap) return;
    plannerMarkers.forEach(m => m.remove()); plannerMarkers = [];
    const latlngs = [];
    if (currentPlan.pickup) { latlngs.push([AIRPORT.lat, AIRPORT.lng]); plannerMarkers.push(L.marker([AIRPORT.lat, AIRPORT.lng]).addTo(plannerMap).bindPopup(`<strong>Airport Pickup</strong><br>${AIRPORT.name}`)); }
    stops.forEach((s, i) => { latlngs.push([s.lat, s.lng]); plannerMarkers.push(L.marker([s.lat, s.lng]).addTo(plannerMap).bindPopup(`<strong>Day ${i+1}</strong><br>${s.name}${s.activities?.length ? "<br>• "+s.activities.join("<br>• ") : ""}`)); });
    if (currentPlan.dropoff) { latlngs.push([AIRPORT.lat, AIRPORT.lng]); plannerMarkers.push(L.marker([AIRPORT.lat, AIRPORT.lng]).addTo(plannerMap).bindPopup(`<strong>Airport Drop-off</strong><br>${AIRPORT.name}`)); }
    if (plannerLine) plannerLine.remove();
    plannerLine = L.polyline(latlngs, { color: "#0b6e8f", weight: 4, opacity: 0.85 }).addTo(plannerMap);
    plannerMap.fitBounds(plannerLine.getBounds(), { padding: [28, 28] });
  };

  /* ---------- Rough package price estimate ---------- */
  const priceEstimateEl = document.getElementById("priceEstimate");
  const priceTotalEl = document.getElementById("priceTotal");
  const hotelChoicesEl = document.getElementById("hotelChoices");
  const priceNoteEl = document.getElementById("priceNote");
  let selectedHotels = [];
  let estimateData = { total: null, chosen: [] };

  const addDaysIso = (iso, n) => {
    const d = new Date(iso + "T00:00:00Z");
    d.setUTCDate(d.getUTCDate() + n);
    return d.toISOString().slice(0, 10);
  };

  const hotelOptionsForNight = (cityName, checkinIso, meal, tier) => {
    if (typeof DT_PRICING === "undefined") return [];
    const group = DT_PRICING.cityGroup[cityName] || [cityName];
    const mealMult = meal === "HB" ? 1.15 : meal === "FB" ? 1.30 : 1;
    const markup = 1 + DT_PRICING.hotelMarkup;
    const out = [];
    DT_PRICING.b2b.forEach(r => {
      const [hotel, city, room, mp, s, e, rate, hTier] = r;
      if (mp === meal && group.includes(city) && s <= checkinIso && checkinIso <= e) {
        out.push({ hotel, city, room, tier: hTier, rate: rate * markup, nearby: city !== cityName });
      }
    });
    DT_PRICING.fallback.forEach(r => {
      const [hotel, city, bbRate, hTier] = r;
      if (group.includes(city)) {
        out.push({ hotel, city, room: "", tier: hTier, rate: bbRate * mealMult * markup, nearby: city !== cityName });
      }
    });
    const aliases = {
      "morven colombo": "Morven Hotel Colombo",
      "serendip stone bungalow": "Serendip Stone Bungalow & Hotel",
      "serendip stone hotel & bungalow": "Serendip Stone Bungalow & Hotel",
      "mandara resort mirissa": "Mandara Resort",
      "mandara resort mirissa (beachfront)": "Mandara Resort"
    };
    const map = new Map();
    out.forEach(o => {
      const name = o.hotel.toLowerCase();
      if (aliases[name]) o.hotel = aliases[name];
      const key = (aliases[name] || name).toLowerCase() + "|" + group.indexOf(o.city);
      if (!map.has(key) || o.rate < map.get(key).rate) map.set(key, o);
    });
    let list = [...map.values()];
    const exactTier = list.filter(o => o.tier === tier);
    if (exactTier.length) list = exactTier;
    list.sort((a, b) => (group.indexOf(a.city) - group.indexOf(b.city)) || (Math.abs(a.tier - tier) - Math.abs(b.tier - tier)) || (a.rate - b.rate));
    return list.slice(0, 5);
  };

  const renderPricing = () => {
    if (!priceEstimateEl || !currentPlan) return;
    if (typeof DT_PRICING === "undefined") { priceEstimateEl.hidden = true; return; }
    priceEstimateEl.hidden = false;

    const { days, nights, stops, from, meal, hotel, adults, vehicle } = currentPlan;
    const tier = Number((hotel || "4 Star").replace(/[^0-9]/g, "")) || 4;
    const rooms = Math.max(1, Math.ceil((adults || 2) / 2));
    let hotelSubtotal = 0;
    let missing = false;
    let nearestTierUsed = false;
    const chosen = [];
    const rows = [];

    for (let i = 0; i < nights; i++) {
      const city = stops[i]?.name || "";
      const opts = hotelOptionsForNight(city, addDaysIso(from, i), meal, tier);
      const idx = Math.min(selectedHotels[i] || 0, Math.max(opts.length - 1, 0));
      selectedHotels[i] = idx;
      const opt = opts[idx];
      chosen.push(opt || null);
      if (!opt) { missing = true; continue; }
      if (opt.tier !== tier) nearestTierUsed = true;
      hotelSubtotal += opt.rate * rooms;

      const label = `${opt.hotel}${opt.nearby ? ` (${opt.city} area)` : ""}${opt.tier !== tier ? ` · ${opt.tier}★` : ""}`;
      rows.push(`
        <div class="hotel-choice">
          <label for="hotelNight${i + 1}">Night ${i + 1} · ${city}</label>
          <select id="hotelNight${i + 1}" data-hotel-night="${i}">
            ${opts.map((o, oi) => {
              const txt = `${o.hotel}${o.nearby ? ` (${o.city} area)` : ""}${o.tier !== tier ? ` · ${o.tier}★` : ""}`;
              return `<option value="${oi}" ${oi === idx ? "selected" : ""}>${txt}</option>`;
            }).join("")}
          </select>
        </div>`);
    }

    if (missing) {
      rows.push(`<div class="hotel-choice"><label>Rates on request</label><select disabled><option>Some overnight stays require confirmation</option></select></div>`);
    }

    hotelChoicesEl.innerHTML = rows.join("");
    hotelChoicesEl.querySelectorAll("[data-hotel-night]").forEach(sel => sel.addEventListener("change", e => {
      selectedHotels[Number(e.target.dataset.hotelNight)] = Number(e.target.value);
      renderPricing();
    }));

    const vehicleDay = DT_PRICING.vehicleRatesUSD[vehicle] ?? 75;
    const total = (hotelSubtotal + vehicleDay * days) * (1 + DT_PRICING.margin);
    estimateData = { total: missing ? null : Math.round(total), chosen };

    priceTotalEl.textContent = missing ? "On request" : `USD ${Math.round(total).toLocaleString("en-US")}`;
    priceNoteEl.textContent = missing
      ? "Some overnight stays need rate confirmation for your dates. Please enquire and we will send a tailored quote."
      : `Indicative estimate for ${rooms} room${rooms > 1 ? "s" : ""}, ${days} day${days > 1 ? "s" : ""} / ${nights} night${nights === 1 ? "" : "s"}, including hotel stays and private transport.${nearestTierUsed ? ` Some stops show the nearest available category where ${tier}-star rates are not on file.` : ""} Final pricing is confirmed on enquiry.`;
  };

  const suggestStartEnd = (days, pickup, dropoff) => {
    if (days <= 2) return { start: "negombo", end: dropoff ? "negombo" : "colombo" };
    if (days <= 4) return { start: pickup ? "negombo" : "sigiriya", end: dropoff ? "negombo" : "colombo" };
    if (days <= 7) return { start: pickup ? "negombo" : "sigiriya", end: dropoff ? "negombo" : "galle" };
    return { start: pickup ? "negombo" : "sigiriya", end: dropoff ? "negombo" : "colombo" };
  };

  const generatePlan = () => {
    const from = planFrom.value, to = planTo.value;
    if (!from || !to) return;
    const days = dayCount(from, to);
    if (days < 1) { showToast("Please choose a valid date range."); return; }
    if (days > 14) showToast("For more than 14 days, please contact us for a custom plan.");
    const pickup = !!planPickup.checked;
    const dropoff = !!planDropoff.checked;
    const suggested = suggestStartEnd(Math.min(days, 14), pickup, dropoff);
    const startKey = suggested.start;
    const endKey = suggested.end;
    const nights = Math.max(days - 1, 0);
    const template = buildTemplate(Math.max(nights, 1), startKey, endKey);
    const stops = template.map(k => ({ ...destByKey(k), key: k, activities: [] }));
    while (stops.length < Math.max(nights, 1)) { const prev = stops[Math.max(0, stops.length - 2)]; stops.splice(stops.length - 1, 0, { ...prev, activities: [] }); }
    selectedHotels = [];
    currentPlan = { from, to, days, nights, start: startKey, end: endKey, pickup, dropoff, adults: Number(document.getElementById("planAdults").value||2), kids: Number(document.getElementById("planKids").value||0), vehicle: document.getElementById("planVehicle").value, hotel: document.getElementById("planHotel").value, meal: document.getElementById("planMeal").value, preferredHotels: document.getElementById("planPreferredHotels").value.trim(), name: document.getElementById("planName").value.trim(), phone: document.getElementById("planPhone").value.trim(), notes: document.getElementById("planNotes").value.trim(), stops, finalActivities: [] };
    plannerNote.textContent = `Suggested route: first night in ${destByKey(startKey).name}, last night in ${destByKey(endKey).name}. You can change any stop below to match your preference.`;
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
    syncPlanMeta();
    const routeParts = [...(currentPlan.pickup ? ["Airport (CMB)"] : []), ...currentPlan.stops.map(s => s.name), ...(currentPlan.dropoff ? ["Airport (CMB)"] : [])];
    const stayLines = [
      ...currentPlan.stops.slice(0, currentPlan.nights).map((s, i) => {
        const acts = s.activities?.length ? ` | Activities: ${s.activities.join(", ")}` : "";
        const warn = (i===0 ? transferWarning(s.key,"pickup",currentPlan.pickup) : "") || (i===currentPlan.nights-1 ? transferWarning(s.key,"dropoff",currentPlan.dropoff) : "");
        const warnText = warn ? " | NOTE: Far from airport, consider transfer time" : "";
        return `  Night ${i+1}: ${s.name}${acts}${warnText}`;
      }),
      ...(currentPlan.days > currentPlan.nights ? [`  Day ${currentPlan.days}: ${currentPlan.dropoff ? "Airport Drop-off" : "Departure"}${currentPlan.finalActivities?.length ? ` | Activities: ${currentPlan.finalActivities.join(", ")}` : ""}`] : [])
    ].join("\n");
    const msg = [
      "Ayubowan! I would like a quote for this custom itinerary ✈️", "",
      `Name: ${currentPlan.name || "-"}`, `WhatsApp / Phone: ${currentPlan.phone || "-"}`,
      `Travel dates: ${fmtDate(currentPlan.from)} to ${fmtDate(currentPlan.to)}`,
      `Duration: ${currentPlan.days} days / ${currentPlan.nights} nights`,
      `Travellers: ${currentPlan.adults} adults, ${currentPlan.kids} kids`,
      `Vehicle: ${currentPlan.vehicle}`, `Hotel: ${currentPlan.hotel}`, `Meal plan: ${currentPlan.meal}`,
      `Airport pickup: ${currentPlan.pickup ? "Yes" : "No"}`, `Airport drop-off: ${currentPlan.dropoff ? "Yes" : "No"}`,
      ...(currentPlan.nights ? [`First night: ${destByKey(currentPlan.stops[0].key).name}`, `Last night: ${destByKey(currentPlan.stops[currentPlan.stops.length-1].key).name}`] : []),
      `Preferred hotels: ${currentPlan.preferredHotels || "-"}`,
      "", "Suggested route:", routeParts.join(" → "), "", "Day plan / Night stays:", stayLines || "  -",
      "", `Special requests: ${currentPlan.notes || "-"}`, "", "Please send me a quote for this selected itinerary."
    ].join("\n");
    showToast("Opening WhatsApp with your itinerary quote...");
    openWhatsApp(msg);
  });

  document.getElementById("inquirePriceBtn")?.addEventListener("click", () => {
    if (!currentPlan) { showToast("Please generate a route first."); return; }
    syncPlanMeta();
    renderPricing();
    const hotelLines = estimateData.chosen.map((h, i) => `  Night ${i + 1}: ${h ? h.hotel + (h.nearby ? ` (${h.city} area)` : "") : "On request"}`).join("\n");
    const priceLine = estimateData.total !== null ? `Rough estimated package total: USD ${estimateData.total.toLocaleString("en-US")}` : "Rough estimated package total: On request";
    const msg = [
      "Ayubowan! I would like more details about this itinerary and price estimate ✈️", "",
      `Name: ${currentPlan.name || "-"}`, `WhatsApp / Phone: ${currentPlan.phone || "-"}`,
      `Travel dates: ${fmtDate(currentPlan.from)} to ${fmtDate(currentPlan.to)}`,
      `Duration: ${currentPlan.days} days / ${currentPlan.nights} nights`,
      `Travellers: ${currentPlan.adults} adults, ${currentPlan.kids} kids`,
      `Vehicle: ${currentPlan.vehicle}`, `Hotel: ${currentPlan.hotel}`, `Meal plan: ${currentPlan.meal}`,
      `Airport pickup: ${currentPlan.pickup ? "Yes" : "No"}`, `Airport drop-off: ${currentPlan.dropoff ? "Yes" : "No"}`,
      `Preferred hotels: ${currentPlan.preferredHotels || "-"}`,
      "", "Selected overnight hotels:", hotelLines || "  -",
      "", priceLine, "(Indicative only; including transport. Please confirm the final price.)",
      "", "Day plan / Night stays:",
      [
        ...currentPlan.stops.slice(0, currentPlan.nights).map((s, i) => {
          const warn = (i === 0 ? transferWarning(s.key, "pickup", currentPlan.pickup) : "") || (i === currentPlan.nights - 1 ? transferWarning(s.key, "dropoff", currentPlan.dropoff) : "");
          return `  Day ${i + 1} (Night ${i + 1}): ${s.name}${s.activities?.length ? ` | Activities: ${s.activities.join(", ")}` : ""}${warn ? " | NOTE: Far from airport, consider transfer time" : ""}`;
        }),
        ...(currentPlan.days > currentPlan.nights ? [`  Day ${currentPlan.days}: ${currentPlan.dropoff ? "Airport Drop-off" : "Departure"}${currentPlan.finalActivities?.length ? ` | Activities: ${currentPlan.finalActivities.join(", ")}` : ""}`] : [])
      ].join("\n"),
      "", `Special requests: ${currentPlan.notes || "-"}`, "", "Please send me more details and a confirmed quote."
    ].join("\n");
    showToast("Opening WhatsApp with your price enquiry...");
    openWhatsApp(msg);
  });

  if (plannerForm) generatePlan();

  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  /* ---------- Footer year ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();
});
