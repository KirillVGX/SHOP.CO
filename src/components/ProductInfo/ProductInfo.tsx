import { motion, useReducedMotion } from 'framer-motion'
import { Check, Minus, Plus, Star } from 'lucide-react'
import { useState } from 'react'
import type { Product } from '../../data/products'
import { useAuth } from '../../contexts/useAuth'
import { addToCart } from '../../services/cartService'
import { fadeUp, staggerContainer } from '../../lib/animations'

const colorClasses: Record<string, string> = {
  Olive: 'bg-[#4f4631]',
  'Dark green': 'bg-[#314f4a]',
  'Dark blue': 'bg-[#31344f]',
  White: 'bg-white',
  Black: 'bg-black',
}

type ProductInfoProps = {
  product: Product
}

function ProductInfo({ product }: ProductInfoProps) {
  const [selectedColor, setSelectedColor] = useState(product.colors[0])
  const [selectedSize, setSelectedSize] = useState(product.sizes.includes('Large') ? 'Large' : product.sizes[0])
  const [quantity, setQuantity] = useState(1)
  const [addedMessage, setAddedMessage] = useState('')
  const [cartError, setCartError] = useState('')
  const [adding, setAdding] = useState(false)
  const { user } = useAuth()
  const shouldReduceMotion = useReducedMotion()

  const handleAddToCart = async () => {
    setAdding(true)
    setCartError('')
    setAddedMessage('')

    try {
      await addToCart({
        id: product.id,
        title: product.name,
        size: selectedSize,
        color: selectedColor,
        price: product.price,
        quantity,
        imageTone: product.imageTone,
      }, user)
      setAddedMessage('Added to cart')
    } catch (error) {
      setCartError(error instanceof Error ? error.message : 'Unable to add item to cart.')
    } finally {
      setAdding(false)
    }
  }

  return (
    <motion.section variants={staggerContainer} initial="hidden" animate="visible">
      <motion.h1 variants={fadeUp} className="text-[32px] font-black uppercase leading-none text-black sm:text-[40px] lg:text-[40px]">
        {product.name}
      </motion.h1>

      <motion.div variants={fadeUp} className="mt-4 flex items-center gap-3">
        <div className="flex items-center gap-1" aria-label={`${product.rating} out of 5 stars`}>
          {Array.from({ length: 5 }).map((_, index) => (
            <Star
              key={index}
              size={22}
              className={index < Math.round(product.rating) ? 'fill-[#ffc633] text-[#ffc633]' : 'fill-[#e5e5e5] text-[#e5e5e5]'}
              strokeWidth={0}
              aria-hidden="true"
            />
          ))}
        </div>
        <p className="text-sm text-black">
          {product.rating.toFixed(1)}<span className="text-black/60">/5</span>
        </p>
      </motion.div>

      <motion.div variants={fadeUp} className="mt-4 flex flex-wrap items-center gap-3">
        <p className="text-[32px] font-bold leading-none text-black">${product.price}</p>
        {product.oldPrice && <p className="text-[32px] font-bold leading-none text-black/30 line-through">${product.oldPrice}</p>}
        {product.discount && <p className="rounded-full bg-[#ff3333]/10 px-3.5 py-1.5 text-sm font-medium text-[#ff3333]">-{product.discount}%</p>}
      </motion.div>

      <motion.p variants={fadeUp} className="mt-5 border-b border-black/10 pb-6 text-base leading-[1.38] text-black/60">
        {product.description}
      </motion.p>

      <motion.div variants={fadeUp} className="border-b border-black/10 py-6">
        <p className="text-base text-black/60">Select Colors</p>
        <div className="mt-4 flex items-center gap-4">
          {product.colors.map((color) => (
            <motion.button
              key={color}
              type="button"
              aria-label={color}
              onClick={() => setSelectedColor(color)}
              whileHover={shouldReduceMotion ? undefined : { scale: 1.08 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
              className={`grid h-[37px] w-[37px] place-items-center rounded-full ring-1 ring-black/10 ${colorClasses[color] ?? 'bg-[#4f4631]'}`}
            >
              {selectedColor === color && <Check size={18} className={color === 'White' ? 'text-black' : 'text-white'} strokeWidth={3} />}
            </motion.button>
          ))}
        </div>
      </motion.div>

      <motion.div variants={fadeUp} className="border-b border-black/10 py-6">
        <p className="text-base text-black/60">Choose Size</p>
        <div className="mt-4 flex flex-wrap gap-3">
          {product.sizes.map((size) => {
            const active = selectedSize === size

            return (
              <button
                key={size}
                type="button"
                onClick={() => setSelectedSize(size)}
                className={[
                  'rounded-full px-6 py-3 text-sm transition',
                  active ? 'bg-black text-white' : 'bg-[#f0f0f0] text-black/60 hover:text-black',
                ].join(' ')}
              >
                {size}
              </button>
            )
          })}
        </div>
      </motion.div>

      <motion.div variants={fadeUp} className="mt-6 grid gap-3 sm:grid-cols-[170px_1fr]">
        <div className="flex h-[52px] items-center justify-between rounded-full bg-[#f0f0f0] px-5">
          <button
            type="button"
            aria-label="Decrease quantity"
            onClick={() => setQuantity((value) => Math.max(1, value - 1))}
            className="grid h-8 w-8 place-items-center rounded-full transition hover:bg-black/5"
          >
            <Minus size={20} />
          </button>
          <span className="text-base font-medium">{quantity}</span>
          <button
            type="button"
            aria-label="Increase quantity"
            onClick={() => setQuantity((value) => value + 1)}
            className="grid h-8 w-8 place-items-center rounded-full transition hover:bg-black/5"
          >
            <Plus size={20} />
          </button>
        </div>

        <motion.button
          type="button"
          onClick={handleAddToCart}
          whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
          className="h-[52px] rounded-full bg-black px-8 text-base font-medium text-white transition hover:bg-black/85 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2"
        >
          {adding ? 'Adding...' : 'Add to Cart'}
        </motion.button>
        {addedMessage && <p className="sm:col-start-2 text-sm font-medium text-[#01ab31]">{addedMessage}</p>}
        {cartError && <p className="sm:col-start-2 text-sm font-medium text-[#ff3333]">{cartError}</p>}
      </motion.div>
    </motion.section>
  )
}

export default ProductInfo
