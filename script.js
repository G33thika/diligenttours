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

  const destinations = {
    colombo:   { name: "Colombo", lat: 6.9271, lng: 79.8612, blurb: "Arrival, city sights and easy connections." },
    negombo:   { name: "Negombo", lat: 7.2083, lng: 79.8358, blurb: "Beach town close to the airport." },
    sigiriya:  { name: "Sigiriya", lat: 7.9570, lng: 80.7603, blurb: "Lion Rock, Dambulla and ancient villages." },
    kandy:     { name: "Kandy", lat: 7.2906, lng: 80.6337, blurb: "Temple of the Tooth and cultural heartland." },
    nuwara:    { name: "Nuwara Eliya", lat: 6.9497, lng: 80.7891, blurb: "Tea country, cool air and waterfalls." },
    ella:      { name: "Ella", lat: 6.8667, lng: 81.0466, blurb: "Nine Arch Bridge and scenic hill views." },
    yala:      { name: "Yala", lat: 6.3725, lng: 81.5185, blurb: "Wildlife safari and nature." },
    mirissa:   { name: "Mirissa", lat: 5.9483, lng: 80.4716, blurb: "Beach time, whales and sunsets." },
    galle:     { name: "Galle", lat: 6.0535, lng: 80.2210, blurb: "Historic fort and southern coast charm." },
    bentota:   { name: "Bentota", lat: 6.4210, lng: 79.9958, blurb: "Relaxed beaches and river activities." }
  };
  const locationOptions = Object.values(destinations).map((d) => `<option value="${d.name}">${d.name}</option>`).join("");

  const routeTemplates = {
    3:  ["colombo", "sigiriya", "colombo"],
    4:  ["colombo", "sigiriya", "kandy", "colombo"],
    5:  ["colombo", "sigiriya", "kandy", "bentota", "colombo"],
    6:  ["colombo", "sigiriya", "kandy", "ella", "galle", "colombo"],
    7:  ["colombo", "sigiriya", "kandy", "nuwara", "ella", "mirissa", "galle"],
    8:  ["colombo", "sigiriya", "kandy", "nuwara", "ella", "yala", "mirissa", "galle"],
    9:  ["negombo", "sigiriya", "kandy", "nuwara", "ella", "yala", "mirissa", "galle", "colombo"],
    10: ["negombo", "sigiriya", "sigiriya", "kandy", "nuwara", "ella", "yala", "mirissa", "galle", "colombo"]
  };
  const buildTemplate = (days) => {
    if (routeTemplates[days]) return routeTemplates[days];
    if (days < 3) return ["colombo", "colombo"];
    if (days > 10) {
      const extra = Array.from({ length: days - 10 }, () => "mirissa");
      return ["negombo", "sigiriya", "sigiriya", "kandy", "nuwara", "ella", "yala", ...extra, "galle", "colombo"].slice(0, days);
    }
    const base = routeTemplates[10];
    return base.slice(0, days);
  };

  let plannerMap, plannerLine, plannerMarkers = [], currentPlan = null;

  const dayCount = (from, to) => {
    const a = new Date(from + "T00:00:00");
    const b = new Date(to + "T00:00:00");
    const diff = Math.round((b - a) / 86400000) + 1;
    return diff;
  };
  const fmtDate = (iso) => {
    if (!iso) return "-";
    const d = new Date(iso + "T00:00:00");
    return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
  };

  const ensurePlannerMap = () => {
    if (plannerMap || !document.getElementById("plannerMap") || typeof L === "undefined") return;
    plannerMap = L.map("plannerMap", { scrollWheelZoom: false }).setView([7.7, 80.7], 7);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 18,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(plannerMap);
  };

  const destinationByName = (name) => Object.values(destinations).find((d) => d.name === name) || destinations.colombo;

  const renderPlanner = () => {
    if (!currentPlan) return;
    const { stops, nights } = currentPlan;

    planSummaryEl.innerHTML = [
      `${currentPlan.days} Days / ${nights} Nights`,
      `${currentPlan.adults} Adults, ${currentPlan.kids} Kids`,
      currentPlan.vehicle,
      currentPlan.hotel,
      currentPlan.meal,
      `${fmtDate(currentPlan.from)} - ${fmtDate(currentPlan.to)}`
    ].map((t) => `<span class="summary-chip">${t}</span>`).join("");

    planStopsEl.innerHTML = stops.map((stop, i) => {
      const nightLabel = i < nights ? `Night ${i + 1} stay` : "Departure / final day";
      return `
        <article class="plan-stop">
          <div class="stop-badge">${i + 1}</div>
          <div class="stop-main">
            <h5>Day ${i + 1}: ${stop.name}</h5>
            <p>${nightLabel} — ${stop.blurb}</p>
            <select class="stop-select" data-stop-index="${i}" aria-label="Change location for day ${i + 1}">
              ${Object.values(destinations).map((d) => `<option value="${d.name}" ${d.name === stop.name ? "selected" : ""}>${d.name}</option>`).join("")}
            </select>
          </div>
        </article>`;
    }).join("");

    planStopsEl.querySelectorAll(".stop-select").forEach((sel) => {
      sel.addEventListener("change", (e) => {
        const idx = Number(e.target.dataset.stopIndex);
        currentPlan.stops[idx] = { ...destinationByName(e.target.value) };
        renderPlanner();
      });
    });

    ensurePlannerMap();
    if (!plannerMap) return;
    plannerMarkers.forEach((m) => m.remove());
    plannerMarkers = stops.map((stop, i) => L.marker([stop.lat, stop.lng]).addTo(plannerMap).bindPopup(`<strong>Day ${i + 1}</strong><br>${stop.name}`));
    const latlngs = stops.map((s) => [s.lat, s.lng]);
    if (plannerLine) plannerLine.remove();
    plannerLine = L.polyline(latlngs, { color: "#0b6e8f", weight: 4, opacity: 0.85 }).addTo(plannerMap);
    plannerMap.fitBounds(plannerLine.getBounds(), { padding: [28, 28] });
  };

  const generatePlan = () => {
    const from = planFrom.value;
    const to = planTo.value;
    if (!from || !to) return;
    const days = dayCount(from, to);
    if (days < 1) { showToast("Please choose a valid date range."); return; }
    if (days > 14) { showToast("For more than 14 days, please contact us for a custom plan."); }

    const template = buildTemplate(Math.min(days, 14));
    const stops = template.map((k) => ({ ...destinations[k] }));
    // if user selected more days than template, fill remaining with last area
    while (stops.length < days) stops.splice(stops.length - 1, 0, { ...stops[stops.length - 2] });

    currentPlan = {
      from, to, days,
      nights: Math.max(days - 1, 0),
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
    plannerNote.textContent = `Suggested route generated for ${days} day(s) and ${currentPlan.nights} night(s).`;
    renderPlanner();
  };

  const todayIso = new Date().toISOString().slice(0, 10);
  if (planFrom) {
    planFrom.min = todayIso;
    planTo.min = todayIso;
    planFrom.value = todayIso;
    const plus4 = new Date(); plus4.setDate(plus4.getDate() + 4);
    planTo.value = plus4.toISOString().slice(0, 10);
    planFrom.addEventListener("change", () => { planTo.min = planFrom.value; if (planTo.value < planFrom.value) planTo.value = planFrom.value; });
  }

  plannerForm?.addEventListener("submit", (e) => { e.preventDefault(); generatePlan(); });
  document.getElementById("getQuoteBtn")?.addEventListener("click", () => {
    if (!currentPlan) { showToast("Please generate a route first."); return; }
    // sync latest form values
    currentPlan.adults = Number(document.getElementById("planAdults").value || 2);
    currentPlan.kids = Number(document.getElementById("planKids").value || 0);
    currentPlan.vehicle = document.getElementById("planVehicle").value;
    currentPlan.hotel = document.getElementById("planHotel").value;
    currentPlan.meal = document.getElementById("planMeal").value;
    currentPlan.preferredHotels = document.getElementById("planPreferredHotels").value.trim();
    currentPlan.name = document.getElementById("planName").value.trim();
    currentPlan.phone = document.getElementById("planPhone").value.trim();
    currentPlan.notes = document.getElementById("planNotes").value.trim();
    currentPlan.from = planFrom.value;
    currentPlan.to = planTo.value;
    currentPlan.days = dayCount(currentPlan.from, currentPlan.to);
    currentPlan.nights = Math.max(currentPlan.days - 1, 0);

    const route = currentPlan.stops.map((s) => s.name).join(" → ");
    const stayLines = currentPlan.stops.slice(0, currentPlan.nights).map((s, i) => `  Night ${i + 1}: ${s.name}`).join("\n");
    const msg = [
      "Ayubowan! I would like a quote for this custom itinerary ✈️",
      "",
      `Name: ${currentPlan.name || "-"}`,
      `WhatsApp / Phone: ${currentPlan.phone || "-"}`,
      `Travel dates: ${fmtDate(currentPlan.from)} to ${fmtDate(currentPlan.to)}`,
      `Duration: ${currentPlan.days} days / ${currentPlan.nights} nights`,
      `Travellers: ${currentPlan.adults} adults, ${currentPlan.kids} kids`,
      `Vehicle: ${currentPlan.vehicle}`,
      `Hotel: ${currentPlan.hotel}`,
      `Meal plan: ${currentPlan.meal}`,
      `Preferred hotels: ${currentPlan.preferredHotels || "-"}`,
      "",
      "Suggested route:",
      route,
      "",
      "Night stays:",
      stayLines || "  -",
      "",
      `Special requests: ${currentPlan.notes || "-"}`,
      "",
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
