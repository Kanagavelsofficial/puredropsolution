import { whatsappPath } from '../data/site.js'

export function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d={whatsappPath} />
    </svg>
  )
}

export function Wave() {
  return (
    <svg className="wave" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 30 C240 70 480 0 720 30 C960 60 1200 0 1440 30 V60 H0Z" fill="#F7FBFF" />
    </svg>
  )
}

export function PageIntro({ eyebrow, title, description, headingLevel = 'h1' }) {
  const Heading = headingLevel

  return (
    <header className="head page-head" data-reveal>
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <Heading>{title}</Heading>
        {description && <p>{description}</p>}
      </div>
    </header>
  )
}
