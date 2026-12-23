import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { generalWhatsApp, couponCode, phone } from '../data/catalogue.js'
import { useLanguage } from '../context/useLanguage.js'
import { Wave, WhatsAppIcon } from './Shared.jsx'

const navigation = [
  { to: '/', key: 'home', end: true },
  { to: '/machines', key: 'machines' },
  { to: '/videos', key: 'videos' },
  { to: '/reviews', key: 'reviews' },
  { to: '/contact', key: 'contact' },
]

function NavigationLinks({ copy, onNavigate, className }) {
  return (
    <nav className={className} aria-label="Main navigation">
      {navigation.map(({ to, key, end }, index) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          onClick={onNavigate}
          className={({ isActive }) => (isActive ? 'is-active' : undefined)}
        >
          {className === 'sidebar-links' ? (
            <><span>0{index + 1}</span>{copy[key]}<b>↗</b></>
          ) : copy[key]}
        </NavLink>
      ))}
    </nav>
  )
}

function SitePreloader() {
  const [isHidden, setIsHidden] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    if (isHidden) return undefined

    const timeout = window.setTimeout(() => setIsHidden(true), 550)
    return () => window.clearTimeout(timeout)
  }, [isHidden])

  return (
    <div
      className={`site-preloader${isHidden ? ' is-hidden' : ''}`}
      role="status"
      aria-label="Loading Pure Drop Water Solutions"
      aria-hidden={isHidden}
    >
      <div className="preloader-mark">
        <span className="preloader-spinner" aria-hidden="true" />
        <img src="/images/logo.jpg" alt="" />
      </div>
      <span className="preloader-brand">PURE DROP</span>
      <span className="preloader-caption">PURE WATER · PURE LIFE</span>
    </div>
  )
}

function SiteHeader() {
  const { language, setLanguage, copy } = useLanguage()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const menuTriggerRef = useRef(null)

  function closeSidebar() {
    setSidebarOpen(false)
    menuTriggerRef.current?.focus()
  }

  useEffect(() => {
    if (!sidebarOpen) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.querySelector('.sidebar-close')?.focus()

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setSidebarOpen(false)
        menuTriggerRef.current?.focus()
        return
      }

      if (event.key === 'Tab') {
        const focusableItems = document.querySelectorAll(
          '#site-sidebar a[href], #site-sidebar button:not([disabled])',
        )
        const firstItem = focusableItems[0]
        const lastItem = focusableItems[focusableItems.length - 1]

        if (event.shiftKey && document.activeElement === firstItem) {
          event.preventDefault()
          lastItem?.focus()
        } else if (!event.shiftKey && document.activeElement === lastItem) {
          event.preventDefault()
          firstItem?.focus()
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [sidebarOpen])

  return (
    <>
      <div className="offer-bar">
        <span>{copy.offer}</span>
        <Link to="/machines">{copy.coupon}: <strong>{couponCode}</strong></Link>
      </div>
      <header className="nav">
        <div className="wrap">
          <button
            ref={menuTriggerRef}
            className="menu-trigger"
            type="button"
            aria-label={sidebarOpen ? copy.closeMenu : copy.menu}
            aria-expanded={sidebarOpen}
            aria-controls="site-sidebar"
            onClick={() => setSidebarOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>
          <NavigationLinks copy={copy} className="desktop-nav" />
          <button
            className="lang desktop-lang"
            type="button"
            onClick={() => setLanguage((current) => current === 'en' ? 'ta' : 'en')}
          >
            {language === 'en' ? 'தமிழ்' : 'English'}
          </button>
          <Link className="logo-s" to="/" aria-label="Pure Drop home">
            <img src="/images/logo.jpg" alt={copy.imageAlt} />
            <b>Pure Drop <span>{copy.title}</span></b>
          </Link>
        </div>
      </header>

      {sidebarOpen && (
        <button
          className="sidebar-backdrop"
          type="button"
          aria-label={copy.closeMenu}
          onClick={closeSidebar}
        />
      )}
      <aside
        className={`sidebar${sidebarOpen ? ' is-open' : ''}`}
        id="site-sidebar"
        aria-label={copy.menu}
        aria-hidden={!sidebarOpen}
      >
        <div className="sidebar-top">
          <span className="eyebrow">PURE DROP</span>
          <button className="sidebar-close" type="button" aria-label={copy.closeMenu} onClick={closeSidebar}>×</button>
        </div>
        <NavigationLinks copy={copy} onNavigate={closeSidebar} className="sidebar-links" />
        <div className="sidebar-bottom">
          <p>{copy.faqPrompt}</p>
          <a className="btn wa" href={generalWhatsApp} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon /><span>{copy.chat}</span>
          </a>
          <button
            className="lang"
            type="button"
            onClick={() => setLanguage((current) => current === 'en' ? 'ta' : 'en')}
          >
            {language === 'en' ? 'தமிழ்' : 'English'}
          </button>
        </div>
      </aside>
    </>
  )
}

function SiteFooter() {
  const { copy } = useLanguage()

  return (
    <>
      <a className="fab" href={generalWhatsApp} target="_blank" rel="noopener noreferrer" aria-label={copy.chat}>
        <WhatsAppIcon />
      </a>
      <footer>
        <Wave />
        <div className="wrap">
          <div className="fgrid" data-reveal>
            <div>
              <div className="fb">
                <img src="/images/logo.jpg" alt={copy.imageAlt} />
                <b>Pure Drop<br />Water Solutions</b>
              </div>
              <p>{copy.footerTag}<br />{copy.domestic}</p>
              <a
                className="footer-social-link"
                href="https://www.instagram.com/pure_drop_water_solution_1/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Pure Drop Water Solutions on Instagram"
              >
                <span className="footer-social-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none">
                    <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="2" />
                    <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
                    <circle cx="17.5" cy="6.5" r="1.25" fill="currentColor" />
                  </svg>
                </span>
                <span>Instagram</span>
              </a>
            </div>
            <div>
              <h4>{copy.quickLinks}</h4>
              <ul>
                <li><Link to="/">{copy.home}</Link></li>
                <li><Link to="/machines">{copy.ourMachines}</Link></li>
                <li><Link to="/videos">{copy.videos}</Link></li>
                <li><Link to="/reviews">{copy.reviews}</Link></li>
                <li><Link to="/contact">{copy.contact}</Link></li>
                <li><a href={generalWhatsApp} target="_blank" rel="noopener noreferrer">{copy.whatsappEnquiry}</a></li>
              </ul>
            </div>
            <div>
              <h4>{copy.contactUs}</h4>
              <a className="cn" href={`tel:+${phone}`}>
                <span aria-hidden="true">☎</span>
                <span><small>{copy.call}</small><b>9047582957</b></span>
              </a>
              <a className="cn" href="tel:+919087322957">
                <span aria-hidden="true">☎</span>
                <span><small>{copy.call}</small><b>9087322957</b></span>
              </a>
              <a className="btn wa" style={{ width: '100%' }} href={generalWhatsApp} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon /><span>{copy.chat}</span>
              </a>
            </div>
          </div>
          <div className="copy">{copy.copyright}</div>
        </div>
      </footer>
    </>
  )
}

export default function SiteLayout({ children }) {
  return (
    <>
      <SitePreloader />
      <SiteHeader />
      {children}
      <SiteFooter />
    </>
  )
}
