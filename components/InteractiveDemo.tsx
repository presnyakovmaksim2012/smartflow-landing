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
                  Все правки выполнены! Клиент доволен.
                </motion.div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
