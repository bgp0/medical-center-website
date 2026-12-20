# NovaCare Medical Center

A responsive multi-specialty medical center website with a searchable doctor directory, specialty filtering and online appointment booking. Built with HTML, CSS and vanilla JavaScript — no frameworks, no build step, no external dependencies.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-0d9488?style=flat)](https://bgp0.github.io/medical-center-website/)

![NovaCare Medical Center homepage](screenshot.png)

> **Demo disclaimer:** NovaCare Medical Center is a fictional brand created for a front-end demonstration. The doctors, consultation fees, insurers, address and phone number are invented, appointments are stored only in your own browser, and nothing on the site is medical advice. In an emergency, contact your local emergency services.

## Overview

NovaCare is a single-page website for a fictional multi-specialty medical center. It solves a common front-end problem for clinics and hospitals: helping a patient answer three questions quickly — *which department do I need, which doctor should I see, and when can I book?* — without phoning reception.

The page presents 12 specialties (internal medicine, pediatrics, cardiology, dermatology, orthopedics, ENT, ophthalmology, gynecology & obstetrics, dentistry, neurology, physiotherapy and family medicine), a directory of 48 fictional doctors with transparent consultation fees, and a complete booking flow that ends in an on-screen confirmation with a booking reference. It is aimed at patients comparing doctors by specialty, rating, experience and fee, and at developers who want a clean, dependency-free reference for directory filtering and appointment-booking UI patterns.

## Features

- **Hero with opening hours** — Saturday–Thursday and Friday hours, 24-hour emergency desk, and animated count-up statistics (specialties, doctors, patient visits, years) triggered when they scroll into view.
- **12 specialty departments** — each card has a custom inline-SVG icon, a plain-language description and a live doctor count; clicking a card filters the directory below and scrolls to it.
- **Doctor directory (48 doctors, 4 per specialty)** — every profile shows title, years of experience, languages, clinic days, star rating with review count, and consultation fee in EGP.
- **Search, filter and sort** — live search by doctor name, specialty or title; specialty filter chips kept in sync with the specialty cards; sorting by rating, fee (low→high / high→low), experience or name; live result count and an empty state.
- **One-click booking from a doctor card** — the *Book* button pre-fills the specialty and doctor in the booking form and scrolls to it.
- **Cascading booking form** — choosing a specialty populates only that specialty's doctors (with fees), and a fee note summarises the selected doctor's fee, experience and rating.
- **Realistic time-slot grid** — 30-minute slots generated from the center's opening hours (9:00 AM–9:00 PM, Fridays from 2:00 PM), respecting each doctor's clinic days, disabling past times for today, deterministically marking some slots as already booked, and blocking slots you have booked yourself on the same device.
- **Form validation** — name length, phone format, required specialty/doctor/date/slot, and a booking window of today to 60 days ahead, with inline error messages.
- **Booking confirmation** — generates a booking reference (e.g. `NC-8K2QX4`) and a summary card with patient, doctor, specialty, date, time and fee.
- **My appointments** — bookings persist in `localStorage`, are listed next to the form in date order, survive page reloads, and can be cancelled, which frees the slot again.
- **Services & facilities** — laboratory, imaging & X-ray, health screening, physiotherapy gym, in-house pharmacy and family medicine.
- **Insurance section** — six fictional insurance partners with their billing arrangements, plus a note for self-paying patients.
- **FAQ accordion** — single-open accordion with smooth height animation and proper `aria-expanded` state.
- **Contact section** — address, phone, email, hours and a hand-drawn inline-SVG map illustration (no external map tiles or images).
- **Responsive, accessible layout** — sticky header with a mobile hamburger menu, grids that collapse gracefully, semantic landmarks, labelled controls, `aria-pressed` toggle states, an `aria-live` result count, and visible focus rings.
- **Zero external dependencies** — no CDN, no fonts, no images, no libraries; every icon and illustration is inline SVG and doctor avatars are CSS gradient initial badges, so the page works fully offline.

## Demo

**Live site:** https://bgp0.github.io/medical-center-website/

Try it: click a specialty card → sort the doctors by fee → press *Book* on a doctor → pick a date on one of their clinic days → choose a time slot → confirm, then reload the page and find the booking under *My appointments*.

## Tech Stack & How It Was Built

| Layer | Choice |
|---|---|
| Markup | Semantic HTML5 (`header`, `main`, `section`, `article`, `fieldset`, `dl`) |
| Styling | Hand-written CSS3 — custom properties, Grid, Flexbox, `clamp()` fluid type, two breakpoints (900px, 560px) |
| Behaviour | Vanilla JavaScript (ES2020), one file, no modules or bundler |
| Persistence | Browser `localStorage` |
| Hosting | GitHub Pages (static, `main` branch root) |

### Architecture

The site is deliberately a classic three-file static app. `index.html` contains the static content (hero, services, insurance, FAQ, contact) and empty mount points; everything data-driven — specialty cards, filter chips, doctor cards, booking selects, time slots and the appointments list — is rendered by `js/main.js` from two data structures:

- `SPECIALTIES` — 12 objects with `id`, `name`, `icon` (key into an inline-SVG icon set) and `desc`.
- `DOCTOR_ROWS` — compact per-specialty tuples `[name, title, experience, rating, reviews, fee, languages, clinicDays]`, expanded at load into 48 doctor objects with stable ids such as `cardiology-2`. Keeping the raw data as tuples makes the directory easy to edit without repeating keys 48 times.

A single `state` object (`specialty`, `query`, `sort`, `selectedSlot`) drives the directory; every control change re-renders from that state, so the specialty cards, filter chips and doctor grid can never disagree.

### Key functions

- `renderSpecialties()` / `renderChips()` / `setSpecialtyFilter(id)` — render both filter UIs and keep their active states in sync.
- `filteredDoctors()` / `renderDoctors()` — apply specialty + search filters, sort with a comparator map, and render doctor cards (gradient initial avatars, ratings, fees, *Book* buttons).
- `fillDoctorSelect(specialtyId)` — the specialty→doctor cascade, including the fee note.
- `slotTimesFor(dateISO)` / `renderSlots()` — generate the day's 30-minute slots from opening hours (later start on Fridays), then disable slots that are in the past, fall on a doctor's day off, are already booked by the visitor, or are marked taken by a deterministic hash of `doctorId|date|time`. The hash makes "booked" slots stable across reloads and identical for every visitor without needing a server — an honest simulation, clearly a demo behaviour.
- Booking submit handler — validates all fields, creates the appointment with a generated reference, saves it, renders the confirmation and re-renders the slot grid so the booked slot immediately shows as taken.
- `renderMyAppointments()` — lists saved bookings sorted by date/time with per-item cancel buttons.
- `initStats()` — `IntersectionObserver`-triggered count-up animation with eased timing and `k+` formatting for large numbers.
- `initFaq()` / `initNav()` — single-open accordion and the mobile navigation toggle.

### localStorage schema

Bookings are stored under one key, `novacare_appointments_v1`, as a JSON array. Each appointment object looks like:

```json
{
  "ref": "NC-8K2QX4",
  "name": "Sara Ahmed",
  "phone": "+20 100 123 4567",
  "specialtyId": "cardiology",
  "specialtyName": "Cardiology",
  "doctorId": "cardiology-2",
  "doctorName": "Dr. Mona Abdel Rahman",
  "date": "2026-12-24",
  "time": "10:30",
  "timeLabel": "10:30 AM",
  "fee": 750,
  "reason": "Annual heart check-up",
  "createdAt": "2026-12-20T17:00:00.000Z"
}
```

Reads are wrapped in `try/catch` and shape-checked, so corrupted or unavailable storage degrades to an empty list instead of breaking the page. All user-entered text is HTML-escaped before rendering.

### Design decisions

- **No backend, on purpose.** A real clinic needs a server for shared availability and patient records; faking one would be dishonest. Instead, availability is simulated deterministically and the visitor's own bookings genuinely persist locally — and the page says so in the demo bar, the form note and the FAQ.
- **Fees on every profile.** Transparent pricing is the single most useful thing a directory can show, so the fee is visible on the card, in the doctor select and in the confirmation.
- **Inline SVG everywhere.** Icons, the logo and the map are hand-written SVG, and avatars are initial badges — the whole site is three text files with nothing to hotlink, break or track the visitor.
- **Accessibility as part of the build, not an afterthought.** Toggle buttons expose `aria-pressed`, the accordion and mobile nav expose `aria-expanded`, the result count is an `aria-live` region, every form control is labelled, and focus states use a visible teal ring.

### Responsive approach

Fluid typography via `clamp()`, `auto-fill`/`minmax` grids for specialties, doctors, services and insurers, a two-column booking layout (form + confirmation/appointments sidebar) that stacks under 900px, form rows that stack under 560px, and a hamburger navigation on small screens.

## Project Structure

```
medical-center-website/
├── index.html        # Page structure and static content (hero, services, insurance, FAQ, contact)
├── css/
│   └── style.css     # All styling: design tokens, layout, components, responsive breakpoints
├── js/
│   └── main.js       # Data (12 specialties, 48 doctors), rendering, filtering/sorting,
│                     # booking flow, slot availability, localStorage, FAQ, stats, mobile nav
├── screenshot.png    # Homepage screenshot used in this README
└── README.md
```

## Getting Started

No installation or build step is required.

1. Clone the repository:
   ```bash
   git clone https://github.com/bgp0/medical-center-website.git
   cd medical-center-website
   ```
2. Open `index.html` directly in a browser, **or** serve it locally (recommended, so `localStorage` behaves exactly as in production):
   ```bash
   python3 -m http.server 8000
   # then visit http://localhost:8000
   ```

## Usage Guide

**Finding a doctor**
1. Browse the 12 specialty cards, or use the filter chips above the directory.
2. Type in the search box to match a doctor's name, specialty or title.
3. Sort by rating, consultation fee, experience or name. Each card shows clinic days, so you can see at a glance when a doctor is available.

**Booking an appointment**
1. Press *Book* on a doctor card (specialty and doctor are pre-filled), or scroll to the booking form and choose a specialty first, then a doctor.
2. Enter your name and phone number.
3. Pick a date within the next 60 days. If the doctor does not hold clinics that weekday, the form tells you their clinic days instead of showing slots.
4. Choose an available time slot (greyed-out, struck-through times are already booked) and optionally add a reason for the visit.
5. Press **Confirm booking**. You get a confirmation card with your booking reference, and the appointment appears under **My appointments**, where it can be cancelled at any time. Bookings are saved on your device only and are never transmitted.

## Roadmap

- Doctor profile detail view (modal or dedicated section) with biography and services per doctor.
- Reschedule action alongside cancel, reusing the slot grid.
- Arabic (RTL) language toggle, given the center's patient base.
- Print-friendly appointment slip from the confirmation card.
- If this were connected to a real backend: server-side availability, SMS/email reminders, insurance eligibility checks and a patient account area — all explicitly out of scope for this static demo.

## License

Released under the [MIT License](https://opensource.org/licenses/MIT) — free to use, copy and adapt.

**Fictional demo data:** NovaCare Medical Center, its 48 doctors, fees, insurers, address and phone number are invented for demonstration. This project does not provide medical advice and must not be used for real medical decisions.
