import { motion, useAnimationControls, useInView, useReducedMotion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Crown,
  Dumbbell,
  Gem,
  Globe2,
  Shirt,
  Sparkles,
  Trophy,
  Truck,
  Zap,
} from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import ProductCard from '../../components/ProductCard/ProductCard'
import { brandCollections, brands, brandTestimonials } from '../../data/brands'
import { featuredBrandProducts } from '../../data/brandCollections'
import { fadeUp, scaleIn, staggerContainer } from '../../lib/animations'

const stats = [
  { value: 200, suffix: '+', label: 'Premium Brands' },
  { value: 30, suffix: 'k+', label: 'Products' },
  { value: 100, suffix: 'k+', label: 'Customers' },
  { value: 4.9, suffix: '', label: 'Average Rating' },
]

const features = [
  { title: 'Premium Quality', description: 'Curated labels with refined materials and reliable construction.', icon: Sparkles },
  { title: 'Fast Delivery', description: 'Optimized fulfillment for quick, transparent shipping updates.', icon: Truck },
  { title: 'Authentic Products', description: 'Trusted sourcing from verified brand and retail partners.', icon: BadgeCheck },
  { title: 'Global Fashion Trends', description: 'Fresh seasonal edits inspired by fashion capitals worldwide.', icon: Globe2 },
]

const brandVisuals = [
  { icon: Crown, gradient: 'from-[#f8f6f2] via-white to-[#e9ddc9]', badge: 'luxury' },
  { icon: Shirt, gradient: 'from-[#f7f7f7] via-white to-[#dddddd]', badge: 'minimal' },
  { icon: Gem, gradient: 'from-[#f6f1ea] via-white to-[#d8c7aa]', badge: 'luxury' },
  { icon: Sparkles, gradient: 'from-[#f8f8f8] via-white to-[#d4d4d4]', badge: 'tailored' },
  { icon: Shirt, gradient: 'from-[#f5f5f5] via-white to-[#e1e1e1]', badge: 'essential' },
  { icon: Trophy, gradient: 'from-[#f4f8f5] via-white to-[#cddfd3]', badge: 'sport' },
  { icon: Zap, gradient: 'from-[#f3f6f8] via-white to-[#c9d7e2]', badge: 'sport' },
  { icon: Dumbbell, gradient: 'from-[#f6f6f6] via-white to-[#d5d5d5]', badge: 'active' },
]

function getBrandVisual(index: number) {
  return brandVisuals[index % brandVisuals.length]
}

function BrandsPage() {
  const sliderRef = useRef<HTMLDivElement>(null)

  const scrollProducts = (direction: 'left' | 'right') => {
    sliderRef.current?.scrollBy({
      left: direction === 'left' ? -320 : 320,
      behavior: 'smooth',
    })
  }

  return (
    <main className="overflow-hidden bg-white">
      <section className="relative bg-[#f2f0f1]">
        <div className="mx-auto grid min-h-[560px] max-w-[1240px] items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:px-0">
          <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="relative z-10">
            <motion.p variants={fadeUp} className="text-sm font-semibold uppercase tracking-[0.22em] text-black/60">
              Premium brand universe
            </motion.p>
            <motion.h1 variants={fadeUp} className="mt-4 max-w-[680px] text-[40px] font-black uppercase leading-[0.98] text-black sm:text-6xl lg:text-[72px]">
              Discover World Class Fashion Brands
            </motion.h1>
            <motion.p variants={fadeUp} className="mt-6 max-w-xl text-base leading-7 text-black/60">
              Explore luxury houses, streetwear icons, sportswear leaders, and modern essentials curated for every style.
            </motion.p>
            <motion.div variants={fadeUp} className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#featured-brands" className="inline-flex h-13 items-center justify-center rounded-full bg-black px-8 py-4 text-base font-medium text-white transition hover:bg-black/85">
                Explore Brands
              </a>
              <Link to="/category/casual" className="inline-flex h-13 items-center justify-center rounded-full border border-black/10 bg-white px-8 py-4 text-base font-medium text-black transition hover:border-black/30">
                Shop Collection
              </Link>
            </motion.div>
          </motion.div>

          <motion.div variants={scaleIn} initial="hidden" animate="visible" className="relative grid grid-cols-2 gap-4">
            <FloatingOrb className="absolute -right-8 -top-8 h-24 w-24 rounded-full border border-black/10" />
            {brands.slice(0, 4).map((brand, index) => (
              <div key={brand.slug} className={`min-h-[150px] rounded-[24px] bg-white p-6 shadow-xl shadow-black/5 ${index % 2 ? 'mt-8' : ''}`}>
                <p className="font-serif text-3xl font-bold text-black">{brand.name}</p>
                <p className="mt-3 text-sm text-black/50">{brand.category}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <section id="featured-brands" className="mx-auto max-w-[1240px] px-4 py-16 sm:px-6 sm:py-20 lg:px-0">
        <SectionHeading title="Featured Brands" subtitle="Premium labels selected for quality, culture, and everyday wearability." />
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }} className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {brands.map((brand, index) => {
            const visual = getBrandVisual(index)
            const Icon = visual.icon

            return (
            <motion.article key={brand.slug} variants={fadeUp} whileHover={{ scale: 1.02, y: -2 }} transition={{ duration: 0.3, ease: 'easeOut' }} className="group overflow-hidden rounded-[24px] border border-black/10 bg-white p-5 shadow-sm transition duration-300 hover:border-black/20 hover:shadow-lg hover:shadow-black/10">
              <div className={`relative mb-6 min-h-36 overflow-hidden rounded-[22px] bg-gradient-to-br ${visual.gradient} p-5 transition duration-300 group-hover:brightness-[0.98]`}>
                <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full border border-black/10 bg-white/40" />
                <div className="absolute -bottom-10 left-8 h-24 w-24 rounded-full border border-black/10 bg-white/30" />
                <motion.div
                  whileHover={{ rotate: -4, y: -3 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                  className="relative grid h-16 w-16 place-items-center rounded-2xl border border-black/10 bg-white/80 shadow-sm"
                >
                  <Icon size={34} strokeWidth={1.7} className="text-black" />
                </motion.div>
                <div className="relative mt-5 flex items-end justify-between gap-4">
                  <p className="font-serif text-3xl font-bold leading-none text-black">{brand.name}</p>
                  <span className="rounded-full bg-black/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-black/50">
                    {visual.badge}
                  </span>
                </div>
              </div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-bold text-black">{brand.name}</h3>
                  <p className="mt-1 text-sm font-medium text-black/50">{brand.category}</p>
                </div>
                <span className="rounded-full bg-[#f0f0f0] px-3 py-1 text-sm font-medium text-black">{brand.popularity}%</span>
              </div>
              <p className="mt-4 min-h-12 text-sm leading-6 text-black/60">{brand.description}</p>
              <div className="mt-5 flex items-center justify-between">
                <p className="text-sm font-medium text-black">{brand.productsCount} products</p>
                <Link to="/category/casual" className="rounded-full bg-black px-5 py-2.5 text-sm font-medium text-white transition hover:bg-black/85">
                  View Collection
                </Link>
              </div>
            </motion.article>
            )
          })}
        </motion.div>
      </section>

      <section className="bg-black py-14 text-white">
        <div className="mx-auto grid max-w-[1240px] gap-8 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-0">
          {stats.map((stat) => (
            <CounterCard key={stat.label} {...stat} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-4 py-16 sm:px-6 sm:py-20 lg:px-0">
        <SectionHeading title="Popular Collections" subtitle="Shop by fashion mood, occasion, and lifestyle." />
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
          {brandCollections.map((collection) => (
            <motion.article key={collection.title} whileHover={{ y: -4 }} className="group min-h-[260px] overflow-hidden rounded-[24px] bg-white shadow-sm ring-1 ring-black/10">
              <div className={`h-full bg-gradient-to-br ${collection.tone} p-6 transition duration-500 group-hover:scale-[1.02]`}>
                <h3 className="text-2xl font-bold text-black">{collection.title}</h3>
                <p className="mt-3 text-sm leading-6 text-black/60">{collection.description}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="bg-[#f7f7f7] py-16 sm:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-0">
          <div className="flex items-end justify-between gap-4">
            <SectionHeading title="Featured Products" subtitle="A rotating selection from our most loved labels." align="left" />
            <div className="flex gap-2">
              <button type="button" onClick={() => scrollProducts('left')} className="grid h-10 w-10 place-items-center rounded-full bg-white transition hover:bg-black hover:text-white">
                <ArrowLeft size={20} />
              </button>
              <button type="button" onClick={() => scrollProducts('right')} className="grid h-10 w-10 place-items-center rounded-full bg-white transition hover:bg-black hover:text-white">
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
          <motion.div ref={sliderRef} variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }} className="mt-10 flex snap-x gap-5 overflow-x-auto scroll-smooth pb-3 [&::-webkit-scrollbar]:hidden">
            {featuredBrandProducts.map((product) => (
              <div key={product.id} className="w-[min(260px,calc(100vw-48px))] shrink-0 snap-start">
                <ProductCard product={product} />
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-4 py-16 sm:px-6 sm:py-20 lg:px-0">
        <SectionHeading title="Why Choose Our Brands" subtitle="Every label is selected with quality, authenticity, and relevance in mind." />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <motion.article key={feature.title} whileHover={{ y: -2, scale: 1.01 }} transition={{ duration: 0.3, ease: 'easeOut' }} className="rounded-[24px] border border-black/10 p-6 transition hover:border-black/20 hover:shadow-md hover:shadow-black/5">
              <feature.icon size={28} className="text-black" />
              <h3 className="mt-5 text-xl font-bold text-black">{feature.title}</h3>
              <p className="mt-3 text-sm leading-6 text-black/60">{feature.description}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="overflow-hidden bg-[#f2f0f1] py-16">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-0">
          <SectionHeading title="Trusted By Style Leaders" subtitle="Customers choose SHOP.CO brands for authenticity and range." />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {brandTestimonials.map((item) => (
              <article key={item.name} className="rounded-[24px] bg-white p-6 shadow-sm">
                <p className="text-base leading-7 text-black/60">&quot;{item.quote}&quot;</p>
                <p className="mt-5 font-bold text-black">{item.name}</p>
              </article>
            ))}
          </div>
          <BrandMarquee />
        </div>
      </section>
    </main>
  )
}

type SectionHeadingProps = {
  title: string
  subtitle: string
  align?: 'center' | 'left'
}

function SectionHeading({ title, subtitle, align = 'center' }: SectionHeadingProps) {
  return (
    <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.35 }} className={align === 'center' ? 'text-center' : 'text-left'}>
      <h2 className="text-[32px] font-black uppercase leading-none text-black sm:text-5xl">{title}</h2>
      <p className={`mt-4 max-w-2xl text-base leading-7 text-black/60 ${align === 'center' ? 'mx-auto' : ''}`}>{subtitle}</p>
    </motion.div>
  )
}

function CounterCard({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  return (
    <motion.div ref={ref} variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'} className="text-center">
      <motion.p initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : { opacity: 0 }} className="text-5xl font-black">
        {value}
        {suffix}
      </motion.p>
      <p className="mt-2 text-white/60">{label}</p>
    </motion.div>
  )
}

function FloatingOrb({ className }: { className: string }) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.div animate={shouldReduceMotion ? undefined : { y: [0, -10, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }} className={className} />
  )
}

function BrandMarquee() {
  const controls = useAnimationControls()
  const shouldReduceMotion = useReducedMotion()
  const items = [...brands, ...brands]

  useEffect(() => {
    if (!shouldReduceMotion) {
      void controls.start({ x: '-50%', transition: { duration: 24, repeat: Infinity, ease: 'linear' } })
    }
  }, [controls, shouldReduceMotion])

  return (
    <div className="mt-12 overflow-hidden">
      <motion.div animate={controls} className="flex min-w-max gap-10">
        {items.map((brand, index) => (
          <p key={`${brand.slug}-${index}`} className="shrink-0 text-3xl font-black uppercase text-black/20">
            {brand.name}
          </p>
        ))}
      </motion.div>
    </div>
  )
}

export default BrandsPage
