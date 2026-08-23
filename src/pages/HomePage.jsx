import Hero from '../components/Hero'
import AboutUs from '../components/AboutUs'
import PopularDishes from '../components/PopularDishes'
import SpecialOffers from '../components/SpecialOffers'
import WhyChooseUs from '../components/WhyChooseUs'
import Gallery from '../components/Gallery'
import Testimonials from '../components/Testimonials'
import ContactLocation from '../components/ContactLocation'

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutUs />
      <PopularDishes />
      <SpecialOffers />
      <WhyChooseUs />
      <Gallery />
      <Testimonials />
      <ContactLocation />
    </>
  )
}
