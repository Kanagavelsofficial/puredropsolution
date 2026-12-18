import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { LanguageProvider } from './context/LanguageContext.jsx'
import { useLanguage } from './context/useLanguage.js'
import SiteLayout from './components/SiteLayout.jsx'
import ContactPage from './pages/ContactPage.jsx'
import HomePage from './pages/HomePage.jsx'
import MachinesPage from './pages/MachinesPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import ReviewsPage from './pages/ReviewsPage.jsx'
import VideosPage from './pages/VideosPage.jsx'

const pageTitles = {
  '/': 'Pure Drop Water Solutions',
  '/machines': 'Water Purifiers | Pure Drop',
  '/videos': 'Product Videos | Pure Drop',
  '/reviews': 'Customer Reviews | Pure Drop',
  '/contact': 'Contact Pure Drop',
}

function AppRoutes() {
  const location = useLocation()
  const { language } = useLanguage()

  useEffect(() => {
    document.documentElement.lang = language === 'ta' ? 'ta' : 'en'
  }, [language])

  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = pageTitles[location.pathname] || 'Page not found | Pure Drop'

    const revealItems = document.querySelectorAll('[data-reveal]')
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      revealItems.forEach((item) => item.classList.add('is-visible'))
      return undefined
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12 })

    revealItems.forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [location.pathname])

  return (
    <SiteLayout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/machines" element={<MachinesPage />} />
        <Route path="/videos" element={<VideosPage />} />
        <Route path="/reviews" element={<ReviewsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </SiteLayout>
  )
}

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </LanguageProvider>
  )
}
