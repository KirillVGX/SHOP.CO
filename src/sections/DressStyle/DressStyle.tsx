import { motion, useReducedMotion } from 'framer-motion'
import { fadeUp, scaleIn, staggerContainer } from '../../lib/animations'

const styles = [
  {
    name: 'Casual',
    size: 'md:col-span-1 lg:col-span-5',
    gradient: 'from-[#f8f8f8] via-[#eeeeee] to-[#d9d9d9]',
  },
  {
    name: 'Formal',
    size: 'md:col-span-1 lg:col-span-7',
    gradient: 'from-[#fbfbfb] via-[#ececec] to-[#cfcfcf]',
  },
  {
    name: 'Party',
    size: 'md:col-span-1 lg:col-span-7',
    gradient: 'from-[#fafafa] via-[#eeeeee] to-[#d6d0ca]',
  },
  {
    name: 'Gym',
    size: 'md:col-span-1 lg:col-span-5',
    gradient: 'from-[#f7f7f7] via-[#e8e8e8] to-[#c8c8c8]',
  },
]

function DressStyle() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section className="bg-white pt-16 sm:pt-20">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-0">
        <motion.div
          variants={scaleIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.18 }}
          className="rounded-[28px] bg-[#f0f0f0] px-6 py-10 sm:rounded-[40px] sm:px-10 sm:py-[70px] lg:px-16"
        >
          <motion.h2
            variants={fadeUp}
            className="text-center text-[32px] font-black uppercase leading-none tracking-normal text-black sm:text-[40px] lg:text-5xl"
          >
            Browse By Dress Style
          </motion.h2>

          <motion.div
            variants={staggerContainer}
            className="mt-8 grid gap-4 md:grid-cols-2 lg:mt-16 lg:grid-cols-12 lg:gap-5"
          >
            {styles.map((style) => (
              <motion.article
                variants={fadeUp}
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                key={style.name}
                className={`${style.size} group relative min-h-[190px] overflow-hidden rounded-[20px] bg-white p-6 sm:min-h-[240px] lg:min-h-[289px] lg:p-9`}
              >
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${style.gradient}`}
                  whileHover={shouldReduceMotion ? undefined : { scale: 1.04 }}
                  transition={{ duration: 0.55, ease: 'easeOut' }}
                />
                <div className="absolute bottom-[-20%] right-[-6%] h-[110%] w-[62%] rounded-t-full bg-white/70 shadow-2xl shadow-black/10 transition duration-500 group-hover:scale-105" />
                <div className="absolute bottom-0 right-[18%] h-[58%] w-[18%] rounded-t-full bg-black/10 transition duration-500 group-hover:scale-105" />
                <div className="relative z-10 text-[24px] font-bold leading-none text-black sm:text-[28px] lg:text-[36px]">
                  {style.name}
                </div>
              </motion.article>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default DressStyle
