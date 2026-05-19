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
