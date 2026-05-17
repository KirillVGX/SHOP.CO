import { motion, useReducedMotion } from 'framer-motion'
import { BadgeCheck, Ellipsis, Star } from 'lucide-react'
import type { ProductReview } from '../../data/reviews'
import { fadeUp } from '../../lib/animations'

type ReviewCardProps = {
  review: ProductReview
}

function ReviewCard({ review }: ReviewCardProps) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.article
      variants={fadeUp}
      whileHover={shouldReduceMotion ? undefined : { y: -4 }}
      className="relative rounded-[20px] border border-black/10 bg-white p-6 transition-shadow hover:shadow-xl hover:shadow-black/5"
    >
      <button
        type="button"
        aria-label="Review options"
        className="absolute right-6 top-6 grid h-8 w-8 place-items-center rounded-full text-black/40 transition hover:bg-black/5 hover:text-black"
      >
        <Ellipsis size={22} />
      </button>

      <div className="flex items-center gap-1" aria-label={`${review.rating} out of 5 stars`}>
        {Array.from({ length: 5 }).map((_, index) => (
          <Star
            key={index}
            size={20}
            className={index < review.rating ? 'fill-[#ffc633] text-[#ffc633]' : 'fill-[#e5e5e5] text-[#e5e5e5]'}
            strokeWidth={0}
            aria-hidden="true"
          />
        ))}
      </div>

      <div className="mt-4 flex items-center gap-2">
        <h3 className="text-xl font-bold leading-none text-black">{review.name}</h3>
        {review.verified && <BadgeCheck size={20} className="fill-[#01ab31] text-white" aria-label="Verified customer" />}
      </div>

      <p className="mt-3 text-base leading-[1.38] text-black/60">&quot;{review.review}&quot;</p>
      <p className="mt-6 text-base font-medium text-black/60">{review.date}</p>
    </motion.article>
  )
}

export default ReviewCard
