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
