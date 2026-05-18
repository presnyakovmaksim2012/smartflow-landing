# Dental Clinic Landing Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a single-page dental clinic landing site for "Зубчики" with Hero (parallax), Services grid, and Booking form.

**Architecture:** Three client/server React components assembled in a single Next.js App Router page. Parallax via Framer Motion `useScroll`/`useTransform`. All content is static. Form is client-only with `useState`.

**Tech Stack:** Next.js 14 (App Router), Tailwind CSS, Framer Motion 11

---

## File Map

| File | Action | Responsibility |
|------|--------|----------------|
| `app/layout.tsx` | Create | HTML shell, metadata, Geist font |
| `app/globals.css` | Create | Tailwind directives, `scroll-behavior: smooth` |
| `app/page.tsx` | Create | Assembles HeroSection + ServicesSection + BookingForm |
| `components/HeroSection.tsx` | Create | Full-screen parallax hero, navbar, CTA |
| `components/ServicesSection.tsx` | Create | 3×2 services card grid |
| `components/BookingForm.tsx` | Create | Name + phone form with success state |
| `.gitignore` | Create | Node, Next.js, .superpowers exclusions |

---

## Task 1: Initialize Next.js Project

**Files:**
- Create: project root scaffolded by `create-next-app`
- Create: `.gitignore`

- [ ] **Step 1: Scaffold the project**

Run in `C:\Projects\SmartFlow`:
```powershell
npx create-next-app@14 . --typescript --tailwind --eslint --app --no-src-dir --import-alias "@/*"
```
When prompted interactively, accept all defaults. This creates `app/`, `components/` (empty), `public/`, `package.json`, `tsconfig.json`, `tailwind.config.ts`, `postcss.config.js`.

- [ ] **Step 2: Install Framer Motion**

```powershell
npm install framer-motion
```

Expected: `framer-motion` appears in `package.json` dependencies.

- [ ] **Step 3: Add `.superpowers/` to .gitignore**

Open `.gitignore` (created by create-next-app) and append at the bottom:
```
# Brainstorming sessions
.superpowers/
```

- [ ] **Step 4: Initialize git and commit**

```powershell
git init
git add .gitignore package.json package-lock.json tsconfig.json tailwind.config.ts postcss.config.js next.config.ts
git commit -m "chore: initialize Next.js 14 project with Tailwind and Framer Motion"
```

---

## Task 2: Configure Layout and Global Styles

**Files:**
- Modify: `app/layout.tsx`
- Modify: `app/globals.css`

- [ ] **Step 1: Replace `app/globals.css`**

Replace the entire file contents with:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

html {
  scroll-behavior: smooth;
}
```

- [ ] **Step 2: Replace `app/layout.tsx`**

Replace the entire file contents with:
```tsx
import type { Metadata } from 'next'
import { Geist } from 'next/font/google'
import './globals.css'

const geist = Geist({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Зубчики — Стоматология',
  description: 'Современная семейная стоматология. Запишитесь онлайн.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body className={geist.className}>{children}</body>
    </html>
  )
}
```

- [ ] **Step 3: Verify dev server starts**

```powershell
npm run dev
```

Open `http://localhost:3000` — should show the default Next.js page with no errors in the terminal. Press Ctrl+C to stop.

- [ ] **Step 4: Commit**

```powershell
git add app/layout.tsx app/globals.css
git commit -m "feat: configure layout, metadata, and global styles"
```

---

## Task 3: Build HeroSection Component

**Files:**
- Create: `components/HeroSection.tsx`

- [ ] **Step 1: Create `components/HeroSection.tsx`**

```tsx
'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export default function HeroSection() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })

  const circle1Y = useTransform(scrollYProgress, [0, 1], [0, -80])
  const circle2Y = useTransform(scrollYProgress, [0, 1], [0, -40])
  const textY = useTransform(scrollYProgress, [0, 1], [0, -30])

  const scrollToBooking = () => {
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      ref={ref}
      className="relative min-h-screen overflow-hidden flex flex-col"
      style={{ background: 'linear-gradient(135deg, #052e16 0%, #14532d 50%, #166534 100%)' }}
    >
      {/* Parallax decorative circles */}
      <motion.div
        style={{ y: circle1Y }}
        className="absolute -right-24 -top-24 w-96 h-96 rounded-full pointer-events-none"
        aria-hidden
        css={{ background: 'rgba(255,255,255,0.04)' }}
      />
      <motion.div
        style={{ y: circle2Y }}
        className="absolute -left-16 bottom-16 w-64 h-64 rounded-full pointer-events-none"
        aria-hidden
        css={{ background: 'rgba(255,255,255,0.03)' }}
      />

      {/* Navbar */}
      <nav className="relative z-10 flex items-center justify-between px-6 py-5 md:px-12">
        <span className="text-white font-bold text-xl tracking-wide">🦷 Зубчики</span>
        <button
          onClick={scrollToBooking}
          className="bg-green-500 hover:bg-green-400 text-white text-sm font-semibold px-5 py-2 rounded-full transition-colors"
        >
          Записаться
        </button>
      </nav>

      {/* Hero content */}
      <motion.div
        style={{ y: textY }}
        className="relative z-10 flex flex-col items-center justify-center flex-1 text-center px-6"
      >
        <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-4">
          Ваша улыбка —<br />наша забота
        </h1>
        <p className="text-green-200 text-lg md:text-xl mb-8">
          Стоматология нового поколения
        </p>
        <button
          onClick={scrollToBooking}
          className="bg-green-500 hover:bg-green-400 text-white font-bold px-8 py-3 rounded-full text-lg transition-colors shadow-lg"
        >
          Записаться онлайн
        </button>
      </motion.div>
    </section>
  )
}
```

> **Note on inline styles:** Framer Motion's `motion.div` doesn't accept a `css` prop — use `style` instead. Fix the two decorative circles:

Replace the two `<motion.div>` decorative circles with:
```tsx
<motion.div
  style={{ y: circle1Y, background: 'rgba(255,255,255,0.04)' }}
  className="absolute -right-24 -top-24 w-96 h-96 rounded-full pointer-events-none"
  aria-hidden="true"
/>
<motion.div
  style={{ y: circle2Y, background: 'rgba(255,255,255,0.03)' }}
  className="absolute -left-16 bottom-16 w-64 h-64 rounded-full pointer-events-none"
  aria-hidden="true"
/>
```

The final `components/HeroSection.tsx` with the fix applied:
```tsx
'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export default function HeroSection() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })

  const circle1Y = useTransform(scrollYProgress, [0, 1], [0, -80])
  const circle2Y = useTransform(scrollYProgress, [0, 1], [0, -40])
  const textY = useTransform(scrollYProgress, [0, 1], [0, -30])

  const scrollToBooking = () => {
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      ref={ref}
      className="relative min-h-screen overflow-hidden flex flex-col"
      style={{ background: 'linear-gradient(135deg, #052e16 0%, #14532d 50%, #166534 100%)' }}
    >
      <motion.div
        style={{ y: circle1Y, background: 'rgba(255,255,255,0.04)' }}
        className="absolute -right-24 -top-24 w-96 h-96 rounded-full pointer-events-none"
        aria-hidden="true"
      />
      <motion.div
        style={{ y: circle2Y, background: 'rgba(255,255,255,0.03)' }}
        className="absolute -left-16 bottom-16 w-64 h-64 rounded-full pointer-events-none"
        aria-hidden="true"
      />
      <nav className="relative z-10 flex items-center justify-between px-6 py-5 md:px-12">
        <span className="text-white font-bold text-xl tracking-wide">🦷 Зубчики</span>
        <button
          onClick={scrollToBooking}
          className="bg-green-500 hover:bg-green-400 text-white text-sm font-semibold px-5 py-2 rounded-full transition-colors"
        >
          Записаться
        </button>
      </nav>
      <motion.div
        style={{ y: textY }}
        className="relative z-10 flex flex-col items-center justify-center flex-1 text-center px-6"
      >
        <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-4">
          Ваша улыбка —<br />наша забота
        </h1>
        <p className="text-green-200 text-lg md:text-xl mb-8">
          Стоматология нового поколения
        </p>
        <button
          onClick={scrollToBooking}
          className="bg-green-500 hover:bg-green-400 text-white font-bold px-8 py-3 rounded-full text-lg transition-colors shadow-lg"
        >
          Записаться онлайн
        </button>
      </motion.div>
    </section>
  )
}
```

- [ ] **Step 2: Wire into page.tsx temporarily to test**

Replace `app/page.tsx` contents with:
```tsx
import HeroSection from '@/components/HeroSection'

export default function Home() {
  return (
    <main>
      <HeroSection />
    </main>
  )
}
```

- [ ] **Step 3: Start dev server and verify**

```powershell
npm run dev
```

Open `http://localhost:3000`. Verify:
- Dark green full-screen hero renders
- "🦷 Зубчики" logo and "Записаться" button in navbar
- "Ваша улыбка — наша забота" headline visible
- Scrolling on the page (add some spacer content to test if needed) shows parallax circles and text moving at different speeds

Stop server with Ctrl+C.

- [ ] **Step 4: Commit**

```powershell
git add components/HeroSection.tsx app/page.tsx
git commit -m "feat: add HeroSection with parallax scrolling"
```

---

## Task 4: Build ServicesSection Component

**Files:**
- Create: `components/ServicesSection.tsx`

- [ ] **Step 1: Create `components/ServicesSection.tsx`**

```tsx
const services = [
  { icon: '🦷', name: 'Лечение кариеса', description: 'Безболезненное лечение современными материалами' },
  { icon: '✨', name: 'Отбеливание', description: 'Профессиональное отбеливание на несколько тонов' },
  { icon: '🔩', name: 'Имплантация', description: 'Восстановление зубов с гарантией' },
  { icon: '😁', name: 'Брекеты', description: 'Коррекция прикуса и выравнивание зубов' },
  { icon: '👶', name: 'Детская стоматология', description: 'Бережный подход к маленьким пациентам' },
  { icon: '🫧', name: 'Чистка зубов', description: 'Профессиональная гигиена и ультразвуковая чистка' },
]

export default function ServicesSection() {
  return (
    <section className="bg-green-50 py-20 px-6 md:px-12">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-green-900 text-center mb-12">
          Наши услуги
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.name}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-200"
            >
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-lg font-semibold text-green-900 mb-2">{service.name}</h3>
              <p className="text-green-700 text-sm leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Add to page.tsx**

Replace `app/page.tsx` contents with:
```tsx
import HeroSection from '@/components/HeroSection'
import ServicesSection from '@/components/ServicesSection'

export default function Home() {
  return (
    <main>
      <HeroSection />
      <ServicesSection />
    </main>
  )
}
```

- [ ] **Step 3: Verify**

```powershell
npm run dev
```

Open `http://localhost:3000`. Scroll down past the hero. Verify:
- Green-50 background services section appears
- 6 cards in a 3-column grid (on desktop)
- Cards have emoji icons, names, and descriptions
- Hover over a card — it lifts slightly with a shadow

Stop with Ctrl+C.

- [ ] **Step 4: Commit**

```powershell
git add components/ServicesSection.tsx app/page.tsx
git commit -m "feat: add ServicesSection with 6 service cards"
```

---

## Task 5: Build BookingForm Component

**Files:**
- Create: `components/BookingForm.tsx`

- [ ] **Step 1: Create `components/BookingForm.tsx`**

```tsx
'use client'

import { useState } from 'react'

export default function BookingForm() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !phone.trim()) {
      setError('Пожалуйста, заполните все поля.')
      return
    }
    setError('')
    console.log('Booking submitted:', { name, phone })
    setSubmitted(true)
  }

  return (
    <section id="booking" className="bg-white py-20 px-6 md:px-12">
      <div className="max-w-md mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-green-900 text-center mb-10">
          Записаться на приём
        </h2>
        {submitted ? (
          <div className="text-center py-10">
            <div className="text-5xl mb-4">✅</div>
            <p className="text-green-700 text-lg font-medium">
              Спасибо! Мы свяжемся с вами в ближайшее время.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Ваше имя"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border border-green-200 rounded-xl px-4 py-3 text-green-900 placeholder-green-400 focus:outline-none focus:ring-2 focus:ring-green-400"
            />
            <input
              type="tel"
              placeholder="Номер телефона"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full border border-green-200 rounded-xl px-4 py-3 text-green-900 placeholder-green-400 focus:outline-none focus:ring-2 focus:ring-green-400"
            />
            {error && <p className="text-red-500 text-sm">{error}</p>}
            <button
              type="submit"
              className="w-full bg-green-500 hover:bg-green-400 text-white font-bold py-3 rounded-xl text-lg transition-colors"
            >
              Записаться
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Assemble final `app/page.tsx`**

Replace `app/page.tsx` contents with:
```tsx
import HeroSection from '@/components/HeroSection'
import ServicesSection from '@/components/ServicesSection'
import BookingForm from '@/components/BookingForm'

export default function Home() {
  return (
    <main>
      <HeroSection />
      <ServicesSection />
      <BookingForm />
    </main>
  )
}
```

- [ ] **Step 3: Full end-to-end verification**

```powershell
npm run dev
```

Open `http://localhost:3000`. Verify the full golden path:

1. Hero section: dark green full-screen, navbar visible, headline and CTA present
2. Click "Записаться онлайн" or "Записаться" in navbar → page smoothly scrolls to the form
3. Services section: 6 cards visible, hover effect works
4. Form: try submitting empty → error message appears
5. Fill in name + phone → click "Записаться" → success message "Спасибо! Мы свяжемся с вами..."
6. Resize browser to mobile width (375px) → hero stacks vertically, services show 1 column, form is full-width

Stop with Ctrl+C.

- [ ] **Step 4: Run TypeScript check**

```powershell
npx tsc --noEmit
```

Expected: no errors.

- [ ] **Step 5: Commit**

```powershell
git add components/BookingForm.tsx app/page.tsx
git commit -m "feat: add BookingForm with validation and success state"
```

---

## Task 6: Final Cleanup

**Files:**
- Modify: `app/page.tsx` (already final from Task 5)
- Delete: `app/page.tsx` default styles / `public/` placeholder SVGs if any

- [ ] **Step 1: Remove default Next.js page content (if any remains)**

Open `app/page.tsx`. Confirm it only contains the three import + `<main>` structure from Task 5. If the `create-next-app` scaffolded extra content, replace the entire file with:
```tsx
import HeroSection from '@/components/HeroSection'
import ServicesSection from '@/components/ServicesSection'
import BookingForm from '@/components/BookingForm'

export default function Home() {
  return (
    <main>
      <HeroSection />
      <ServicesSection />
      <BookingForm />
    </main>
  )
}
```

- [ ] **Step 2: Run production build to catch any build-time errors**

```powershell
npm run build
```

Expected: `✓ Compiled successfully` with no errors. If there are TypeScript or ESLint errors, fix them before continuing.

- [ ] **Step 3: Final commit**

```powershell
git add .
git commit -m "feat: complete dental clinic landing page for Зубчики"
```

---

## Self-Review Checklist

**Spec coverage:**
- ✅ Hero: dark green gradient, parallax (3 layers), navbar with logo + button, CTA → Tasks 3
- ✅ Parallax: `useScroll` + `useTransform`, circle1Y/circle2Y/textY — Task 3
- ✅ Services: 6 cards, 3×2 grid, responsive, hover effect — Task 4
- ✅ Form: name + phone, required validation, success message — Task 5
- ✅ Responsive: 1/2/3 col grid, mobile-first — Tasks 4–5
- ✅ `scroll-behavior: smooth` in globals.css — Task 2
- ✅ `.superpowers/` in `.gitignore` — Task 1
- ✅ `"use client"` on Hero and BookingForm only — Tasks 3, 5

**Placeholder scan:** No TBD/TODO found.

**Type consistency:** `scrollToBooking`, `handleSubmit`, `useScroll`/`useTransform` APIs used consistently across tasks.
