"use strict";
/* NovaCare Medical Center — fictional demo. Zero dependencies.
   All data below is invented; bookings are stored only in localStorage. */

/* ---------------- Data ---------------- */
const ICONS = {
  stethoscope:'<path d="M6 3v5a4 4 0 008 0V3M6 3H4m2 0h2m4 0h-2m2 0h2M10 12v3a5 5 0 005 5h1a4 4 0 004-4v-1" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="20" cy="12" r="2" fill="none" stroke="currentColor" stroke-width="1.8"/>',
  baby:'<circle cx="12" cy="8" r="4.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M5 21c1-3.6 3.8-5.5 7-5.5s6 1.9 7 5.5M9.5 8h.01M14.5 8h.01" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  heart:'<path d="M12 21s-7-4.6-9.3-9A5.4 5.4 0 0112 6.5 5.4 5.4 0 0121.3 12C19 16.4 12 21 12 21z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M4 12h4l2-3 3 6 2-3h5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  sparkle:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3zM19 16l.9 2.4L22 19l-2.1.9L19 22l-.9-2.1L16 19l2.1-.6L19 16z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>',
  bone:'<path d="M7 10a2.5 2.5 0 11-2-4.2A2.5 2.5 0 019.2 4l5.6 5.6a2.5 2.5 0 114.2 2 2.5 2.5 0 11-4.2 4.2L9.2 10.2A2.5 2.5 0 017 10z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" transform="rotate(8 12 12)"/>',
  ear:'<path d="M7 10a5 5 0 0110 0c0 3-2 4-3.5 5.5S12 18 12 20a2.5 2.5 0 01-5 0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M10 10a2.2 2.2 0 014.4.4c0 1.4-1 2-1.9 2.8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  eye:'<path d="M2.5 12S6 5 12 5s9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="12" cy="12" r="3.2" fill="none" stroke="currentColor" stroke-width="1.8"/>',
  flower:'<circle cx="12" cy="12" r="2.6" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 3c1.6 2 1.6 4.4 0 6.4C10.4 7.4 10.4 5 12 3zM12 21c-1.6-2-1.6-4.4 0-6.4 1.6 2 1.6 4.4 0 6.4zM3 12c2-1.6 4.4-1.6 6.4 0-2 1.6-4.4 1.6-6.4 0zM21 12c-2 1.6-4.4 1.6-6.4 0 2-1.6 4.4-1.6 6.4 0z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>',
  tooth:'<path d="M7 4C4.8 4 3 5.9 3 8.4c0 1.8.8 3 1.3 4.6.5 1.8.8 4.4 1.2 6.4.2 1.2 1.8 1.3 2.2.1.5-1.5 1-4 2.3-4s1.8 2.5 2.3 4c.4 1.2 2 1.1 2.2-.1.4-2 .7-4.6 1.2-6.4C20.2 11.4 21 10.2 21 8.4 21 5.9 19.2 4 17 4c-1.8 0-2.9.9-5 .9S8.8 4 7 4z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>',
  brain:'<path d="M12 4v16M12 6a3.5 3.5 0 00-6 .8A4 4 0 004 13a4.5 4.5 0 003 6.4A3.5 3.5 0 0012 18a3.5 3.5 0 005 1.4A4.5 4.5 0 0020 13a4 4 0 00-2-6.2A3.5 3.5 0 0012 6z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>',
  activity:'<path d="M3 12h4l2.5-6 4 12L16 12h5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>',
  shield:'<path d="M12 3l7 2.5V11c0 4.8-3 8.2-7 10-4-1.8-7-5.2-7-10V5.5L12 3z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9 12l2 2 4-4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>'
};
const svgIcon = name => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ICONS.stethoscope}</svg>`;

const SPECIALTIES = [
  { id:"internal",   name:"Internal Medicine", icon:"stethoscope", desc:"Diagnosis and long-term management of adult conditions, from diabetes and hypertension to digestive disorders." },
  { id:"pediatrics", name:"Pediatrics",        icon:"baby",        desc:"Newborn care, vaccinations, growth monitoring and treatment for infants, children and teenagers." },
  { id:"cardiology", name:"Cardiology",        icon:"heart",       desc:"Heart health screening, ECG and echocardiography, blood-pressure and cholesterol management." },
  { id:"dermatology",name:"Dermatology",       icon:"sparkle",     desc:"Skin, hair and nail care: acne, eczema, mole checks, laser and minor cosmetic procedures." },
  { id:"orthopedics",name:"Orthopedics",       icon:"bone",        desc:"Bones, joints and sports injuries — fracture care, arthritis management and rehabilitation planning." },
  { id:"ent",        name:"ENT",               icon:"ear",         desc:"Ear, nose and throat care including hearing tests, sinus treatment and tonsil assessment." },
  { id:"ophthalmology",name:"Ophthalmology",   icon:"eye",         desc:"Complete eye examinations, vision correction, cataract and glaucoma screening for all ages." },
  { id:"gynecology", name:"Gynecology & Obstetrics", icon:"flower",desc:"Women's health, antenatal care, ultrasound monitoring and family-planning guidance." },
  { id:"dentistry",  name:"Dentistry",         icon:"tooth",       desc:"General and cosmetic dentistry: check-ups, fillings, root canal, crowns, implants and whitening." },
  { id:"neurology",  name:"Neurology",         icon:"brain",       desc:"Headache and migraine clinics, epilepsy care, and assessment of nerve and muscle disorders." },
  { id:"physiotherapy",name:"Physiotherapy",   icon:"activity",    desc:"Rehabilitation after injury or surgery, posture correction and supervised exercise therapy." },
  { id:"family",     name:"Family Medicine",   icon:"shield",      desc:"A named doctor for the whole family: check-ups, preventive screening and coordinated referrals." }
];

/* [name, title, yearsExperience, rating, reviews, feeEGP, languages, workingDays(0=Sun..6=Sat)] */
const DOCTOR_ROWS = {
  internal:[["Dr. Omar El-Sayed","Consultant, Internal Medicine",18,4.9,412,600,"Arabic · English",[0,1,2,3,4,6]],["Dr. Hala Mansour","Specialist, Internal Medicine",11,4.8,286,450,"Arabic · English",[0,1,3,4,6]],["Dr. Karim Nasser","Consultant, Endocrinology",15,4.9,358,650,"Arabic · English · French",[1,2,3,6]],["Dr. Dina Farouk","Specialist, Gastroenterology",9,4.7,194,500,"Arabic · English",[0,2,4,6]]],
  pediatrics:[["Dr. Salma Ibrahim","Consultant, Pediatrics",14,5.0,521,500,"Arabic · English",[0,1,2,3,4,6]],["Dr. Youssef Adel","Specialist, Pediatrics",8,4.8,233,400,"Arabic · English",[0,1,3,6]],["Dr. Nour El-Din Samy","Consultant, Neonatology",16,4.9,307,550,"Arabic · English",[2,3,4,6]],["Dr. Rana Khalil","Specialist, Pediatrics",7,4.7,168,380,"Arabic · English · German",[0,2,4,5]]],
  cardiology:[["Dr. Ahmed El-Masry","Consultant, Cardiology",20,4.9,604,800,"Arabic · English",[0,1,2,4,6]],["Dr. Mona Abdel Rahman","Consultant, Cardiology",15,4.9,447,750,"Arabic · English",[1,3,4,6]],["Dr. Tarek Hassan","Specialist, Interventional Cardiology",12,4.8,329,700,"Arabic · English",[0,2,3,6]],["Dr. Layla Osman","Specialist, Cardiology",10,4.8,261,600,"Arabic · English · French",[0,1,4,6]]],
  dermatology:[["Dr. Yasmin Sherif","Consultant, Dermatology",13,4.9,489,550,"Arabic · English",[0,1,3,4,6]],["Dr. Mostafa Ragab","Specialist, Dermatology",9,4.7,212,450,"Arabic · English",[2,4,6]],["Dr. Farida Nabil","Specialist, Aesthetic Dermatology",8,4.8,374,500,"Arabic · English",[0,2,3,5]],["Dr. Sherif Wagdy","Consultant, Dermatology",17,4.8,298,600,"Arabic · English · Italian",[1,2,4,6]]],
  orthopedics:[["Dr. Hossam El-Gendy","Consultant, Orthopedic Surgery",19,4.9,433,700,"Arabic · English",[0,1,3,6]],["Dr. Amr Lotfy","Specialist, Sports Medicine",11,4.8,276,550,"Arabic · English",[0,2,4,6]],["Dr. Sara Mahmoud","Specialist, Orthopedics",9,4.8,205,500,"Arabic · English",[1,3,4,5]],["Dr. Khaled Samir","Consultant, Joint Replacement",21,4.9,512,800,"Arabic · English · German",[2,3,6]]],
  ent:[["Dr. Wael Fathy","Consultant, ENT Surgery",16,4.8,341,550,"Arabic · English",[0,1,2,4,6]],["Dr. Ingy Adel","Specialist, ENT & Audiology",10,4.9,228,450,"Arabic · English",[0,3,4,6]],["Dr. Ramy Naguib","Specialist, ENT",8,4.7,176,400,"Arabic · English",[1,2,6]],["Dr. Heba Soliman","Consultant, ENT",14,4.8,264,500,"Arabic · English · French",[0,2,3,5]]],
  ophthalmology:[["Dr. Adel El-Shazly","Consultant, Ophthalmology",22,4.9,588,650,"Arabic · English",[0,1,3,4,6]],["Dr. Rania Fouad","Specialist, Ophthalmology",11,4.8,302,500,"Arabic · English",[0,2,4,6]],["Dr. George Hanna","Specialist, Retina & Vitreous",13,4.9,271,600,"Arabic · English",[1,3,6]],["Dr. Mai Abdel Aziz","Specialist, Pediatric Ophthalmology",9,4.8,189,450,"Arabic · English",[0,2,3,5]]],
  gynecology:[["Dr. Naglaa El-Araby","Consultant, Obstetrics & Gynecology",18,5.0,643,600,"Arabic · English",[0,1,2,3,4,6]],["Dr. Rasha Kamal","Specialist, Gynecology",10,4.8,315,450,"Arabic · English",[0,2,4,6]],["Dr. Dalia Mostafa","Consultant, Maternal-Fetal Medicine",15,4.9,398,650,"Arabic · English · French",[1,3,4,6]],["Dr. Hanan Youssef","Specialist, Gynecology",8,4.7,207,400,"Arabic · English",[0,3,5,6]]],
  dentistry:[["Dr. Mohamed El-Bakry","Consultant, Prosthodontics",14,4.9,456,500,"Arabic · English",[0,1,2,3,4,6]],["Dr. Nourhan Ali","Specialist, Orthodontics",9,4.9,338,450,"Arabic · English",[0,2,4,6]],["Dr. Bassem Ezzat","Specialist, Endodontics",11,4.8,264,400,"Arabic · English · German",[1,3,4,6]],["Dr. Aya Ramadan","Specialist, Cosmetic Dentistry",7,4.8,291,420,"Arabic · English",[0,3,5,6]]],
  neurology:[["Dr. Sameh El-Kholy","Consultant, Neurology",20,4.9,377,750,"Arabic · English",[0,2,3,6]],["Dr. Inas Fahmy","Specialist, Neurology",12,4.8,243,600,"Arabic · English",[1,3,4,6]],["Dr. Hesham Barakat","Specialist, Epilepsy & EEG",10,4.8,198,650,"Arabic · English",[0,1,4,6]],["Dr. Marwa El-Tayeb","Specialist, Headache Medicine",8,4.7,154,550,"Arabic · English · French",[2,4,5]]],
  physiotherapy:[["Dr. Ahmed Shawky","Senior Physiotherapist",12,4.9,402,350,"Arabic · English",[0,1,2,3,4,6]],["Dr. Reem El-Sherbiny","Physiotherapist, Sports Rehab",8,4.9,317,320,"Arabic · English",[0,2,4,6]],["Dr. Mahmoud Azmy","Physiotherapist, Orthopedic Rehab",10,4.8,256,300,"Arabic · English",[1,3,4,6]],["Dr. Toka Hesham","Physiotherapist, Pediatric Rehab",6,4.8,143,280,"Arabic · English",[0,3,5,6]]],
  family:[["Dr. Essam El-Din Nour","Consultant, Family Medicine",17,4.9,529,400,"Arabic · English",[0,1,2,3,4,6]],["Dr. Ghada Samy","Specialist, Family Medicine",11,4.8,344,350,"Arabic · English",[0,2,3,6]],["Dr. Fady Michel","Specialist, Family Medicine",9,4.8,221,320,"Arabic · English · French",[1,4,6]],["Dr. Shereen Adel","Specialist, Preventive Medicine",10,4.7,187,350,"Arabic · English",[0,3,4,5]]]
};

const DOCTORS = SPECIALTIES.flatMap(spec =>
  (DOCTOR_ROWS[spec.id] || []).map((r, i) => ({
    id: `${spec.id}-${i + 1}`, specialtyId: spec.id, name: r[0], title: r[1],
    experience: r[2], rating: r[3], reviews: r[4], fee: r[5], languages: r[6], days: r[7]
  }))
);
const specialtyById = id => SPECIALTIES.find(s => s.id === id);
const doctorById = id => DOCTORS.find(d => d.id === id);
const AVATAR_GRADIENTS = [["#0d9488","#0369a1"],["#7c3aed","#db2777"],["#d97706","#dc2626"],["#059669","#0d9488"],["#2563eb","#7c3aed"],["#db2777","#f59e0b"]];
const DAY_NAMES = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];

/* ---------------- Helpers ---------------- */
const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const initials = name => name.replace(/^Dr\.\s*/,"").split(/\s+/).filter(Boolean).slice(0,2).map(w=>w[0]).join("").toUpperCase();
const money = n => `EGP ${n.toLocaleString("en-US")}`;
function hashCode(str){ let h=0; for(let i=0;i<str.length;i++){ h=((h<<5)-h+str.charCodeAt(i))|0; } return Math.abs(h); }
function fmtDate(iso){
  const d = new Date(iso + "T12:00:00");
  return isNaN(d) ? iso : d.toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short",year:"numeric"});
}
function todayISO(offsetDays=0){
  const d = new Date(); d.setDate(d.getDate()+offsetDays);
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
}

/* ---------------- State + storage ---------------- */
const STORAGE_KEY = "novacare_appointments_v1";
const state = { specialty:"all", query:"", sort:"rating", selectedSlot:null };

function loadAppointments(){
  try { const raw = localStorage.getItem(STORAGE_KEY); const arr = raw ? JSON.parse(raw) : []; return Array.isArray(arr) ? arr : []; }
  catch { return []; }
}
function saveAppointments(list){
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(list)); } catch { /* storage unavailable: booking still confirms on screen */ }
}

/* ---------------- Mobile nav ---------------- */
function initNav(){
  const toggle = $("navToggle"), nav = $("mainNav");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    nav.classList.remove("open"); toggle.setAttribute("aria-expanded","false");
  }));
}

/* ---------------- Animated stats ---------------- */
function initStats(){
  const nums = document.querySelectorAll(".stat-num");
  const animate = el => {
    const target = Number(el.dataset.target) || 0, isK = el.dataset.format === "k";
    const dur = 1400, start = performance.now();
    const tick = now => {
      const p = Math.min(1, (now - start) / dur), eased = 1 - Math.pow(1 - p, 3), val = Math.round(target * eased);
      el.textContent = isK ? `${Math.round(val/1000)}k+` : val.toLocaleString("en-US");
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if (!("IntersectionObserver" in window)) { nums.forEach(animate); return; }
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { animate(e.target); io.unobserve(e.target); }
  }), { threshold: .4 });
  nums.forEach(n => io.observe(n));
}

/* ---------------- Specialties + filter chips ---------------- */
function renderSpecialties(){
  $("specialtyGrid").innerHTML = SPECIALTIES.map(spec => {
    const count = DOCTORS.filter(d => d.specialtyId === spec.id).length;
    return `<button type="button" class="specialty-card${state.specialty===spec.id?" active":""}" data-specialty="${spec.id}" aria-pressed="${state.specialty===spec.id}">
      <span class="spec-icon">${svgIcon(spec.icon)}</span>
      <h3>${esc(spec.name)}</h3><p>${esc(spec.desc)}</p>
      <span class="spec-meta">${count} doctors · View doctors →</span></button>`;
  }).join("");
  $("specialtyGrid").querySelectorAll("[data-specialty]").forEach(card =>
    card.addEventListener("click", () => { setSpecialtyFilter(card.dataset.specialty); $("doctors").scrollIntoView({behavior:"smooth"}); }));
}
function renderChips(){
  const chips = [{id:"all",name:"All specialties"}, ...SPECIALTIES];
  $("specialtyChips").innerHTML = chips.map(c =>
    `<button type="button" class="chip${state.specialty===c.id?" active":""}" data-chip="${c.id}" aria-pressed="${state.specialty===c.id}">${esc(c.name)}</button>`).join("");
  $("specialtyChips").querySelectorAll("[data-chip]").forEach(chip =>
    chip.addEventListener("click", () => setSpecialtyFilter(chip.dataset.chip)));
}
function setSpecialtyFilter(id){ state.specialty = id; renderSpecialties(); renderChips(); renderDoctors(); }

/* ---------------- Doctor directory ---------------- */
const STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9L12 2.5z" fill="currentColor"/></svg>';
function filteredDoctors(){
  const q = state.query.trim().toLowerCase();
  let list = DOCTORS.filter(d =>
    (state.specialty === "all" || d.specialtyId === state.specialty) &&
    (!q || d.name.toLowerCase().includes(q) || specialtyById(d.specialtyId).name.toLowerCase().includes(q) || d.title.toLowerCase().includes(q)));
  const by = {
    "rating":     (a,b) => b.rating - a.rating || b.reviews - a.reviews,
    "fee-low":    (a,b) => a.fee - b.fee,
    "fee-high":   (a,b) => b.fee - a.fee,
    "experience": (a,b) => b.experience - a.experience,
    "name":       (a,b) => a.name.localeCompare(b.name)
  };
  return list.sort(by[state.sort] || by.rating);
}
function renderDoctors(){
  const list = filteredDoctors();
  $("doctorCount").textContent = `Showing ${list.length} of ${DOCTORS.length} doctors${state.specialty!=="all" ? " in " + specialtyById(state.specialty).name : ""}.`;
  $("doctorEmpty").hidden = list.length > 0;
  $("doctorGrid").innerHTML = list.map(d => {
    const g = AVATAR_GRADIENTS[hashCode(d.id) % AVATAR_GRADIENTS.length];
    const days = d.days.map(i => DAY_NAMES[i].slice(0,3)).join(" · ");
    return `<article class="doctor-card">
      <div class="doctor-top">
        <span class="avatar" style="background:linear-gradient(135deg,${g[0]},${g[1]})" aria-hidden="true">${esc(initials(d.name))}</span>
        <div><h3>${esc(d.name)}</h3><p class="doc-spec">${esc(specialtyById(d.specialtyId).name)}</p></div>
      </div>
      <p class="doc-meta">${esc(d.title)} · ${d.experience} yrs experience</p>
      <p class="doc-meta">${esc(d.languages)} · ${days}</p>
      <p class="doc-rating">${STAR}${d.rating.toFixed(1)} <span>(${d.reviews} patient reviews)</span></p>
      <div class="doc-foot">
        <span class="doc-fee">${money(d.fee)}<small>consultation fee</small></span>
        <button type="button" class="btn btn-primary btn-sm" data-book="${d.id}">Book</button>
      </div></article>`;
  }).join("");
  $("doctorGrid").querySelectorAll("[data-book]").forEach(btn =>
    btn.addEventListener("click", () => prefillBooking(btn.dataset.book)));
}
function initDoctorControls(){
  $("doctorSearch").addEventListener("input", e => { state.query = e.target.value; renderDoctors(); });
  $("doctorSort").addEventListener("change", e => { state.sort = e.target.value; renderDoctors(); });
}

/* ---------------- Booking ---------------- */
function fillSpecialtySelect(){
  $("bookingSpecialty").innerHTML = `<option value="">Select a specialty…</option>` +
    SPECIALTIES.map(s => `<option value="${s.id}">${esc(s.name)}</option>`).join("");
}
function fillDoctorSelect(specialtyId, keepDoctorId=""){
  const docs = DOCTORS.filter(d => d.specialtyId === specialtyId);
  $("bookingDoctor").innerHTML = specialtyId
    ? `<option value="">Select a doctor…</option>` + docs.map(d => `<option value="${d.id}">${esc(d.name)} — ${money(d.fee)}</option>`).join("")
    : `<option value="">Select a specialty first…</option>`;
  if (keepDoctorId) $("bookingDoctor").value = keepDoctorId;
  updateFeeNote(); renderSlots();
}
function updateFeeNote(){
  const doc = doctorById($("bookingDoctor").value);
  $("feeNote").textContent = doc
    ? `Consultation fee: ${money(doc.fee)} · ${doc.experience} yrs experience · ${doc.rating.toFixed(1)}★`
    : "";
}
function prefillBooking(doctorId){
  const doc = doctorById(doctorId); if (!doc) return;
  $("bookingSpecialty").value = doc.specialtyId;
  fillDoctorSelect(doc.specialtyId, doc.id);
  $("booking").scrollIntoView({behavior:"smooth"});
  $("patientName").focus({preventScroll:true});
}

/* Deterministic demo availability: a slot is "taken" based on a hash of
   doctor+date+time, plus any real booking saved on this device. */
function slotTimesFor(dateISO){
  const day = new Date(dateISO + "T12:00:00").getDay();
  const startHour = day === 5 ? 14 : 9;           // Friday opens 2 PM
  const times = [];
  for (let h = startHour; h < 21; h++) for (const m of [0,30]) {
    const hh12 = ((h + 11) % 12) + 1, ap = h < 12 ? "AM" : "PM";
    times.push({ value:`${String(h).padStart(2,"0")}:${String(m).padStart(2,"0")}`, label:`${hh12}:${String(m).padStart(2,"0")} ${ap}` });
  }
  return times;
}
function renderSlots(){
  const grid = $("slotGrid"), hint = $("slotHint");
  const doc = doctorById($("bookingDoctor").value), dateISO = $("bookingDate").value;
  state.selectedSlot = null; grid.innerHTML = "";
  if (!doc || !dateISO) { hint.textContent = "Select a doctor and date to see available times."; return; }
  const date = new Date(dateISO + "T12:00:00");
  if (!doc.days.includes(date.getDay())) {
    hint.textContent = `${doc.name} does not hold clinics on ${DAY_NAMES[date.getDay()]}s. Clinic days: ${doc.days.map(i=>DAY_NAMES[i]).join(", ")}.`;
    return;
  }
  const booked = new Set(loadAppointments().filter(a => a.doctorId === doc.id && a.date === dateISO).map(a => a.time));
  const now = new Date(), isToday = dateISO === todayISO();
  let available = 0;
  grid.innerHTML = slotTimesFor(dateISO).map(t => {
    const past = isToday && (Number(t.value.slice(0,2)) < now.getHours() ||
      (Number(t.value.slice(0,2)) === now.getHours() && Number(t.value.slice(3)) <= now.getMinutes()));
    const taken = booked.has(t.value) || hashCode(`${doc.id}|${dateISO}|${t.value}`) % 4 === 0;
    const disabled = past || taken;
    if (!disabled) available++;
    return `<button type="button" class="slot" data-slot="${t.value}" data-label="${t.label}" ${disabled?"disabled":""}
      aria-pressed="false" title="${booked.has(t.value)?"Booked by you":taken?"Already booked":past?"Time has passed":"Available"}">${t.label}</button>`;
  }).join("");
  hint.textContent = available
    ? `${available} time${available===1?"":"s"} available with ${doc.name} on ${fmtDate(dateISO)}. Greyed-out times are already booked.`
    : `No times left with ${doc.name} on ${fmtDate(dateISO)} — please try another date.`;
  grid.querySelectorAll("[data-slot]:not(:disabled)").forEach(btn =>
    btn.addEventListener("click", () => {
      grid.querySelectorAll(".slot").forEach(b => { b.classList.remove("selected"); b.setAttribute("aria-pressed","false"); });
      btn.classList.add("selected"); btn.setAttribute("aria-pressed","true");
      state.selectedSlot = { value: btn.dataset.slot, label: btn.dataset.label };
      hideFormError();
    }));
}

function showFormError(msg){ const el = $("formError"); el.textContent = msg; el.hidden = false; el.scrollIntoView({behavior:"smooth",block:"center"}); }
function hideFormError(){ $("formError").hidden = true; }

function initBooking(){
  fillSpecialtySelect(); fillDoctorSelect("");
  const dateInput = $("bookingDate");
  dateInput.min = todayISO(); dateInput.max = todayISO(60);
  $("bookingSpecialty").addEventListener("change", e => fillDoctorSelect(e.target.value));
  $("bookingDoctor").addEventListener("change", () => { updateFeeNote(); renderSlots(); });
  dateInput.addEventListener("change", renderSlots);
  $("confirmDismiss").addEventListener("click", () => { $("confirmation").hidden = true; });

  $("bookingForm").addEventListener("submit", e => {
    e.preventDefault(); hideFormError();
    const name = $("patientName").value.trim(), phone = $("patientPhone").value.trim();
    const specId = $("bookingSpecialty").value, doc = doctorById($("bookingDoctor").value);
    const dateISO = dateInput.value, reason = $("bookingReason").value.trim();
    if (name.length < 3) return showFormError("Please enter your full name (at least 3 characters).");
    if (!/^[+()\-.\s\d]{8,20}$/.test(phone) || phone.replace(/\D/g,"").length < 8)
      return showFormError("Please enter a valid phone number (at least 8 digits).");
    if (!specId) return showFormError("Please select a specialty.");
    if (!doc) return showFormError("Please select a doctor.");
    if (!dateISO) return showFormError("Please choose a preferred date.");
    if (dateISO < todayISO()) return showFormError("The date cannot be in the past — please choose today or later.");
    if (dateISO > todayISO(60)) return showFormError("Bookings open up to 60 days ahead — please choose an earlier date.");
    if (!state.selectedSlot) return showFormError("Please pick an available time slot.");

    const appt = {
      ref: "NC-" + hashCode(`${doc.id}|${dateISO}|${state.selectedSlot.value}|${phone}|${Date.now()}`).toString(36).toUpperCase().padStart(6,"0").slice(0,6),
      name, phone, specialtyId: specId, specialtyName: specialtyById(specId).name,
      doctorId: doc.id, doctorName: doc.name, date: dateISO,
      time: state.selectedSlot.value, timeLabel: state.selectedSlot.label,
      fee: doc.fee, reason, createdAt: new Date().toISOString()
    };
    const list = loadAppointments(); list.push(appt); saveAppointments(list);

    $("confirmRef").textContent = appt.ref;
    $("confirmDetails").innerHTML = [
      ["Patient", appt.name], ["Doctor", appt.doctorName], ["Specialty", appt.specialtyName],
      ["Date", fmtDate(appt.date)], ["Time", appt.timeLabel], ["Consultation fee", money(appt.fee)]
    ].map(([k,v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("");
    $("confirmation").hidden = false;
    $("confirmation").scrollIntoView({behavior:"smooth",block:"center"});
    renderMyAppointments(); renderSlots();   // booked slot now shows as taken
  });
}

/* ---------------- My appointments ---------------- */
function renderMyAppointments(){
  const list = loadAppointments().slice().sort((a,b) => (a.date+a.time).localeCompare(b.date+b.time));
  $("myApptEmpty").hidden = list.length > 0;
  $("apptList").innerHTML = list.map(a => `<li class="appt-item">
      <strong>${esc(a.doctorName)} · ${esc(a.specialtyName)}</strong>
      <span>${esc(fmtDate(a.date))} at ${esc(a.timeLabel)} · ${money(a.fee)}</span>
      <span>Patient: ${esc(a.name)} · Ref: ${esc(a.ref)}</span>
      ${a.reason ? `<span>Reason: ${esc(a.reason)}</span>` : ""}
      <button type="button" class="appt-cancel" data-cancel="${esc(a.ref)}">Cancel appointment</button>
    </li>`).join("");
  $("apptList").querySelectorAll("[data-cancel]").forEach(btn =>
    btn.addEventListener("click", () => {
      saveAppointments(loadAppointments().filter(a => a.ref !== btn.dataset.cancel));
      renderMyAppointments(); renderSlots();
    }));
}

/* ---------------- FAQ accordion ---------------- */
function initFaq(){
  document.querySelectorAll(".faq-item").forEach(item => {
    const btn = item.querySelector(".faq-q"), panel = item.querySelector(".faq-a");
    btn.addEventListener("click", () => {
      const willOpen = !item.classList.contains("open");
      document.querySelectorAll(".faq-item.open").forEach(other => {
        other.classList.remove("open");
        other.querySelector(".faq-q").setAttribute("aria-expanded","false");
        other.querySelector(".faq-a").style.maxHeight = "0px";
      });
      if (willOpen) {
        item.classList.add("open");
        btn.setAttribute("aria-expanded","true");
        panel.style.maxHeight = panel.scrollHeight + "px";
      }
    });
  });
}

/* ---------------- Init ---------------- */
document.addEventListener("DOMContentLoaded", () => {
  initNav(); initStats();
  renderSpecialties(); renderChips(); renderDoctors(); initDoctorControls();
  initBooking(); renderMyAppointments(); initFaq();
});
