'use client'

import { useState } from 'react'

export default function BookingForm() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !phone.trim()) {
      setError('Пожалуйста, заполните все поля.')
      return
    }
    setError('')
    console.log('Booking submitted:', { name, phone })
    setSubmitted(true)
  }

  return (
    <section id="booking" className="bg-white py-20 px-6 md:px-12">
      <div className="max-w-md mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-green-900 text-center mb-10">
          Записаться на приём
        </h2>
        {submitted ? (
          <div className="text-center py-10">
            <div className="text-5xl mb-4">✅</div>
            <p className="text-green-700 text-lg font-medium">
              Спасибо! Мы свяжемся с вами в ближайшее время.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Ваше имя"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border border-green-200 rounded-xl px-4 py-3 text-green-900 placeholder-green-400 focus:outline-none focus:ring-2 focus:ring-green-400"
            />
            <input
              type="tel"
              placeholder="Номер телефона"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full border border-green-200 rounded-xl px-4 py-3 text-green-900 placeholder-green-400 focus:outline-none focus:ring-2 focus:ring-green-400"
            />
            {error && <p className="text-red-500 text-sm">{error}</p>}
            <button
              type="submit"
              className="w-full bg-green-500 hover:bg-green-400 text-white font-bold py-3 rounded-xl text-lg transition-colors"
            >
              Записаться
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
