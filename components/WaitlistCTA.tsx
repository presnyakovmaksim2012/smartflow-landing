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

    try {
      await fetch('https://formspree.io/f/FORM_ID', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      setSubmitted(true)
    } catch {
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
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-accent opacity-[0.08] blur-[80px]" />
          </div>

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accent/30 bg-accent/10 text-accent text-xs mb-6">
              Early Access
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
