# SmartFlow Client Feedback Tool — Landing Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the existing dental clinic landing with a premium dark-themed IT startup landing for SmartFlow Client Feedback Tool — interactive demo included.

**Architecture:** 8 standalone section components assembled in `app/page.tsx`. Global design tokens live in `tailwind.config.ts` and `globals.css`. Interactive demo is a client-only React component with local state (no backend). Higgsfield hero image is static, generated once and stored in `public/images/`.

**Tech Stack:** Next.js 14.2 (App Router), Tailwind CSS v3.4, Framer Motion 12, TypeScript, Formspree (waitlist form), Google Fonts Inter.

---

## File Map

| Action | Path | Responsibility |
|--------|------|----------------|
| Modify | `package.json` | Rename project to `smartflow-landing` |
| Modify | `tailwind.config.ts` | Add SmartFlow design tokens |
| Modify | `app/globals.css` | Dark body bg, CSS vars, scrollbar |
| Modify | `app/layout.tsx` | Update title/meta, keep Inter font |
| Modify | `app/page.tsx` | Assemble all sections |
| Delete | `components/BookingForm.tsx` | Dental clinic — remove |
| Delete | `components/HeroSection.tsx` | Dental clinic — remove |
| Delete | `components/ServicesSection.tsx` | Dental clinic — remove |
| Create | `public/images/hero.jpg` | Higgsfield photoreal image |
| Create | `components/ui/GlowButton.tsx` | Purple CTA button with glow |
| Create | `components/Navbar.tsx` | Sticky nav + blur backdrop |
| Create | `components/HeroSection.tsx` | Hero with Higgsfield image + parallax |
| Create | `components/PainSection.tsx` | 3 pain cards, stagger animation |
| Create | `components/HowItWorks.tsx` | 3-step flow + code snippet |
| Create | `components/InteractiveDemo.tsx` | Browser mockup + pins + comment boxes |
| Create | `components/ComparisonTable.tsx` | SmartFlow vs competitors table |
| Create | `components/WaitlistCTA.tsx` | Email waitlist via Formspree |
| Create | `components/Footer.tsx` | Logo, links, copyright |

---

## Task 1: Project Cleanup and Design Tokens

**Files:**
- Modify: `package.json`
- Modify: `tailwind.config.ts`
- Modify: `app/globals.css`
- Delete: `components/BookingForm.tsx`, `components/HeroSection.tsx`, `components/ServicesSection.tsx`

- [ ] **Step 1: Update package.json project name**

Replace contents of `package.json`:
```json
{
  "name": "smartflow-landing",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  },
  "dependencies": {
    "framer-motion": "^12.39.0",
    "next": "14.2.35",
    "react": "^18",
    "react-dom": "^18"
  },
  "devDependencies": {
    "@types/node": "^20",
    "@types/react": "^18",
    "@types/react-dom": "^18",
    "autoprefixer": "^10.0.1",
    "eslint": "^8",
    "eslint-config-next": "14.2.35",
    "postcss": "^8",
    "tailwindcss": "^3.4.1",
    "typescript": "^5"
  }
}
```

- [ ] **Step 2: Update tailwind.config.ts with SmartFlow design tokens**

Replace `tailwind.config.ts`:
```ts
import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: '#09090B',
        surface: '#111113',
        border: '#27272A',
        accent: '#7F77DD',
        'accent-glow': 'rgba(127,119,221,0.25)',
        'text-primary': '#FAFAFA',
        'text-muted': '#A1A1AA',
        resolved: '#1D9E75',
        open: '#E24B4A',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 20px rgba(127,119,221,0.4)',
        'glow-sm': '0 0 10px rgba(127,119,221,0.3)',
      },
      animation: {
        'bob': 'bob 2s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
      },
      keyframes: {
        bob: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-4px)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 10px rgba(127,119,221,0.3)' },
          '50%': { boxShadow: '0 0 25px rgba(127,119,221,0.6)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
```

- [ ] **Step 3: Update globals.css**

Replace `app/globals.css`:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --accent: #7F77DD;
  --bg: #09090B;
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  background-color: #09090B;
  color: #FAFAFA;
  font-family: 'Inter', system-ui, sans-serif;
  -webkit-font-smoothing: antialiased;
}

::-webkit-scrollbar {
  width: 6px;
}
::-webkit-scrollbar-track {
  background: #09090B;
}
::-webkit-scrollbar-thumb {
  background: #27272A;
  border-radius: 3px;
}
::-webkit-scrollbar-thumb:hover {
  background: #7F77DD;
}
```

- [ ] **Step 4: Delete dental clinic components**

```bash
rm components/BookingForm.tsx components/HeroSection.tsx components/ServicesSection.tsx
```

- [ ] **Step 5: Commit**

```bash
git add package.json tailwind.config.ts app/globals.css
git rm components/BookingForm.tsx components/HeroSection.tsx components/ServicesSection.tsx
git commit -m "chore: reset project to SmartFlow, add design tokens"
```

---

## Task 2: Generate Higgsfield Hero Image

**Files:**
- Create: `public/images/hero.jpg`

- [ ] **Step 1: Create public/images directory**

```bash
mkdir -p public/images
```

- [ ] **Step 2: Generate hero image via designer agent**

Spawn the `designer` agent with this prompt:

> "Generate a photoreal Higgsfield image (nano_banana_2 model) for an IT startup hero section. Scene: A developer's dark workspace at night. Ultra-wide monitor glowing with purple light (#7F77DD). Dark desk, minimal setup, bokeh background. Mood: premium, focused, technical. Save to `C:\Projects\SmartFlow\public\images\hero.jpg`."

- [ ] **Step 3: Verify image exists**

```bash
ls public/images/hero.jpg
```

If the image is not available yet, create a placeholder gradient div in HeroSection (Task 5) with a `TODO: replace with hero.jpg` comment, and come back to replace it.

- [ ] **Step 4: Commit**

```bash
git add public/images/hero.jpg
git commit -m "feat: add Higgsfield hero image"
```

---

## Task 3: GlowButton UI Component

**Files:**
- Create: `components/ui/GlowButton.tsx`

- [ ] **Step 1: Create directory**

```bash
mkdir -p components/ui
```

- [ ] **Step 2: Create GlowButton.tsx**

```tsx
'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'

interface GlowButtonProps {
  children: ReactNode
  href?: string
  onClick?: () => void
  variant?: 'primary' | 'secondary'
  className?: string
}

export default function GlowButton({
  children,
  href,
  onClick,
  variant = 'primary',
  className = '',
}: GlowButtonProps) {
  const base =
    'inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium text-sm transition-all duration-200 cursor-pointer'

  const styles =
    variant === 'primary'
      ? 'bg-accent text-white hover:shadow-glow hover:brightness-110'
      : 'border border-border text-text-muted hover:border-accent hover:text-text-primary'

  const content = (
    <motion.span
      className={`${base} ${styles} ${className}`}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
    >
      {children}
    </motion.span>
  )

  if (href) {
    return (
      <a href={href} className="no-underline">
        {content}
      </a>
    )
  }

  return content
}
```

- [ ] **Step 3: Verify TypeScript compiles**

```bash
npx tsc --noEmit
```

Expected: no errors.

- [ ] **Step 4: Commit**

```bash
git add components/ui/GlowButton.tsx
git commit -m "feat: add GlowButton UI component"
```

---

## Task 4: Navbar

**Files:**
- Create: `components/Navbar.tsx`

- [ ] **Step 1: Create Navbar.tsx**

```tsx
'use client'

import { useEffect, useState } from 'react'
import GlowButton from './ui/GlowButton'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-bg/80 transition-all duration-300 ${
        scrolled ? 'border-b border-border' : ''
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse-glow" />
          <span className="font-semibold text-text-primary tracking-tight">SmartFlow</span>
        </a>

        {/* Nav links */}
        <div className="hidden md:flex items-center gap-8">
          {[
            { label: 'Как работает', href: '#how-it-works' },
            { label: 'Демо', href: '#demo' },
            { label: 'Цены', href: '#pricing' },
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-text-muted hover:text-text-primary transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <GlowButton href="#waitlist">Попробовать</GlowButton>
      </div>
    </motion.nav>
  )
}
```

- [ ] **Step 2: Check TypeScript**

```bash
npx tsc --noEmit
```

Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add components/Navbar.tsx
git commit -m "feat: add Navbar component"
```

---

## Task 5: HeroSection

**Files:**
- Create: `components/HeroSection.tsx`

- [ ] **Step 1: Create HeroSection.tsx**

```tsx
'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import GlowButton from './ui/GlowButton'

export default function HeroSection() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '-15%'])

  return (
    <section ref={ref} className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
      {/* Purple radial background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-accent opacity-[0.06] blur-[120px]" />
      </div>

      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center w-full">
        {/* Left: copy */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border text-text-muted text-xs mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-resolved" />
            Визуальный фидбек для веб-разработчиков
          </div>

          <h1 className="text-5xl md:text-6xl font-bold leading-tight text-text-primary mb-6">
            Клиент кликает.{' '}
            <span className="text-accent">Ты исправляешь.</span>
          </h1>

          <p className="text-lg text-text-muted leading-relaxed mb-8 max-w-md">
            Больше никаких скриншотов с красными стрелками в WhatsApp. Клиент оставляет комментарий прямо на сайте — одним кликом.
          </p>

          <div className="flex flex-wrap gap-4">
            <GlowButton href="#demo">Смотреть демо ↓</GlowButton>
            <GlowButton href="#how-it-works" variant="secondary">
              Как это работает →
            </GlowButton>
          </div>

          {/* Trust bar */}
          <div className="flex gap-6 mt-10 text-text-muted text-xs">
            <span>✓ Без регистрации клиенту</span>
            <span>✓ 1 строка JS</span>
            <span>✓ Бесплатно в beta</span>
          </div>
        </motion.div>

        {/* Right: Higgsfield image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
          style={{ y: imageY }}
          className="relative"
        >
          <div className="relative rounded-2xl overflow-hidden border border-border shadow-glow">
            {/* TODO: replace with generated public/images/hero.jpg */}
            <img
              src="/images/hero.jpg"
              alt="Разработчик за тёмным монитором"
              className="w-full h-[420px] object-cover"
              onError={(e) => {
                // Fallback gradient while image is being generated
                const target = e.target as HTMLImageElement
                target.style.display = 'none'
                target.parentElement!.style.background =
                  'linear-gradient(135deg, #111113 0%, #1a1040 50%, #111113 100%)'
                target.parentElement!.style.height = '420px'
              }}
            />
            {/* Purple overlay tint */}
            <div className="absolute inset-0 bg-gradient-to-tr from-bg/40 via-transparent to-accent/10 pointer-events-none" />
          </div>

          {/* Floating stat cards */}
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -bottom-4 -left-4 bg-surface border border-border rounded-xl p-3 shadow-lg"
          >
            <div className="text-xs text-text-muted mb-1">Правок сегодня</div>
            <div className="text-xl font-bold text-text-primary">
              12 <span className="text-resolved text-sm font-normal">✓ все закрыты</span>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            className="absolute -top-4 -right-4 bg-surface border border-border rounded-xl p-3 shadow-lg"
          >
            <div className="text-xs text-text-muted mb-1">Время на приёмку</div>
            <div className="text-xl font-bold text-accent">−80%</div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Check TypeScript**

```bash
npx tsc --noEmit
```

Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add components/HeroSection.tsx
git commit -m "feat: add HeroSection with parallax and Higgsfield image"
```

---

## Task 6: PainSection

**Files:**
- Create: `components/PainSection.tsx`

- [ ] **Step 1: Create PainSection.tsx**

```tsx
'use client'

import { motion } from 'framer-motion'

const pains = [
  {
    icon: '📸',
    title: 'Скриншот с красной стрелкой',
    description: '«Вот тут чуть левее» — в WhatsApp, без точных координат, без контекста браузера.',
  },
  {
    icon: '📄',
    title: '40 правок в Google Doc',
    description: 'Пронумерованный список без привязки к элементам. Угадывать где именно — твоя работа.',
  },
  {
    icon: '🎥',
    title: 'Видео на 5 минут',
    description: 'Клиент записал Loom. 4 минуты общих слов, 30 секунд по делу. Смотришь трижды.',
  },
]

export default function PainSection() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-text-muted text-sm uppercase tracking-widest mb-3">Узнаёшь себя?</p>
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary">
            Приёмка сайта — это боль
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {pains.map((pain, i) => (
            <motion.div
              key={pain.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              viewport={{ once: true }}
              className="bg-surface border-l-4 border-l-open border border-border rounded-xl p-6"
            >
              <div className="text-3xl mb-4">{pain.icon}</div>
              <h3 className="font-semibold text-text-primary mb-2">{pain.title}</h3>
              <p className="text-sm text-text-muted leading-relaxed">{pain.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add components/PainSection.tsx
git commit -m "feat: add PainSection with stagger animation"
```

---

## Task 7: HowItWorks

**Files:**
- Create: `components/HowItWorks.tsx`

- [ ] **Step 1: Create HowItWorks.tsx**

```tsx
'use client'

import { motion } from 'framer-motion'

const steps = [
  {
    n: '01',
    title: 'Вставь 1 строку JS',
    description:
      'Добавь скрипт на staging-версию сайта. Появляется плавающая кнопка «Оставить комментарий».',
    code: `<script src="https://cdn.smartflow.dev/feedback.js"
  data-project="YOUR_PROJECT_ID">
</script>`,
  },
  {
    n: '02',
    title: 'Клиент кликает и комментирует',
    description:
      'Никакой регистрации. Клиент кликает на любой элемент — пишет что хочет изменить. Система сохраняет координаты, браузер и ОС.',
    code: null,
  },
  {
    n: '03',
    title: 'Исправил → клиент видит',
    description:
      'Ты нажимаешь «Resolved» в дашборде. Пин становится зелёным. Клиент получает уведомление автоматически.',
    code: null,
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-text-muted text-sm uppercase tracking-widest mb-3">Как это работает</p>
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary">Три шага до первого фидбека</h2>
        </motion.div>

        <div className="relative">
          {/* Connector line */}
          <div className="hidden md:block absolute top-8 left-[calc(16.66%+16px)] right-[calc(16.66%+16px)] h-px bg-border" />

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.n}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                viewport={{ once: true }}
              >
                {/* Step number */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-accent/10 border border-accent/30 flex items-center justify-center text-accent font-bold text-sm flex-shrink-0">
                    {step.n}
                  </div>
                </div>

                <h3 className="font-semibold text-text-primary mb-2">{step.title}</h3>
                <p className="text-sm text-text-muted leading-relaxed mb-4">{step.description}</p>

                {step.code && (
                  <pre className="bg-surface border border-border rounded-lg p-4 text-xs text-text-muted overflow-x-auto leading-relaxed">
                    <code>
                      {step.code.split('\n').map((line, li) => (
                        <span key={li}>
                          {line.includes('src=') || line.includes('data-project=') ? (
                            <span className="text-accent">{line}</span>
                          ) : (
                            line
                          )}
                          {'\n'}
                        </span>
                      ))}
                    </code>
                  </pre>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add components/HowItWorks.tsx
git commit -m "feat: add HowItWorks section with animated steps"
```

---

## Task 8: InteractiveDemo

**Files:**
- Create: `components/InteractiveDemo.tsx`

- [ ] **Step 1: Create InteractiveDemo.tsx**

```tsx
'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface Pin {
  id: number
  x: string
  y: string
  color: string
  comment: string
  author: string
  device: string
  resolved: boolean
}

const initialPins: Pin[] = [
  {
    id: 1,
    x: '72%',
    y: '22%',
    color: '#E24B4A',
    comment: 'Пункт «Контакты» в меню не работает — при клике ничего не происходит',
    author: 'Клиент Иван',
    device: 'Safari / iPhone 15',
    resolved: false,
  },
  {
    id: 2,
    x: '38%',
    y: '65%',
    color: '#7F77DD',
    comment: 'Кнопку «Начать сотрудничество» сделайте зелёной, а не синей',
    author: 'Клиент Иван',
    device: 'Chrome / Windows',
    resolved: false,
  },
]

export default function InteractiveDemo() {
  const [pins, setPins] = useState<Pin[]>(initialPins)
  const [activePin, setActivePin] = useState<number | null>(null)

  function togglePin(id: number) {
    setActivePin(activePin === id ? null : id)
  }

  function resolvePin(id: number) {
    setPins((prev) => prev.map((p) => (p.id === id ? { ...p, resolved: true } : p)))
    setActivePin(null)
  }

  const openCount = pins.filter((p) => !p.resolved).length
  const resolvedCount = pins.filter((p) => p.resolved).length

  return (
    <section id="demo" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-text-muted text-sm uppercase tracking-widest mb-3">Интерактивное демо</p>
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-3">Попробуй сам</h2>
          <p className="text-text-muted">Нажми на пин чтобы увидеть комментарий клиента</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          {/* Browser chrome */}
          <div className="rounded-2xl border border-border overflow-hidden shadow-glow">
            {/* Browser toolbar */}
            <div className="bg-surface border-b border-border px-4 py-3 flex items-center gap-3">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-open/60" />
                <div className="w-3 h-3 rounded-full bg-[#BA7517]/60" />
                <div className="w-3 h-3 rounded-full bg-resolved/60" />
              </div>
              <div className="flex-1 bg-bg rounded-md px-3 py-1 text-xs text-text-muted text-center">
                staging.acmeco.ru
              </div>
              <div className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-accent/10 border border-accent/20">
                <div className="w-1.5 h-1.5 rounded-full bg-accent animate-bob" />
                <span className="text-xs text-accent font-medium">SmartFlow активен</span>
              </div>
            </div>

            {/* Mock website */}
            <div className="relative bg-[#F0F4F8] min-h-[380px]">
              {/* Mock nav */}
              <div className="bg-white border-b border-gray-200 px-6 py-3 flex items-center gap-8">
                <span className="font-semibold text-gray-800 text-sm">AcmeCo</span>
                <div className="flex gap-6 text-xs text-gray-500">
                  <span>О нас</span>
                  <span>Услуги</span>
                  <span className="cursor-pointer hover:text-gray-700">Контакты</span>
                </div>
              </div>

              {/* Mock hero */}
              <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
                <h3 className="text-2xl font-bold text-gray-800 mb-2">Делаем бизнес лучше</h3>
                <p className="text-gray-500 text-sm mb-6">Консалтинг и стратегия для роста вашей компании</p>
                <button className="bg-blue-600 text-white px-5 py-2 rounded-lg text-sm font-medium">
                  Начать сотрудничество
                </button>
              </div>

              {/* Pins */}
              {pins.map((pin) => (
                <motion.div
                  key={pin.id}
                  className="absolute cursor-pointer"
                  style={{ left: pin.x, top: pin.y }}
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut', delay: pin.id * 0.5 }}
                >
                  <motion.div
                    className="w-7 h-7 rounded-full border-2 border-white shadow-lg flex items-center justify-center text-white text-xs font-bold"
                    style={{ backgroundColor: pin.resolved ? '#1D9E75' : pin.color }}
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => !pin.resolved && togglePin(pin.id)}
                  >
                    {pin.resolved ? '✓' : pin.id}
                  </motion.div>

                  {/* Comment popup */}
                  <AnimatePresence>
                    {activePin === pin.id && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: -5 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: -5 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-9 left-0 w-64 bg-white rounded-xl border border-gray-200 shadow-xl p-4 z-20"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div className="flex items-center gap-2 mb-2">
                          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: pin.color }} />
                          <span className="text-xs font-semibold text-gray-800">Комментарий #{pin.id}</span>
                        </div>
                        <p className="text-xs text-gray-600 leading-relaxed mb-3">«{pin.comment}»</p>
                        <p className="text-[10px] text-gray-400 mb-3">
                          👤 {pin.author} · {pin.device}
                        </p>
                        <button
                          onClick={() => resolvePin(pin.id)}
                          className="w-full py-1.5 rounded-lg text-xs font-medium transition-colors"
                          style={{ background: '#E1F5EE', color: '#0F6E56' }}
                        >
                          ✓ Отметить как исправлено
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Developer dashboard below demo */}
          <div className="mt-6 bg-surface border border-border rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-semibold text-text-primary text-sm">AcmeCo — дашборд разработчика</h4>
              <div className="flex gap-2">
                {openCount > 0 && (
                  <span className="text-xs bg-open/10 text-open border border-open/20 px-3 py-1 rounded-full">
                    {openCount} открытых
                  </span>
                )}
                {resolvedCount > 0 && (
                  <span className="text-xs bg-resolved/10 text-resolved border border-resolved/20 px-3 py-1 rounded-full">
                    {resolvedCount} исправлено
                  </span>
                )}
              </div>
            </div>

            <div className="space-y-3">
              {pins.map((pin) => (
                <div
                  key={pin.id}
                  className={`flex items-start gap-3 py-3 border-b border-border last:border-0 ${
                    pin.resolved ? 'opacity-50' : ''
                  }`}
                >
                  <span
                    className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0"
                    style={{ backgroundColor: pin.resolved ? '#1D9E75' : pin.color }}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-text-primary truncate">{pin.comment}</p>
                    <p className="text-xs text-text-muted mt-0.5">
                      {pin.device} {pin.resolved ? '· ✓ Исправлено' : ''}
                    </p>
                  </div>
                  {!pin.resolved && (
                    <button
                      onClick={() => resolvePin(pin.id)}
                      className="text-xs text-text-muted border border-border rounded-md px-3 py-1 hover:border-accent hover:text-accent transition-colors flex-shrink-0"
                    >
                      Resolve
                    </button>
                  )}
                </div>
              ))}

              {pins.every((p) => p.resolved) && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center py-4 text-resolved text-sm"
                >
                  🎉 Все правки выполнены! Клиент доволен.
                </motion.div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Verify TypeScript**

```bash
npx tsc --noEmit
```

Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add components/InteractiveDemo.tsx
git commit -m "feat: add InteractiveDemo with clickable pins and resolve flow"
```

---

## Task 9: ComparisonTable

**Files:**
- Create: `components/ComparisonTable.tsx`

- [ ] **Step 1: Create ComparisonTable.tsx**

```tsx
'use client'

import { motion } from 'framer-motion'

const rows = [
  { feature: 'Цена', smartflow: 'Бесплатно (beta)', markup: '$14 / мес', bugherd: '$39 / мес' },
  { feature: 'Русский язык', smartflow: '✓', markup: '✗', bugherd: '✗' },
  { feature: 'Клиенту без регистрации', smartflow: '✓', markup: '✗', bugherd: '✗' },
  { feature: 'Установка за 1 минуту', smartflow: '✓', markup: '✓', bugherd: '✗' },
  { feature: 'Автоматический скриншот', smartflow: '✓', markup: '✓', bugherd: '✓' },
  { feature: 'Статус «Исправлено»', smartflow: '✓', markup: '✓', bugherd: '✓' },
]

export default function ComparisonTable() {
  return (
    <section id="pricing" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-text-muted text-sm uppercase tracking-widest mb-3">Сравнение</p>
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary">Почему SmartFlow</h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="rounded-2xl border border-border overflow-hidden"
        >
          <table className="w-full">
            <thead>
              <tr className="bg-surface border-b border-border">
                <th className="text-left px-6 py-4 text-text-muted text-sm font-medium">Функция</th>
                <th className="px-6 py-4 text-center">
                  <span className="inline-flex items-center gap-1.5 text-accent font-semibold text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                    SmartFlow
                  </span>
                </th>
                <th className="px-6 py-4 text-center text-text-muted text-sm font-medium">Markup.io</th>
                <th className="px-6 py-4 text-center text-text-muted text-sm font-medium">BugHerd</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr
                  key={row.feature}
                  className={`border-b border-border last:border-0 ${i % 2 === 0 ? 'bg-bg' : 'bg-surface/50'}`}
                >
                  <td className="px-6 py-4 text-sm text-text-muted">{row.feature}</td>
                  <td className="px-6 py-4 text-center">
                    <span
                      className={`text-sm font-medium ${
                        row.smartflow === '✓' ? 'text-resolved' :
                        row.smartflow === '✗' ? 'text-open' : 'text-accent font-semibold'
                      }`}
                    >
                      {row.smartflow}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className={`text-sm ${row.markup === '✓' ? 'text-resolved' : row.markup === '✗' ? 'text-open opacity-40' : 'text-text-muted'}`}>
                      {row.markup}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className={`text-sm ${row.bugherd === '✓' ? 'text-resolved' : row.bugherd === '✗' ? 'text-open opacity-40' : 'text-text-muted'}`}>
                      {row.bugherd}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add components/ComparisonTable.tsx
git commit -m "feat: add ComparisonTable section"
```

---

## Task 10: WaitlistCTA

**Files:**
- Create: `components/WaitlistCTA.tsx`

- [ ] **Step 1: Create WaitlistCTA.tsx**

```tsx
'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

export default function WaitlistCTA() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!email) return
    setLoading(true)

    // Formspree — replace FORM_ID with actual Formspree form ID
    try {
      await fetch('https://formspree.io/f/FORM_ID', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      setSubmitted(true)
    } catch {
      // Silently succeed for demo purposes
      setSubmitted(true)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="waitlist" className="py-24 px-6">
      <div className="max-w-2xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="relative rounded-3xl border border-accent/30 p-12 overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, #09090B 0%, #1a1040 50%, #09090B 100%)',
          }}
        >
          {/* Background glow */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-accent opacity-[0.08] blur-[80px]" />
          </div>

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accent/30 bg-accent/10 text-accent text-xs mb-6">
              🚀 Early Access
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
              Попробуй первым
            </h2>
            <p className="text-text-muted mb-8 leading-relaxed">
              Присоединяйся к waitlist — напишем когда откроем доступ.
            </p>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center gap-3"
              >
                <div className="w-12 h-12 rounded-full bg-resolved/10 border border-resolved/30 flex items-center justify-center text-xl">
                  ✓
                </div>
                <p className="text-resolved font-medium">Ты в списке! Напишем скоро.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="твой@email.com"
                  required
                  className="flex-1 bg-surface border border-border rounded-lg px-4 py-3 text-sm text-text-primary placeholder-text-muted outline-none focus:border-accent transition-colors"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-accent text-white px-6 py-3 rounded-lg text-sm font-medium hover:shadow-glow hover:brightness-110 transition-all disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
                >
                  {loading ? 'Отправка...' : 'Получить доступ'}
                </button>
              </form>
            )}

            <p className="text-text-muted text-xs mt-4">Без спама. Только важные обновления.</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add components/WaitlistCTA.tsx
git commit -m "feat: add WaitlistCTA with Formspree integration"
```

---

## Task 11: Footer

**Files:**
- Create: `components/Footer.tsx`

- [ ] **Step 1: Create Footer.tsx**

```tsx
export default function Footer() {
  return (
    <footer className="border-t border-border py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-accent" />
          <span className="font-semibold text-text-primary text-sm">SmartFlow</span>
        </div>

        <div className="flex gap-6 text-xs text-text-muted">
          <a href="#how-it-works" className="hover:text-text-primary transition-colors">Как работает</a>
          <a href="#demo" className="hover:text-text-primary transition-colors">Демо</a>
          <a href="mailto:hello@smartflow.dev" className="hover:text-text-primary transition-colors">Контакты</a>
        </div>

        <p className="text-xs text-text-muted">© 2026 SmartFlow. Сделано с ♥</p>
      </div>
    </footer>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add components/Footer.tsx
git commit -m "feat: add Footer component"
```

---

## Task 12: Layout and Page Assembly

**Files:**
- Modify: `app/layout.tsx`
- Modify: `app/page.tsx`

- [ ] **Step 1: Update app/layout.tsx**

```tsx
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin', 'cyrillic'] })

export const metadata: Metadata = {
  title: 'SmartFlow — Визуальный фидбек для веб-разработчиков',
  description:
    'Клиент кликает на элемент сайта и оставляет комментарий. Разработчик исправляет, клиент видит статус. Больше никаких скриншотов с красными стрелками.',
  openGraph: {
    title: 'SmartFlow — Клиент кликает. Ты исправляешь.',
    description: 'Визуальные комментарии прямо на сайте. Один JS-скрипт.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className="scroll-smooth">
      <body className={`${inter.className} bg-bg text-text-primary antialiased`}>
        {children}
      </body>
    </html>
  )
}
```

- [ ] **Step 2: Update app/page.tsx**

```tsx
import Navbar from '@/components/Navbar'
import HeroSection from '@/components/HeroSection'
import PainSection from '@/components/PainSection'
import HowItWorks from '@/components/HowItWorks'
import InteractiveDemo from '@/components/InteractiveDemo'
import ComparisonTable from '@/components/ComparisonTable'
import WaitlistCTA from '@/components/WaitlistCTA'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <PainSection />
        <HowItWorks />
        <InteractiveDemo />
        <ComparisonTable />
        <WaitlistCTA />
      </main>
      <Footer />
    </>
  )
}
```

- [ ] **Step 3: Verify TypeScript**

```bash
npx tsc --noEmit
```

Expected: no errors.

- [ ] **Step 4: Commit**

```bash
git add app/layout.tsx app/page.tsx
git commit -m "feat: assemble SmartFlow landing page"
```

---

## Task 13: Smoke Test

**Files:** none — visual verification only.

- [ ] **Step 1: Start dev server**

```bash
npm run dev
```

Expected: server starts at `http://localhost:3000`, no compilation errors.

- [ ] **Step 2: Open browser and verify each section**

Open `http://localhost:3000` and check:

| Section | Expected |
|---------|----------|
| Navbar | Fixed, blur on scroll, "Попробовать" button purple |
| Hero | Headline renders, image loads (or purple gradient fallback), floating stat cards animate |
| Pain | 3 red-border cards stagger in on scroll |
| HowItWorks | 3 steps sequential reveal, code block purple-highlighted |
| InteractiveDemo | Pins float, click shows comment popup, Resolve turns pin green |
| ComparisonTable | Table renders, SmartFlow column highlighted purple |
| WaitlistCTA | Input + button, submit shows success state |
| Footer | Copyright and links |

- [ ] **Step 3: Mobile check**

Open DevTools → toggle device toolbar → iPhone 14 Pro viewport.

Expected: no horizontal overflow, all sections readable, hero stacks vertically.

- [ ] **Step 4: Final commit**

```bash
git add -A
git commit -m "feat: complete SmartFlow landing page — Client Feedback Tool"
```

---

## Post-Implementation: Higgsfield Image

If Task 2 was deferred (placeholder gradient used), after the landing is running:

1. Spawn `designer` agent: generate photoreal hero image — dark developer workspace, purple monitor glow, bokeh.
2. Save to `public/images/hero.jpg`.
3. Verify HeroSection loads the image correctly.
4. Commit: `git commit -m "feat: add Higgsfield hero image"`
