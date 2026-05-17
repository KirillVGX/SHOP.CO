import { motion, useAnimationControls, useReducedMotion } from 'framer-motion'
import { brands as brandItems } from '../../data/brands'

const brandStyles = [
  {
    name: 'VERSACE',
    className: 'font-serif text-[28px] sm:text-[34px] lg:text-[40px]',
  },
  {
    name: 'ZARA',
    className: 'font-serif text-[36px] font-medium tracking-[-0.08em] sm:text-[46px] lg:text-[56px]',
  },
  {
    name: 'GUCCI',
    className: 'font-serif text-[30px] tracking-[0.08em] sm:text-[38px] lg:text-[44px]',
  },
  {
    name: 'PRADA',
    className: 'font-serif text-[30px] tracking-[0.08em] sm:text-[38px] lg:text-[44px]',
  },
  {
    name: 'Calvin Klein',
    className: 'font-sans text-[26px] font-light tracking-[-0.06em] sm:text-[34px] lg:text-[42px]',
  },
]

function BrandStrip() {
  const controls = useAnimationControls()
  const shouldReduceMotion = useReducedMotion()
  const brands = brandItems.map((item) => brandStyles.find((brand) => brand.name.toLowerCase() === item.name.toLowerCase()) ?? {
    name: item.name,
    className: 'font-serif text-[28px] sm:text-[34px] lg:text-[40px]',
  })
  const marqueeBrands = [...brands, ...brands]

  const startMarquee = () => {
    if (shouldReduceMotion) return

    void controls.start({
      x: '-50%',
      transition: {
        duration: 22,
        ease: 'linear',
        repeat: Infinity,
      },
    })
  }

  return (
    <section className="overflow-hidden bg-black text-white" aria-label="Featured brands">
      <div className="mx-auto flex min-h-[146px] max-w-[1240px] items-center px-4 py-8 sm:min-h-[122px] sm:px-6 md:py-0 lg:px-0">
        <motion.div
          className="flex min-w-max items-center gap-x-10 md:gap-x-16 lg:gap-x-20"
          animate={controls}
          initial={{ x: 0 }}
          onViewportEnter={startMarquee}
          onHoverStart={() => controls.stop()}
          onHoverEnd={startMarquee}
        >
          {marqueeBrands.map((brand, index) => (
            <p key={`${brand.name}-${index}`} className={`${brand.className} shrink-0`}>
              {brand.name}
            </p>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default BrandStrip
