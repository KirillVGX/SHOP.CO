import { motion, useReducedMotion } from 'framer-motion'
import { fadeUp, scaleIn, staggerContainer } from '../lib/animations'

const stats = [
  {
    value: '200+',
    label: 'International Brands',
  },
  {
    value: '2,000+',
    label: 'High-Quality Products',
  },
  {
    value: '30,000+',
    label: 'Happy Customers',
  },
]

function Hero() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section className="overflow-hidden bg-[#f2f0f1]" aria-labelledby="hero-title">
      <div className="mx-auto grid min-h-[663px] max-w-[1440px] items-center px-4 pt-10 sm:px-8 md:min-h-[640px] md:grid-cols-[1fr_0.92fr] md:gap-6 md:pt-0 lg:px-[100px]">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="z-10 mx-auto max-w-[620px] text-center md:mx-0 md:text-left"
        >
          <motion.h1
            variants={fadeUp}
            id="hero-title"
            className="text-[36px] font-black uppercase leading-[0.95] tracking-normal text-black sm:text-[48px] md:text-[54px] lg:text-[64px]"
          >
            Find clothes that matches your style
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mx-auto mt-5 max-w-[545px] text-sm leading-[1.55] text-black/60 sm:text-base md:mx-0 md:mt-8"
          >
            Browse through our diverse range of meticulously crafted garments,
            designed to bring out your individuality and cater to your sense of
            style.
          </motion.p>

          <motion.a
            variants={fadeUp}
            whileHover={shouldReduceMotion ? undefined : { scale: 1.03 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
            href="#shop"
            className="mt-6 inline-flex min-h-[52px] w-full items-center justify-center rounded-full bg-black px-14 text-base font-medium text-white transition hover:bg-black/85 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2 sm:w-auto md:mt-8"
          >
            Shop Now
          </motion.a>

          <motion.dl
            variants={staggerContainer}
            className="mx-auto mt-8 grid max-w-[596px] grid-cols-2 gap-y-5 text-left sm:grid-cols-3 md:mx-0 md:mt-12"
          >
            {stats.map((item, index) => (
              <motion.div
                variants={fadeUp}
                key={item.label}
                className={[
                  'px-4 first:pl-0 sm:px-8 sm:first:pl-0',
                  index === 1
                    ? 'border-l border-black/10 sm:border-r'
                    : '',
                  index === 2
                    ? 'col-span-2 justify-self-center sm:col-span-1 sm:justify-self-auto'
                    : '',
                ].join(' ')}
              >
                <dt className="text-[28px] font-bold leading-none text-black sm:text-[34px] lg:text-[40px]">
                  {item.value}
                </dt>
                <dd className="mt-2 text-xs leading-5 text-black/60 sm:text-base">
                  {item.label}
                </dd>
              </motion.div>
            ))}
          </motion.dl>
        </motion.div>

        <motion.div
          variants={scaleIn}
          initial="hidden"
          animate="visible"
          className="relative mt-8 flex min-h-[330px] items-end justify-center md:mt-0 md:min-h-[640px] md:self-end"
        >
          <FloatingStar className="absolute right-2 top-5 h-11 w-11 text-black sm:right-12 sm:top-12 sm:h-16 sm:w-16 md:right-0 lg:-right-8 lg:top-[86px] lg:h-[104px] lg:w-[104px]" />
          <FloatingStar className="absolute left-4 top-[44%] h-8 w-8 text-black sm:left-10 sm:h-12 sm:w-12 md:left-0 lg:left-[-42px] lg:h-14 lg:w-14" />

          <img
            src="/hero-image.jpg"
            alt="A stylish couple wearing modern casual clothes"
            className="h-[360px] w-full max-w-[520px] object-contain object-bottom sm:h-[460px] md:h-[640px] md:max-w-none lg:h-[663px]"
          />
        </motion.div>
      </div>
    </section>
  )
}

type StarProps = {
  className: string
}

function Star({ className }: StarProps) {
  return (
    <svg className={className} viewBox="0 0 104 104" fill="none" aria-hidden="true">
      <path
        d="M52 0C55.9 31.4 72.6 48.1 104 52C72.6 55.9 55.9 72.6 52 104C48.1 72.6 31.4 55.9 0 52C31.4 48.1 48.1 31.4 52 0Z"
        fill="currentColor"
      />
    </svg>
  )
}

function FloatingStar({ className }: StarProps) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.div
      animate={shouldReduceMotion ? undefined : { y: [0, -10, 0], rotate: [0, 3, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      className={className}
    >
      <Star className="h-full w-full" />
    </motion.div>
  )
}

export default Hero
