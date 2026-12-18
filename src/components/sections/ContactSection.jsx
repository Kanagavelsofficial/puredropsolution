import { generalWhatsApp, phone } from '../../data/catalogue.js'
import { useLanguage } from '../../context/useLanguage.js'
import { WhatsAppIcon } from '../Shared.jsx'

export default function ContactSection({ headingLevel = 'h1' }) {
  const { copy } = useLanguage()
  const Heading = headingLevel

  return (
    <section className="contact-page page-section">
      <header className="section-heading" data-reveal>
        <div>
          <span className="eyebrow">HERE TO HELP</span>
          <Heading>{copy.faqPrompt}</Heading>
          <p>{copy.faqDescription}</p>
        </div>
      </header>
      <div className="contact-banner" data-reveal>
        <div>
          <span className="eyebrow">PURE DROP SUPPORT</span>
          <h2>{copy.contactUs}</h2>
          <p>Talk to our team about purifier selection, installation and service.</p>
        </div>
        <div className="contact-page-actions">
          <a className="btn wa" href={generalWhatsApp} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon /><span>{copy.chatWithTeam}</span>
          </a>
          <a className="btn call" href={`tel:+${phone}`}>{copy.callNow}</a>
          <a className="contact-phone" href="tel:+919087322957">9087322957</a>
        </div>
      </div>
    </section>
  )
}
