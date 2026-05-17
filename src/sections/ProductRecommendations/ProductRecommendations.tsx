import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import ProductCard from '../../components/ProductCard/ProductCard'
import { recommendations } from '../../data/products'
import { fadeUp, staggerContainer } from '../../lib/animations'

function ProductRecommendations() {
  return (
    <section className="bg-white pb-14 pt-16 sm:pb-24 sm:pt-[72px]">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-0">
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
          className="text-center text-[32px] font-black uppercase leading-none tracking-normal text-black sm:text-[40px] lg:text-5xl"
        >
          You Might Also Like
        </motion.h2>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-8 grid grid-cols-1 gap-6 sm:mt-14 sm:grid-cols-2 md:grid-cols-4 md:gap-5"
        >
          {recommendations.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </motion.div>

        <div className="mt-10 flex justify-center">
          <Link
            to="/category/casual"
            className="inline-flex h-[52px] w-full max-w-[220px] items-center justify-center rounded-full border border-[#e5e5e5] bg-white px-10 text-base font-medium text-black transition duration-300 hover:border-black/20 hover:bg-black hover:text-white focus:outline-none focus:ring-2 focus:ring-black/20"
          >
            View All
          </Link>
        </div>
      </div>
    </section>
  )
}

export default ProductRecommendations
