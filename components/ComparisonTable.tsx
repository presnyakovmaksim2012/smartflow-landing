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
