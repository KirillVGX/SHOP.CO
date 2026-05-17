import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import ProductCard from '../../components/ProductCard/ProductCard'
import type { Product } from '../../data/products'
import { fadeUp, staggerContainer } from '../../lib/animations'

type ProductSectionProps = {
  title: string
  products: Product[]
  withDivider?: boolean
}

function ProductSection({ title, products, withDivider = false }: ProductSectionProps) {
  const shouldReduceMotion = useReducedMotion()
  const viewAllPath = title.toLowerCase().includes('new')
    ? '/category/new-arrivals'
    : title.toLowerCase().includes('top')
      ? '/category/top-selling'
      : '/category/casual'

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-0">
        {withDivider && <div className="mt-14 border-t border-black/10 sm:mt-16" />}

        <div className={withDivider ? 'pt-10 sm:pt-12' : 'pt-16 sm:pt-[72px]'}>
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            className="text-center text-[32px] font-black uppercase leading-none tracking-normal text-black sm:text-[40px] lg:text-5xl"
          >
            {title}
          </motion.h2>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-8 grid grid-cols-1 gap-6 sm:mt-14 sm:grid-cols-2 md:grid-cols-4 md:gap-5"
          >
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </motion.div>

          <div className="mt-9 flex justify-center sm:mt-10">
            <motion.div
              whileHover={shouldReduceMotion ? undefined : { scale: 1.04 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
            >
              <Link
                to={viewAllPath}
                className="inline-flex h-[52px] w-full max-w-[220px] items-center justify-center rounded-full border border-[#e5e5e5] bg-white px-10 text-base font-medium text-black transition duration-300 hover:border-black/20 hover:bg-black hover:text-white focus:outline-none focus:ring-2 focus:ring-black/20"
              >
                View All
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ProductSection
