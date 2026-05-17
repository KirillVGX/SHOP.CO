import { motion, useReducedMotion } from 'framer-motion'
import { Check } from 'lucide-react'
import { useState } from 'react'

const colors = [
  { name: 'Green', className: 'bg-[#00c12b]' },
  { name: 'Red', className: 'bg-[#f50606]' },
  { name: 'Yellow', className: 'bg-[#f5dd06]' },
  { name: 'Orange', className: 'bg-[#f57906]' },
  { name: 'Cyan', className: 'bg-[#06caf5]' },
  { name: 'Blue', className: 'bg-[#063af5]' },
  { name: 'Purple', className: 'bg-[#7d06f5]' },
  { name: 'Pink', className: 'bg-[#f506a4]' },
  { name: 'White', className: 'bg-white' },
  { name: 'Black', className: 'bg-black' },
]

function ColorFilter() {
  const [activeColor, setActiveColor] = useState('Blue')
  const shouldReduceMotion = useReducedMotion()

  return (
    <div className="grid grid-cols-5 gap-4">
      {colors.map((color) => {
        const active = activeColor === color.name
        const darkCheck = color.name === 'White' || color.name === 'Yellow' || color.name === 'Cyan'

        return (
          <motion.button
            key={color.name}
            type="button"
            aria-label={color.name}
            onClick={() => setActiveColor(color.name)}
            whileHover={shouldReduceMotion ? undefined : { scale: 1.08 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
            className={`grid h-[37px] w-[37px] place-items-center rounded-full border border-black/20 ${color.className}`}
          >
            {active && <Check size={18} className={darkCheck ? 'text-black' : 'text-white'} strokeWidth={3} />}
          </motion.button>
        )
      })}
    </div>
  )
}

export default ColorFilter
