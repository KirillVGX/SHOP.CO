import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useRef } from 'react'
import TestimonialCard from '../../components/TestimonialCard/TestimonialCard'
import { testimonials } from '../../data/testimonials'
import { fadeUp, staggerContainer } from '../../lib/animations'

function Testimonials() {
  const scrollRef = useRef<HTMLDivElement>(null)

  const scrollTestimonials = (direction: 'left' | 'right') => {
    const container = scrollRef.current
    if (!container) return

    const cardWidth = container.querySelector('article')?.clientWidth ?? 400
    const gap = 20

    container.scrollBy({
      left: direction === 'left' ? -(cardWidth + gap) : cardWidth + gap,
      behavior: 'smooth',
    })
  }

  return (
    <section className="overflow-hidden bg-white pb-24 pt-16 sm:pb-28 sm:pt-20">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-0">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
          className="flex items-end justify-between gap-6"
        >
          <h2 className="max-w-[660px] text-[32px] font-black uppercase leading-none tracking-normal text-black sm:text-[40px] lg:text-5xl">
            Our Happy Customers
          </h2>

          <div className="flex shrink-0 items-center gap-3">
            <button
              type="button"
              aria-label="Previous testimonials"
              onClick={() => scrollTestimonials('left')}
              className="grid h-10 w-10 place-items-center rounded-full transition hover:bg-black/5 focus:outline-none focus:ring-2 focus:ring-black/20"
            >
              <ArrowLeft size={24} strokeWidth={2} />
            </button>
            <button
              type="button"
              aria-label="Next testimonials"
              onClick={() => scrollTestimonials('right')}
              className="grid h-10 w-10 place-items-center rounded-full transition hover:bg-black/5 focus:outline-none focus:ring-2 focus:ring-black/20"
            >
              <ArrowRight size={24} strokeWidth={2} />
            </button>
          </div>
        </motion.div>

        <div className="relative mt-10 overflow-visible">
          <motion.div
            ref={scrollRef}
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="-mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-4 pb-3 sm:-mx-10 sm:px-10 md:-mx-[90px] md:px-[90px] lg:-mx-[210px] lg:px-[210px] [&::-webkit-scrollbar]:hidden"
          >
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
