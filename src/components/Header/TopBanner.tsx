import { motion } from 'framer-motion'
import { X } from 'lucide-react'

function TopBanner() {
  return (
    <motion.aside
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="bg-black text-white"
      aria-label="Promotional offer"
    >
      <div className="relative mx-auto flex h-10 max-w-[1240px] items-center justify-center px-10 text-center text-xs sm:text-sm">
        <p className="leading-none">
          Sign up and get 20% off to your first order.{' '}
          <a href="#signup" className="font-medium underline underline-offset-2">
            Sign Up Now
          </a>
        </p>

        <button
          type="button"
          aria-label="Close promotional banner"
          className="absolute right-4 grid h-6 w-6 place-items-center rounded-full text-white transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/60 sm:right-0"
        >
          <X size={18} strokeWidth={2} />
        </button>
      </div>
    </motion.aside>
  )
}

export default TopBanner
