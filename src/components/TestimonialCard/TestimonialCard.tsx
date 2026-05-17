import { motion, useReducedMotion } from 'framer-motion'
import { Check, Star } from 'lucide-react'
import type { Testimonial } from '../../data/testimonials'
import { fadeUp } from '../../lib/animations'

type TestimonialCardProps = {
  testimonial: Testimonial
}

function TestimonialCard({ testimonial }: TestimonialCardProps) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.article
      variants={fadeUp}
      whileHover={shouldReduceMotion ? undefined : { y: -2 }}
      className="min-h-[240px] w-[min(400px,calc(100vw-48px))] shrink-0 snap-start rounded-[20px] border border-black/10 bg-white p-6 transition-shadow hover:shadow-md hover:shadow-black/5 md:w-[calc((100%-20px)/2)] lg:w-[400px]"
    >
      <div className="flex items-center gap-1" aria-label={`${testimonial.rating} out of 5 stars`}>
        {Array.from({ length: 5 }).map((_, index) => (
          <Star
            key={index}
            size={22}
            className={index < testimonial.rating ? 'fill-[#ffc633] text-[#ffc633]' : 'fill-[#e5e5e5] text-[#e5e5e5]'}
            strokeWidth={0}
            aria-hidden="true"
          />
        ))}
      </div>

      <div className="mt-4 flex items-center gap-2">
        <h3 className="text-xl font-bold leading-none text-black">{testimonial.name}</h3>
        {testimonial.verified && (
          <span className="grid h-[22px] w-[22px] place-items-center rounded-full bg-[#01ab31]" aria-label="Verified customer">
            <Check size={14} className="text-white" strokeWidth={3} aria-hidden="true" />
          </span>
        )}
      </div>

      <p className="mt-3 text-base leading-[1.38] text-black/60">&quot;{testimonial.review}&quot;</p>
    </motion.article>
  )
}

export default TestimonialCard
