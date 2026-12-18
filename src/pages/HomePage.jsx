import HeroSection from '../components/sections/HeroSection.jsx'
import ContactSection from '../components/sections/ContactSection.jsx'
import ProductCatalogue from '../components/sections/ProductCatalogue.jsx'
import ReviewForm from '../components/sections/ReviewForm.jsx'
import ServicesSection from '../components/sections/ServicesSection.jsx'
import VideoGallery from '../components/sections/VideoGallery.jsx'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <main className="wrap">
        <ServicesSection />
        <ProductCatalogue headingLevel="h2" />
        <VideoGallery headingLevel="h2" />
        <ReviewForm headingLevel="h2" />
        <ContactSection headingLevel="h2" />
      </main>
    </>
  )
}
