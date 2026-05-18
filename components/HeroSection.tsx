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
