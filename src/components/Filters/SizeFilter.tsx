import { motion, useReducedMotion } from 'framer-motion'
import { useState } from 'react'

const sizes = ['XX-Small', 'X-Small', 'Small', 'Medium', 'Large', 'X-Large', 'XX-Large', '3X-Large', '4X-Large']

function SizeFilter() {
  const [activeSize, setActiveSize] = useState('Large')
  const shouldReduceMotion = useReducedMotion()

  return (
    <div className="flex flex-wrap gap-2">
      {sizes.map((size) => {
        const active = activeSize === size

        return (
          <motion.button
            key={size}
            type="button"
            onClick={() => setActiveSize(size)}
            whileHover={shouldReduceMotion ? undefined : { scale: 1.04 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
            className={[
              'rounded-full px-5 py-2.5 text-sm transition',
              active ? 'bg-black text-white' : 'bg-[#f0f0f0] text-black/60 hover:text-black',
            ].join(' ')}
          >
            {size}
          </motion.button>
        )
      })}
    </div>
  )
}

export default SizeFilter
