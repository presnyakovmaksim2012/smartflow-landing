'use client'

import { motion } from 'framer-motion'

const steps = [
  {
    n: '01',
    title: 'Вставь 1 строку JS',
    description:
      'Добавь скрипт на staging-версию сайта. Появляется плавающая кнопка «Оставить комментарий».',
    code: `<script src="https://cdn.smartflow.dev/feedback.js"\n  data-project="YOUR_PROJECT_ID">\n</script>`,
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
