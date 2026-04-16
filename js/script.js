(function () {
  const $ = (q, c = document) => c.querySelector(q);
  const $$ = (q, c = document) => [...c.querySelectorAll(q)];

  const doctors = [
    { name: "Dr. Elena Morris", specialty: "Cardiology", rating: "4.9", reviews: 184, available: "Today", mode: "In-person", location: "Northside Clinic", languages: ["English", "Spanish"], experience: "14 years", image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&crop=faces&w=640&h=520&q=90" },
    { name: "Dr. Priya Raman", specialty: "Dermatology", rating: "4.8", reviews: 126, available: "Tomorrow", mode: "Telehealth", location: "Riverside Center", languages: ["English", "Hindi"], experience: "11 years", image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&crop=faces&w=640&h=520&q=90" },
    { name: "Dr. Marcus Lee", specialty: "Orthopedics", rating: "4.7", reviews: 99, available: "Fri", mode: "In-person", location: "City Diagnostic Hub", languages: ["English"], experience: "16 years", image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&crop=faces&w=640&h=520&q=90" },
    { name: "Dr. Sara Kim", specialty: "Pediatrics", rating: "4.9", reviews: 211, available: "Today", mode: "Telehealth", location: "Northside Clinic", languages: ["English", "Korean"], experience: "10 years", image: "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?auto=format&fit=crop&crop=faces&w=640&h=520&q=90" },
    { name: "Dr. Noah Bennett", specialty: "General Medicine", rating: "4.8", reviews: 173, available: "Today", mode: "In-person", location: "Riverside Center", languages: ["English", "French"], experience: "12 years", image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&crop=faces&w=640&h=520&q=90" },
    { name: "Dr. Aisha Cole", specialty: "Cardiology", rating: "4.9", reviews: 142, available: "Mon", mode: "Telehealth", location: "City Diagnostic Hub", languages: ["English"], experience: "15 years", image: "https://images.unsplash.com/photo-1614608682850-e0d6ed316d47?auto=format&fit=crop&crop=faces&w=640&h=520&q=90" }
  ];

  const testimonials = [
    ["The care desk helped me choose the right specialist and kept every report discussion organized.", "Maya R.", "Cardiology follow-up"],
    ["The doctor profile and medicine information made the appointment feel less confusing and more prepared.", "Jordan T.", "General medicine visit"],
    ["Booking, branch choice, and telehealth support were clear from start to finish.", "Anika S.", "Pediatric consultation"]
  ];

  const services = {
    primary: ["Primary Care", "General medicine visits, preventive screening, lifestyle review, and coordinated follow-up for everyday health concerns.", ["Same-week visits", "Report review", "Care desk support"]],
    diagnostics: ["Diagnostics", "Lab tests, imaging coordination, report status previews, and clinician-guided interpretation workflows.", ["Branch routing", "Result timeline", "Follow-up booking"]],
    specialist: ["Specialist Care", "Focused consultations for cardiology, dermatology, orthopedics, pediatrics, gynecology, and more.", ["Specialty filters", "Profile previews", "Continuity planning"]],
    virtual: ["Virtual Care", "Secure telehealth flow for follow-ups, second opinions, medicine questions, and report conversations.", ["Telehealth slots", "Digital notes", "Remote follow-up"]]
  };

  const branches = {
    north: ["Northside Clinic", "Primary care, pediatrics, cardiology", "Open 8:00 to 20:00", "12 wellness rooms, ECG desk, vaccination suite"],
    river: ["Riverside Center", "Dermatology, orthopedics, telehealth studio", "Open 9:00 to 18:00", "Procedure rooms, rehab coordination, skin imaging"],
    city: ["City Diagnostic Hub", "Diagnostics, imaging coordination, report review", "Open 7:00 to 22:00", "Lab desk, imaging partner routing, report lounge"]
  };

  document.addEventListener("DOMContentLoaded", () => {
    initNav(); initReveal(); initCounters(); initDoctors(); initMedicines(); initFaq();
    initTabs(); initTools(); initTestimonials(); initForms(); initModals();
    initServices(); initBranches(); initSearch(); initComparison(); setActiveNav();
  });

  function initNav() {
    const header = $("[data-header]"), nav = $("[data-nav]"), toggle = $("[data-nav-toggle]");
    addEventListener("scroll", () => header?.classList.toggle("is-scrolled", scrollY > 12));
    toggle?.addEventListener("click", () => {
      nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", nav.classList.contains("is-open"));
    });
  }

  function setActiveNav() {
    const current = location.pathname.split("/").pop() || "index.html";
    $$(".site-nav a").forEach((a) => a.getAttribute("href") === current && a.classList.add("is-active"));
  }

  function initReveal() {
    const items = $$(".reveal");
    if (!("IntersectionObserver" in window)) return items.forEach((i) => i.classList.add("is-visible"));
    const observer = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("is-visible"); observer.unobserve(e.target); }
    }), { threshold: 0.16 });
    items.forEach((i) => observer.observe(i));
  }

  function initCounters() {
    $$("[data-counter]").forEach((el) => {
      const end = Number(el.dataset.counter); let started = false;
      const run = () => {
        if (started) return; started = true;
        const start = performance.now();
        const tick = (now) => {
          const p = Math.min((now - start) / 1200, 1);
          el.textContent = Math.floor(end * p).toLocaleString();
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      };
      new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { run(); o.disconnect(); } }).observe(el);
    });
  }

  function initDoctors() {
    const grids = $$("[data-doctor-grid]");
    if (!grids.length) return;
    const state = { specialty: "all", search: "", location: "all", mode: "all" };
    const render = () => {
      const filtered = doctors.filter((d) => {
        const hay = `${d.name} ${d.specialty} ${d.languages.join(" ")} ${d.location}`.toLowerCase();
        return (state.specialty === "all" || d.specialty === state.specialty) && hay.includes(state.search)
          && (state.location === "all" || d.location === state.location) && (state.mode === "all" || d.mode === state.mode);
      });
      grids.forEach((grid) => {
        const list = grid.classList.contains("compact") ? filtered.slice(0, 4) : filtered;
        grid.innerHTML = list.map(doctorCard).join("") || `<p class="empty-state">No doctors match these filters.</p>`;
      });
    };
    $$("[data-specialty]").forEach((b) => b.addEventListener("click", () => {
      state.specialty = b.dataset.specialty;
      $$("[data-specialty]", b.closest("[data-doctor-filters]")).forEach((x) => x.classList.remove("is-active"));
      b.classList.add("is-active"); render();
    }));
    $("[data-doctor-search]")?.addEventListener("input", (e) => { state.search = e.target.value.toLowerCase(); render(); });
    $("[data-doctor-location]")?.addEventListener("change", (e) => { state.location = e.target.value; render(); });
    $("[data-doctor-mode]")?.addEventListener("change", (e) => { state.mode = e.target.value; render(); });
    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-profile]");
      if (btn) openDoctorModal(doctors.find((d) => d.name === btn.dataset.profile));
    });
    render();
  }

  function doctorCard(d) {
    return `<article class="doctor-card reveal is-visible"><img src="${d.image}" alt="${d.name}"><div class="doctor-card-body">
      <div class="card-top"><span class="status-badge online">${d.available}</span><span>Rating ${d.rating} (${d.reviews})</span></div>
      <h3>${d.name}</h3><p>${d.specialty} &middot; ${d.experience}</p><p>${d.location} &middot; ${d.mode}</p>
      <div class="tag-row">${d.languages.map((l) => `<span>${l}</span>`).join("")}</div>
      <button class="btn btn-secondary" data-profile="${d.name}">View profile</button></div></article>`;
  }

  function openDoctorModal(d) {
    const modal = $("[data-doctor-modal]"), content = $("[data-doctor-modal-content]");
    if (!modal || !content || !d) return;
    content.innerHTML = `<img class="modal-avatar" src="${d.image}" alt="${d.name}"><h2>${d.name}</h2><p class="eyebrow">${d.specialty}</p><p>${d.experience} experience &middot; ${d.location} &middot; ${d.mode}</p><p>Languages: ${d.languages.join(", ")}</p><p>Review availability, location, consultation type, and language support before requesting an appointment.</p><button class="btn btn-primary" data-open-appointment>Book appointment</button>`;
    openModal(modal);
  }

  function initMedicines() {
    const grids = $$("[data-medicine-grid]");
    if (!grids.length) return;
    let medicines = window.MedinovaApi.localMedicines;
    const render = () => {
      const search = ($("[data-medicine-search]")?.value || "").toLowerCase();
      const category = $("[data-medicine-category]")?.value || "all";
      const filtered = medicines.filter((m) => `${m.name} ${m.generic} ${m.category} ${m.tags.join(" ")}`.toLowerCase().includes(search) && (category === "all" || m.category === category));
      grids.forEach((g) => g.innerHTML = filtered.map(medicineCard).join("") || `<p class="empty-state">No medicine cards match this search.</p>`);
    };
    $$("[data-medicine-search], [data-medicine-category]").forEach((el) => ["input", "change"].forEach((ev) => el.addEventListener(ev, render)));
    $$("[data-live-medicine]").forEach((b) => b.addEventListener("click", async () => {
      const query = $("[data-medicine-search]")?.value || "acetaminophen";
      setApiStatus("Searching openFDA drug label API...");
      try {
        const results = await window.MedinovaApi.fetchOpenFdaLabel(query);
        if (results.length) { medicines = [...results, ...window.MedinovaApi.localMedicines]; setApiStatus(`openFDA returned ${results.length} label result(s) for "${query}".`); }
        else setApiStatus(`No openFDA label results found for "${query}". Local examples remain visible.`);
      } catch { setApiStatus("Live openFDA request was unavailable. Showing curated local examples."); }
      render();
    }));
    $("[data-rxnav-suggest]")?.addEventListener("click", async () => {
      const query = $("[data-medicine-search]")?.value || "acetaminophen";
      setApiStatus("Fetching RxNav normalized name suggestions...");
      try {
        const s = await window.MedinovaApi.fetchRxNavSuggestions(query);
        setApiStatus(s.length ? `RxNav suggestions: ${s.join(", ")}` : "RxNav returned no suggestions for this term.");
      } catch { setApiStatus("RxNav request was unavailable. Autocomplete structure is ready for integration."); }
    });
    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-medicine-detail]");
      if (btn) openMedicineModal(medicines.find((m) => m.name === btn.dataset.medicineDetail));
    });
    render();
  }

  function medicineCard(m) {
    return `<article class="medicine-card"><div class="card-top"><span class="status-badge">${m.category}</span><span>${m.ingredient}</span></div>
      <h3>${m.name}</h3><p><strong>Generic:</strong> ${m.generic}</p><p>${trunc(m.context, 145)}</p>
      <div class="tag-row">${m.tags.map((t) => `<span>${t}</span>`).join("")}</div><div class="warning-box">${trunc(m.warning, 145)}</div>
      <button class="btn btn-secondary" data-medicine-detail="${m.name}">View label-style details</button></article>`;
  }

  function openMedicineModal(m) {
    const modal = $("[data-medicine-modal]"), content = $("[data-medicine-modal-content]");
    if (!modal || !content || !m) return;
    content.innerHTML = `<p class="eyebrow">${m.category}</p><h2>${m.name}</h2><p><strong>Generic or ingredient:</strong> ${m.generic}</p><p><strong>Use-case context:</strong> ${m.context}</p><div class="warning-box"><strong>Warning snippet:</strong> ${m.warning}</div><p class="safety-note">Informational only. Confirm medicine use, dose, interactions, pregnancy considerations, and age suitability with a qualified clinician or pharmacist.</p>`;
    openModal(modal);
  }

  function setApiStatus(message) { const s = $("[data-api-status]"); if (s) s.textContent = message; }

  function initFaq() { $$("[data-faq] .faq-item button").forEach((b) => b.addEventListener("click", () => b.parentElement.classList.toggle("is-open"))); }

  function initTabs() {
    $$("[data-tabs]").forEach((tabs) => $$("[data-tab]", tabs).forEach((tab) => tab.addEventListener("click", () => {
      $$("[data-tab], [data-tab-panel]", tabs).forEach((el) => el.classList.remove("is-active"));
      tab.classList.add("is-active"); $(`[data-tab-panel="${tab.dataset.tab}"]`, tabs)?.classList.add("is-active");
    })));
  }

  function initTools() {
    $("[data-bmi-calc]")?.addEventListener("click", () => {
      const h = Number($("[data-bmi-height]").value) / 100, w = Number($("[data-bmi-weight]").value), r = $("[data-bmi-result]");
      r.textContent = h && w ? `Estimated BMI: ${(w / (h * h)).toFixed(1)}. Educational context, not a diagnosis.` : "Enter valid height and weight values.";
    });
    $$("[data-symptom]").forEach((b) => b.addEventListener("click", () => {
      $$("[data-symptom]").forEach((c) => c.classList.remove("is-active")); b.classList.add("is-active");
      $("[data-symptom-result]").textContent = `${b.dataset.symptom} concerns can be routed to a clinician for safe assessment. Emergency symptoms need urgent services.`;
    }));
    let step = 0;
    $("[data-next-step]")?.addEventListener("click", () => {
      const items = $$("[data-stepper] li"); step = (step + 1) % items.length;
      items.forEach((item, i) => item.classList.toggle("is-active", i <= step));
    });
  }

  function initTestimonials() {
    const el = $("[data-testimonial]");
    if (!el) return;
    let i = 0;
    const render = () => { const t = testimonials[i]; el.innerHTML = `<p>"${t[0]}"</p><h3>${t[1]}</h3><span>${t[2]}</span>`; };
    $("[data-testimonial-prev]")?.addEventListener("click", () => { i = (i + testimonials.length - 1) % testimonials.length; render(); });
    $("[data-testimonial-next]")?.addEventListener("click", () => { i = (i + 1) % testimonials.length; render(); });
    render();
  }

  function initForms() {
    $$("[data-booking-form]").forEach((form) => form.addEventListener("submit", (e) => {
      e.preventDefault();
      const msg = $("[data-form-message]", form);
      if (!form.checkValidity()) { msg.textContent = "Please complete the required fields."; msg.classList.add("error"); return; }
      msg.classList.remove("error"); msg.textContent = "Request received. A care coordinator would confirm this appointment in production."; form.reset();
    }));
    $$("[data-consult]").forEach((b) => b.addEventListener("click", () => { $$("button", b.parentElement).forEach((x) => x.classList.remove("is-active")); b.classList.add("is-active"); }));
  }

  function initModals() {
    document.addEventListener("click", (e) => {
      if (e.target.closest("[data-open-appointment]")) openModal($("[data-appointment-modal]"));
      if (e.target.closest("[data-close-modal]")) closeModal("[data-appointment-modal]");
      if (e.target.closest("[data-close-doctor-modal]")) closeModal("[data-doctor-modal]");
      if (e.target.closest("[data-close-medicine-modal]")) closeModal("[data-medicine-modal]");
      if (e.target.classList.contains("modal")) { e.target.classList.remove("is-open"); e.target.setAttribute("aria-hidden", "true"); }
    });
    document.addEventListener("keydown", (e) => e.key === "Escape" && $$(".modal.is-open").forEach((m) => m.classList.remove("is-open")));
  }

  function initServices() {
    const panel = $("[data-service-panel]");
    if (!panel) return;
    const render = (key) => {
      const [title, copy, points] = services[key];
      panel.innerHTML = `<h2>${title}</h2><p>${copy}</p><div class="benefit-grid">${points.map((p) => `<span>${p}</span>`).join("")}</div><button class="btn btn-primary" data-open-appointment>Book this service</button>`;
    };
    $$("[data-service]").forEach((b) => b.addEventListener("click", () => { $$("[data-service]").forEach((x) => x.classList.remove("is-active")); b.classList.add("is-active"); render(b.dataset.service); }));
    render("primary");
  }

  function initBranches() {
    const panel = $("[data-branch-panel]");
    if (!panel) return;
    const render = (key) => {
      const b = branches[key];
      panel.innerHTML = `<div><p class="eyebrow">Selected branch</p><h3>${b[0]}</h3><p>${b[1]}</p><p>${b[2]}</p><p>${b[3]}</p></div><div class="map-placeholder">Map UI<br><span>Location API ready</span></div>`;
    };
    $$("[data-branch]").forEach((b) => b.addEventListener("click", () => { $$("button", b.parentElement).forEach((x) => x.classList.remove("is-active")); b.classList.add("is-active"); render(b.dataset.branch); }));
    render("north");
  }

  function initSearch() {
    const input = $("[data-global-search-input]"), box = $("[data-global-suggestions]"), form = $("[data-global-search]");
    if (!input || !box || !form) return;
    const items = [...doctors.map((d) => `${d.name} &middot; ${d.specialty}`), ...window.MedinovaApi.localMedicines.map((m) => `${m.name} &middot; Medicine`), "Diagnostics &middot; Service", "Teleconsultation &middot; Service", "Cardiology &middot; Specialty"];
    input.addEventListener("input", () => {
      const term = input.value.toLowerCase(), matches = items.filter((i) => i.toLowerCase().includes(term)).slice(0, 5);
      box.innerHTML = term && matches.length ? matches.map((i) => `<button type="button">${i}</button>`).join("") : "";
      box.classList.toggle("is-open", Boolean(term && matches.length));
    });
    box.addEventListener("click", (e) => { if (e.target.tagName === "BUTTON") { input.value = e.target.textContent.split(" &middot; ")[0]; box.classList.remove("is-open"); } });
    form.addEventListener("submit", (e) => {
      e.preventDefault(); const term = input.value.toLowerCase();
      location.href = term.includes("medicine") || window.MedinovaApi.localMedicines.some((m) => m.name.toLowerCase().includes(term)) ? "medicines.html" : "doctors.html";
    });
  }

  function initComparison() {
    const range = $("[data-comparison-range]"), fill = $("[data-comparison-fill]"), text = $("[data-comparison-text]");
    if (!range || !fill || !text) return;
    const update = () => { fill.style.width = `${range.value}%`; text.textContent = range.value > 70 ? "Advanced workflow with unified appointment, report, and education touchpoints." : "Move the slider to preview stronger digital coordination."; };
    range.addEventListener("input", update); update();
  }

  function openModal(modal) { modal?.classList.add("is-open"); modal?.setAttribute("aria-hidden", "false"); }
  function closeModal(selector) { const modal = $(selector); modal?.classList.remove("is-open"); modal?.setAttribute("aria-hidden", "true"); }
  function trunc(text, n) { return text.length > n ? `${text.slice(0, n - 1)}...` : text; }
})();
