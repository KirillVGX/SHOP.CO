import { motion, useReducedMotion } from 'framer-motion'
import { Minus, Plus, Trash2 } from 'lucide-react'
import type { CartItemData } from '../../data/cartItems'
import { fadeUp } from '../../lib/animations'

type CartItemProps = {
  item: CartItemData
  onIncrement: (id: string) => void
  onDecrement: (id: string) => void
  onRemove: (id: string) => void
}

function CartItem({ item, onIncrement, onDecrement, onRemove }: CartItemProps) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.article variants={fadeUp} className="grid gap-4 border-b border-black/10 pb-6 last:border-b-0 last:pb-0 sm:grid-cols-[124px_1fr]">
      <div className="grid h-[124px] w-[124px] place-items-center overflow-hidden rounded-lg bg-[#f0eeed]">
        <div className={`relative h-full w-full bg-gradient-to-br ${item.imageTone}`} aria-hidden="true">
          <div className="absolute left-1/2 top-[18%] h-[62%] w-[46%] -translate-x-1/2 rounded-t-[44%] rounded-b-[16px] bg-white/80 shadow-xl shadow-black/10" />
        </div>
      </div>

      <div className="flex min-w-0 flex-col justify-between">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-base font-bold leading-tight text-black sm:text-xl">{item.title}</h2>
            <p className="mt-1 text-sm text-black">
              Size: <span className="text-black/60">{item.size}</span>
            </p>
            <p className="mt-1 text-sm text-black">
              Color: <span className="text-black/60">{item.color}</span>
            </p>
          </div>

          <motion.button
            type="button"
            aria-label={`Remove ${item.title}`}
            onClick={() => onRemove(item.id)}
            whileHover={shouldReduceMotion ? undefined : { scale: 1.08 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
            className="grid h-8 w-8 place-items-center rounded-full text-[#ff3333] transition hover:bg-[#ff3333]/10"
          >
            <Trash2 size={20} />
          </motion.button>
        </div>

        <div className="mt-4 flex items-center justify-between gap-4">
          <p className="text-xl font-bold text-black sm:text-2xl">${item.price}</p>

          <div className="flex h-11 min-w-[126px] items-center justify-between rounded-full bg-[#f0f0f0] px-4">
            <motion.button
              type="button"
              aria-label="Decrease quantity"
              onClick={() => onDecrement(item.id)}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.88 }}
              className="grid h-7 w-7 place-items-center rounded-full transition hover:bg-black/5"
            >
              <Minus size={18} />
            </motion.button>
            <span className="text-sm font-medium">{item.quantity}</span>
            <motion.button
              type="button"
              aria-label="Increase quantity"
              onClick={() => onIncrement(item.id)}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.88 }}
              className="grid h-7 w-7 place-items-center rounded-full transition hover:bg-black/5"
            >
              <Plus size={18} />
            </motion.button>
          </div>
        </div>
      </div>
    </motion.article>
  )
}

export default CartItem
