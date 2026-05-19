# Client Feedback Tool — Landing Page Design Spec

**Date:** 2026-05-19  
**Product:** SmartFlow — Client Feedback Tool  
**Stack:** Next.js (App Router) + Tailwind CSS + Framer Motion  
**Visuals:** Higgsfield photoreal image (nano_banana_2 model)

---

## Problem Statement

Web developers and digital agencies lose hours on every project collecting client feedback via messengers, screenshots with red arrows, and Google Docs lists. No adequate Russian-language alternative to Markup.io ($14/mo) or BugHerd ($39/mo) exists.

## Solution

A JS snippet (1 line) transforms any staging site into a visual feedback canvas. Clients click any element, leave pinned comments. The developer sees all feedback in a dashboard, marks items resolved. Client sees the resolved status in real time.

---

## Design Tokens

| Token | Value |
|-------|-------|
| Background | `#09090B` |
| Surface | `#111113` |
| Border | `#27272A` |
| Accent purple | `#7F77DD` |
| Accent glow | `rgba(127,119,221,0.25)` |
| Text primary | `#FAFAFA` |
| Text muted | `#A1A1AA` |
| Green (resolved) | `#1D9E75` |
| Red (open) | `#E24B4A` |
| Font | Inter (Google Fonts) |

---

## Page Architecture

### 1. Navbar
- Logo: "SmartFlow" with small purple dot
- Links: Как работает, Демо, Цены
- CTA button: "Попробовать" (purple, glow on hover)
- Sticky, blur backdrop

### 2. Hero Section
- **Left:** H1 "Клиент кликает. Ты исправляешь." + subheading + two CTAs
- **Right:** Higgsfield photoreal image — developer at dark monitor, purple screen glow, bokeh
- Subheading: "Больше никаких скриншотов с красными стрелками в WhatsApp. Клиент оставляет комментарий прямо на сайте — одним кликом."
- CTA Primary: "Смотреть демо ↓" (scrolls to demo section)
- CTA Secondary: "Как это работает →"
- Framer Motion: fade-in + slide-up on mount
- Parallax on Higgsfield image via Framer Motion scroll

### 3. Pain Section ("Узнаёшь себя?")
Three dark cards with red left-border and icon:
1. "Скриншот с красной стрелкой в WhatsApp" — «вот тут чуть левее»
2. "40 правок в Google Doc" — без точного указания где именно
3. "Видео на 5 минут с объяснением" — и всё равно непонятно

Animate: stagger fade-in on scroll

### 4. How It Works ("Три шага")
Numbered steps with connecting line, purple step numbers:
1. **Вставь 1 строку JS** — добавь скрипт на staging-версию сайта
2. **Клиент кликает и комментирует** — никакой регистрации, никаких инструкций
3. **Исправил → клиент видит** — пин становится зелёным, статус обновляется автоматически

Code snippet shown for step 1 (dark code block, purple syntax highlighting).  
Animate: sequential fade-in as user scrolls through steps.

### 5. Interactive Demo ("Попробуй сам")
A browser chrome mockup containing a fake client website (AcmeCo). Features:
- Two floating pins on the mock site (red = open, purple = resolved)
- Click pin → comment box appears (client name, device, comment text)
- "Отметить как исправлено" button → pin turns green, box closes
- "Оставить комментарий" floating button in corner
- Below mockup: mini dashboard showing the comment list

This is a fully client-side React component with no backend.

### 6. Comparison Table ("Почему SmartFlow")
Three-column comparison: SmartFlow vs Markup.io vs BugHerd

| Feature | SmartFlow | Markup.io | BugHerd |
|---------|-----------|-----------|---------|
| Цена | Бесплатно* | $14/мес | $39/мес |
| Русский язык | ✓ | ✗ | ✗ |
| Без регистрации клиенту | ✓ | ✗ | ✗ |
| Установка за 1 минуту | ✓ | ✓ | ✗ |
| Скриншот автоматически | ✓ | ✓ | ✓ |

*Early access

### 7. CTA / Waitlist Section
- Headline: "Попробуй первым"
- Sub: "Присоединяйся к waitlist — напишем когда откроем доступ"
- Email input + "Получить доступ" button
- Purple gradient background, glow effect
- Small trust line: "Без спама. Только важные обновления."

### 8. Footer
- Logo, copyright
- Links: Как работает, Демо, Контакты
- Social links (GitHub, Twitter/X)

---

## Component Map

```
app/
  page.tsx              — assembles all sections
  layout.tsx            — Inter font, metadata, dark body
components/
  Navbar.tsx
  HeroSection.tsx       — Higgsfield image + copy + CTAs
  PainSection.tsx       — 3 pain cards
  HowItWorks.tsx        — 3-step flow
  InteractiveDemo.tsx   — browser mockup + pins + comment boxes
  ComparisonTable.tsx
  WaitlistCTA.tsx
  Footer.tsx
  ui/
    GlowButton.tsx      — purple CTA with glow animation
    CodeSnippet.tsx     — dark code block
```

---

## Animations (Framer Motion)

| Element | Animation |
|---------|-----------|
| Hero text | fade-in + slide-up, 0.6s ease-out on mount |
| Hero image | fade-in, slight scale 0.95→1 on mount |
| Higgsfield image | parallax: moves -20px on 200px scroll |
| Pain cards | stagger 0.15s fade-in-up on scroll enter |
| How-it-works steps | sequential reveal as user scrolls |
| Demo pins | continuous bob (translateY ±4px, 2s loop) |
| CTA buttons | scale 1→1.03 + purple glow on hover |
| Section entries | `whileInView` fade-up, `once: true` |

---

## Tech Constraints

- Next.js 15 App Router, no pages directory
- Tailwind v4 utility classes, no custom CSS files
- Framer Motion for all animations
- Higgsfield image: generated via designer agent (nano_banana_2 model) before implementation begins, stored in `public/images/hero.jpg`
- No backend — waitlist form uses Formspree (free tier, HTML form POST)
- Mobile-responsive (breakpoints: sm/md/lg)
- No TypeScript errors, no `any` types

---

## Out of Scope

- Actual JS snippet implementation
- Real backend / auth
- Pricing page
- Blog / changelog section
