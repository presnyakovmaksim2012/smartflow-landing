const services = [
  { icon: '🦷', name: 'Лечение кариеса', description: 'Безболезненное лечение современными материалами' },
  { icon: '✨', name: 'Отбеливание', description: 'Профессиональное отбеливание на несколько тонов' },
  { icon: '🔩', name: 'Имплантация', description: 'Восстановление зубов с гарантией' },
  { icon: '😁', name: 'Брекеты', description: 'Коррекция прикуса и выравнивание зубов' },
  { icon: '👶', name: 'Детская стоматология', description: 'Бережный подход к маленьким пациентам' },
  { icon: '🫧', name: 'Чистка зубов', description: 'Профессиональная гигиена и ультразвуковая чистка' },
]

export default function ServicesSection() {
  return (
    <section className="bg-green-50 py-20 px-6 md:px-12">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-green-900 text-center mb-12">
          Наши услуги
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.name}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-200"
            >
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-lg font-semibold text-green-900 mb-2">{service.name}</h3>
              <p className="text-green-700 text-sm leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
