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
            <img
              src="/images/hero.jpg"
              alt="Разработчик за тёмным монитором"
              className="w-full h-[420px] object-cover"
              onError={(e) => {
                const target = e.target as HTMLImageElement
                target.style.display = 'none'
                target.parentElement!.style.background =
                  'linear-gradient(135deg, #111113 0%, #1a1040 50%, #111113 100%)'
                target.parentElement!.style.height = '420px'
              }}
            />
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
