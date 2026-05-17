import { motion, useReducedMotion } from 'framer-motion'
import { Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Product } from '../../data/products'
import { fadeUp } from '../../lib/animations'

type ProductCardProps = {
  product: Product
}

function ProductCard({ product }: ProductCardProps) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <Link to={`/product/${product.slug}`} className="block text-inherit no-underline">
      <motion.article
        variants={fadeUp}
        whileHover={shouldReduceMotion ? undefined : { y: -2 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="group w-full overflow-visible rounded-[20px] border border-transparent bg-white transition duration-300 hover:border-black/10 hover:shadow-md hover:shadow-black/5"
      >
        <div className="grid aspect-[0.985] place-items-center overflow-hidden rounded-2xl bg-[#f0eeed] p-2 sm:p-3">
          <motion.div
            whileHover={shouldReduceMotion ? undefined : { scale: 1.03 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className={`relative grid h-full w-full place-items-center rounded-[22px] bg-gradient-to-br ${product.imageTone}`}
            aria-hidden="true"
          >
            {product.imageUrl ? (
              <img
                src={product.imageUrl}
                alt=""
                className="h-[94%] w-auto max-w-[96%] object-contain object-bottom"
                loading="lazy"
              />
            ) : (
              <>
                <div className="absolute left-1/2 top-[18%] h-[64%] w-[44%] -translate-x-1/2 rounded-t-[44%] rounded-b-[18px] bg-white/80 shadow-xl shadow-black/10" />
                <div className="absolute left-[24%] top-[28%] h-[34%] w-[18%] rotate-[-18deg] rounded-full bg-white/70" />
                <div className="absolute right-[24%] top-[28%] h-[34%] w-[18%] rotate-[18deg] rounded-full bg-white/70" />
              </>
            )}
          </motion.div>
        </div>

        <div className="px-4 pb-5 pt-4 sm:px-5">
          <h3 className="line-clamp-2 text-base font-bold leading-[1.18] text-black sm:text-lg lg:text-xl">
            {product.name}
          </h3>

          <div className="mt-3 flex items-center gap-3">
            <div className="flex items-center gap-1" aria-label={`${product.rating} out of 5 stars`}>
              {Array.from({ length: 5 }).map((_, index) => {
                const filled = index + 1 <= Math.floor(product.rating)
                const half = !filled && index < product.rating

                return (
                  <Star
                    key={index}
                    size={18}
                    className={filled || half ? 'fill-[#ffc633] text-[#ffc633]' : 'fill-[#e5e5e5] text-[#e5e5e5]'}
                    strokeWidth={0}
                    aria-hidden="true"
                  />
                )
              })}
            </div>
            <p className="text-sm text-black">
              {product.rating.toFixed(1)}
              <span className="text-black/60">/5</span>
            </p>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <p className="text-xl font-bold leading-none text-black sm:text-2xl">${product.price}</p>
            {product.oldPrice && (
              <p className="text-xl font-bold leading-none text-black/40 line-through sm:text-2xl">
                ${product.oldPrice}
              </p>
            )}
            {product.discount && (
              <p className="rounded-full bg-[#ff3333]/10 px-3 py-1 text-xs font-medium text-[#ff3333]">
                -{product.discount}%
              </p>
            )}
          </div>
        </div>
      </motion.article>
    </Link>
  )
}

export default ProductCard
