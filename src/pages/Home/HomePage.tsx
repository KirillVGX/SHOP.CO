import BrandStrip from '../../components/BrandStrip/BrandStrip'
import Hero from '../../components/Hero'
import { newArrivals, topSelling } from '../../data/products'
import DressStyle from '../../sections/DressStyle/DressStyle'
import ProductSection from '../../sections/ProductSection/ProductSection'
import Testimonials from '../../sections/Testimonials/Testimonials'

function HomePage() {
  return (
    <main>
      <Hero />
      <BrandStrip />
      <ProductSection title="New Arrivals" products={newArrivals} />
      <ProductSection title="Top Selling" products={topSelling} withDivider />
      <DressStyle />
      <Testimonials />
    </main>
  )
}

export default HomePage
