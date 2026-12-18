import { services } from '../../data/catalogue.js'
import { useLanguage } from '../../context/useLanguage.js'

export default function ServicesSection() {
  const { copy } = useLanguage()

  return (
    <section className="svc" aria-label="Our services" data-reveal>
      {services.map((service, index) => (
        <article key={service.label} data-reveal>
          <i><img src={service.image} alt="" /></i>
          <span>{copy.services[index]}</span>
          <span className="service-arrow" aria-hidden="true">↗</span>
        </article>
      ))}
    </section>
  )
}
