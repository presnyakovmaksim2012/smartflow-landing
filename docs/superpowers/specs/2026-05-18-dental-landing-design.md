# Dental Clinic Landing Page — Design Spec
**Date:** 2026-05-18  
**Project:** SmartFlow / Стоматология "Зубчики"

---

## Overview

A single-page landing site for dental clinic "Зубчики". Built with Next.js 14 (App Router), Tailwind CSS, and Framer Motion. Three sections: Hero with parallax, Services grid, Booking form.

---

## Visual Style

- **Palette:** Fresh/natural green family
  - Hero: dark green gradient (`#052e16` → `#166534`), white text
  - Services: light green background (`#f0fdf4`), dark text
  - Booking form: white background
- **Accent color:** `#22c55e` (Tailwind `green-500`) for buttons and highlights
- **Typography:** System/Geist fonts via Next.js defaults; hero headline bold 700–800 weight
- **Tone:** Family-friendly, welcoming, trustworthy

---

## Architecture

```
C:\Projects\SmartFlow\
  app/
    page.tsx            ← root page, assembles all sections
    layout.tsx          ← metadata, fonts, global wrapper
    globals.css         ← Tailwind base styles
  components/
    HeroSection.tsx     ← parallax hero (client component)
    ServicesSection.tsx ← services grid (server component)
    BookingForm.tsx     ← appointment form (client component)
```

**Stack:** Next.js 14 + Tailwind CSS + Framer Motion

---

## Components

### HeroSection (`"use client"`)

- Full-viewport height (`min-h-screen`)
- Background: dark green radial/linear gradient
- Parallax via Framer Motion `useScroll` + `useTransform`:
  - Layer 1 (large circle): moves up 80px on scroll
  - Layer 2 (small circle): moves up 40px on scroll
  - Text block: moves up 30px on scroll (subtle depth)
- Fixed navbar at top: logo "🦷 Зубчики" left, "Записаться" button right (smooth-scroll anchor `#booking`)
- Center content:
  - Headline: "Ваша улыбка — наша забота"
  - Subheadline: "Стоматология нового поколения"
  - CTA button: "Записаться онлайн" → scrolls to `#booking`

### ServicesSection (server component)

- Background: `bg-green-50`
- Section heading: "Наши услуги"
- 3×2 grid of service cards (responsive: 1 col mobile, 2 col tablet, 3 col desktop)
- Services list:
  | Icon | Name | Short description |
  |------|------|-------------------|
  | 🦷 | Лечение кариеса | Безболезненное лечение современными материалами |
  | ✨ | Отбеливание | Профессиональное отбеливание на несколько тонов |
  | 🔩 | Имплантация | Восстановление зубов с гарантией |
  | 😁 | Брекеты | Коррекция прикуса и выравнивание зубов |
  | 👶 | Детская стоматология | Бережный подход к маленьким пациентам |
  | 🫧 | Чистка зубов | Профессиональная гигиена и ультразвуковая чистка |
- Card hover: shadow lift (`hover:shadow-lg hover:-translate-y-1 transition`)

### BookingForm (`"use client"`, id="booking")

- White section, centered card
- Section heading: "Записаться на приём"
- Fields:
  - Имя (text input, required)
  - Телефон (tel input, required)
- Submit button: "Записаться" (green, full-width)
- On submit: client-side validation (non-empty), show inline success message "Спасибо! Мы свяжемся с вами в ближайшее время."
- No backend integration — form state managed with `useState`

---

## Data Flow

- All content (services list, clinic name, copy) is static — defined as constants inside components
- No external API calls, no database
- Form submission is client-side only (logs to console + shows success state)

---

## Responsive Behavior

- Mobile-first with Tailwind breakpoints
- Hero: full-screen on all devices, parallax disabled on mobile (reduced motion)
- Services: 1 col → 2 col (sm) → 3 col (md)
- Form: full-width on mobile, max-w-md centered on desktop

---

## Constraints & Decisions

- Parallax uses `framer-motion` (not CSS `background-attachment: fixed`) for cross-browser reliability and React integration
- `"use client"` only on components that need browser APIs (Hero parallax, BookingForm state)
- No external UI library — pure Tailwind
- `.superpowers/` added to `.gitignore`
