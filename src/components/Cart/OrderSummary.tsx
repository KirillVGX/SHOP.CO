import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Tag } from 'lucide-react'
import { useState } from 'react'
import { fadeUp } from '../../lib/animations'

type OrderSummaryProps = {
  subtotal: number
}

function OrderSummary({ subtotal }: OrderSummaryProps) {
  const shouldReduceMotion = useReducedMotion()
  const [promoCode, setPromoCode] = useState('')
  const [promoMessage, setPromoMessage] = useState('')
  const [promoError, setPromoError] = useState('')
  const [promoApplied, setPromoApplied] = useState(false)
  const baseDiscount = Math.round(subtotal * 0.2)
  const promoDiscount = promoApplied ? Math.round(subtotal * 0.2) : 0
  const deliveryFee = subtotal > 0 ? 15 : 0
  const total = Math.max(0, subtotal - baseDiscount - promoDiscount + deliveryFee)

  const applyPromo = () => {
    if (promoCode.trim().toUpperCase() === 'SHOP20') {
      setPromoApplied(true)
      setPromoMessage('Promo code applied.')
      setPromoError('')
      return
    }

    setPromoApplied(false)
    setPromoMessage('')
    setPromoError('Invalid promo code.')
  }

  return (
    <motion.aside
      variants={fadeUp}
      initial="hidden"
      animate="visible"
      transition={{ delay: 0.15 }}
      className="rounded-[20px] border border-black/10 bg-white p-5 sm:p-6"
    >
      <h2 className="text-xl font-bold text-black sm:text-2xl">Order Summary</h2>

      <div className="mt-6 space-y-5 border-b border-black/10 pb-5">
        <SummaryRow label="Subtotal" value={`$${subtotal}`} />
        <SummaryRow label="Discount (-20%)" value={`-$${baseDiscount + promoDiscount}`} tone="discount" />
        <SummaryRow label="Delivery Fee" value={`$${deliveryFee}`} />
      </div>

      <div className="mt-5 flex items-center justify-between">
        <p className="text-xl text-black">Total</p>
        <p className="text-2xl font-bold text-black">${total}</p>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-[1fr_119px]">
        <label className="flex h-12 items-center gap-3 rounded-full bg-[#f0f0f0] px-4 text-black/40">
          <Tag size={20} aria-hidden="true" />
          <span className="sr-only">Promo code</span>
          <input
            type="text"
            value={promoCode}
            onChange={(event) => setPromoCode(event.target.value)}
            placeholder="Add promo code"
            className="h-full min-w-0 flex-1 bg-transparent text-sm text-black outline-none placeholder:text-black/40"
          />
        </label>
        <motion.button
          type="button"
          onClick={applyPromo}
          whileHover={shouldReduceMotion ? undefined : { scale: 1.03 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
          className="h-12 rounded-full bg-black px-6 text-sm font-medium text-white transition hover:bg-black/85"
        >
          Apply
        </motion.button>
      </div>
      {promoError && <p className="mt-2 text-sm text-[#ff3333]">{promoError}</p>}
      {promoMessage && <p className="mt-2 text-sm text-[#01ab31]">{promoMessage}</p>}

      <motion.button
        type="button"
        onClick={() => window.alert('Checkout page is not available yet.')}
        whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
        whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
        className="mt-6 inline-flex h-[54px] w-full items-center justify-center gap-3 rounded-full bg-black px-8 text-base font-medium text-white transition hover:bg-black/85"
      >
        Go to Checkout
        <ArrowRight size={20} />
      </motion.button>
    </motion.aside>
  )
}

type SummaryRowProps = {
  label: string
  value: string
  tone?: 'default' | 'discount'
}

function SummaryRow({ label, value, tone = 'default' }: SummaryRowProps) {
  return (
    <div className="flex items-center justify-between">
      <p className="text-xl text-black/60">{label}</p>
      <p className={`text-xl font-bold ${tone === 'discount' ? 'text-[#ff3333]' : 'text-black'}`}>{value}</p>
    </div>
  )
}

export default OrderSummary
