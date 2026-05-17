import { motion, useReducedMotion } from 'framer-motion'
import { ChevronRight, SlidersHorizontal } from 'lucide-react'
import ColorFilter from './ColorFilter'
import FilterSection from './FilterSection'
import PriceFilter from './PriceFilter'
import SizeFilter from './SizeFilter'

const categories = [
  { label: 'T-shirts', slug: 't-shirts' },
  { label: 'Shorts', slug: 'shorts' },
  { label: 'Shirts', slug: 'shirts' },
  { label: 'Hoodies', slug: 'hoodies' },
  { label: 'Jeans', slug: 'jeans' },
]
const dressStyles = ['Casual', 'Formal', 'Party', 'Gym']

type FiltersSidebarProps = {
  onApply?: () => void
  onReset?: () => void
  minPrice: number
  maxPrice: number
  selectedMinPrice: number
  selectedMaxPrice: number
  onMinPriceChange: (value: number) => void
  onMaxPriceChange: (value: number) => void
}

function FiltersSidebar({
  onApply,
  onReset,
  minPrice,
  maxPrice,
  selectedMinPrice,
  selectedMaxPrice,
  onMinPriceChange,
  onMaxPriceChange,
}: FiltersSidebarProps) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.aside
      initial={{ opacity: 0, x: shouldReduceMotion ? 0 : -24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      className="rounded-[20px] border border-black/10 bg-white px-6 py-5"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-black">Filters</h2>
        <SlidersHorizontal size={20} className="text-black/40" aria-hidden="true" />
      </div>

      <section className="mt-6 border-t border-black/10 py-5">
        <ul className="space-y-5">
          {categories.map((category) => (
            <li key={category.slug}>
              <a href={`/category/${category.slug}`} className="flex items-center justify-between text-base text-black/60 transition hover:text-black">
                {category.label}
                <ChevronRight size={16} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </section>

      <FilterSection title="Price">
        <PriceFilter
          minPrice={minPrice}
          maxPrice={maxPrice}
          selectedMinPrice={selectedMinPrice}
          selectedMaxPrice={selectedMaxPrice}
          onMinChange={onMinPriceChange}
          onMaxChange={onMaxPriceChange}
        />
      </FilterSection>

      <FilterSection title="Colors">
        <ColorFilter />
      </FilterSection>

      <FilterSection title="Size">
        <SizeFilter />
      </FilterSection>

      <FilterSection title="Dress Style">
        <ul className="space-y-5">
          {dressStyles.map((style) => (
            <li key={style}>
              <a href={`/category/${style.toLowerCase()}`} className="flex items-center justify-between text-base text-black/60 transition hover:text-black">
                {style}
                <ChevronRight size={16} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </FilterSection>

      <motion.button
        type="button"
        onClick={onApply}
        whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
        whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
        className="mt-2 h-12 w-full rounded-full bg-black text-sm font-medium text-white transition hover:bg-black/85"
      >
        Apply Filter
      </motion.button>
      <button
        type="button"
        onClick={onReset}
        className="mt-3 h-12 w-full rounded-full border border-black/10 text-sm font-medium text-black transition hover:bg-black hover:text-white"
      >
        Reset Filters
      </button>
    </motion.aside>
  )
}

export default FiltersSidebar
