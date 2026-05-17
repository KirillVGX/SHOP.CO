import { motion, useReducedMotion } from 'framer-motion'
import { ChevronRight, SlidersHorizontal, X } from 'lucide-react'
import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ProductGallery from '../../components/ProductGallery/ProductGallery'
import ProductInfo from '../../components/ProductInfo/ProductInfo'
import ProductTabs from '../../components/ProductTabs/ProductTabs'
import ReviewCard from '../../components/ReviewCard/ReviewCard'
import { productReviews } from '../../data/reviews'
import { allProducts } from '../../data/products'
import { fadeUp, staggerContainer } from '../../lib/animations'
import ProductRecommendations from '../../sections/ProductRecommendations/ProductRecommendations'

const breadcrumbs = ['Home', 'Shop', 'Men', 'T-shirts']

function ProductDetails() {
  const { id = '' } = useParams()
  const [visibleReviews, setVisibleReviews] = useState(6)
  const [reviewFormOpen, setReviewFormOpen] = useState(false)
  const [reviewName, setReviewName] = useState('')
  const [reviewText, setReviewText] = useState('')
  const shouldReduceMotion = useReducedMotion()

  const product = allProducts.find((item) => item.slug === id || item.id === id)
  const canLoadMore = visibleReviews < productReviews.length

  if (!product) {
    return (
      <main className="mx-auto max-w-[1240px] px-4 py-20 text-center">
        <h1 className="text-4xl font-black text-black">Product Not Found</h1>
        <Link to="/" className="mt-6 inline-flex rounded-full bg-black px-6 py-3 text-white">Back home</Link>
      </main>
    )
  }

  return (
    <main className="bg-white">
        <nav className="mx-auto flex max-w-[1240px] items-center gap-1 px-4 py-6 text-sm text-black/60 sm:px-6 lg:px-0" aria-label="Breadcrumb">
          {breadcrumbs.map((item, index) => (
            <span key={item} className="flex items-center gap-1">
              <Link to={index === 0 ? '/' : index === 1 ? '/category/casual' : '#'} className="transition hover:text-black">
                {item}
              </Link>
              {index < breadcrumbs.length - 1 && <ChevronRight size={16} aria-hidden="true" />}
            </span>
          ))}
        </nav>

        <motion.section
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mx-auto grid max-w-[1240px] gap-8 px-4 pb-12 sm:px-6 lg:grid-cols-2 lg:gap-10 lg:px-0"
        >
          <ProductGallery images={product.images} />
          <ProductInfo product={product} />
        </motion.section>

        <ProductTabs product={product} />

        <section className="mx-auto max-w-[1240px] px-4 pt-8 sm:px-6 lg:px-0">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-2xl font-bold text-black">
              All Reviews <span className="text-base font-normal text-black/60">(451)</span>
            </h2>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                aria-label="Filter reviews"
                className="grid h-12 w-12 place-items-center rounded-full bg-[#f0f0f0] transition hover:bg-black hover:text-white"
              >
                <SlidersHorizontal size={20} />
              </button>
              <select className="hidden h-12 rounded-full bg-[#f0f0f0] px-5 text-base font-medium outline-none transition hover:bg-black/10 sm:block">
                <option>Latest</option>
                <option>Highest Rated</option>
                <option>Lowest Rated</option>
              </select>
              <motion.button
                type="button"
                onClick={() => setReviewFormOpen(true)}
                whileHover={shouldReduceMotion ? undefined : { scale: 1.03 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                className="h-12 rounded-full bg-black px-6 text-base font-medium text-white transition hover:bg-black/85"
              >
                Write a Review
              </motion.button>
            </div>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="mt-6 grid gap-5 md:grid-cols-2"
          >
            {productReviews.slice(0, visibleReviews).map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </motion.div>

          {canLoadMore && (
            <div className="mt-9 flex justify-center">
              <motion.button
                type="button"
                onClick={() => setVisibleReviews((value) => Math.min(value + 6, productReviews.length))}
                whileHover={shouldReduceMotion ? undefined : { scale: 1.04 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                className="h-[52px] w-full max-w-[230px] rounded-full border border-black/10 bg-white text-base font-medium text-black transition hover:border-black/30 hover:bg-black hover:text-white"
              >
                Load More Reviews
              </motion.button>
            </div>
          )}
        </section>

        <ProductRecommendations />
        {reviewFormOpen && (
          <div className="fixed inset-0 z-[80] grid place-items-center bg-black/40 px-4">
            <form
              onSubmit={(event) => {
                event.preventDefault()
                setReviewFormOpen(false)
                setReviewName('')
                setReviewText('')
              }}
              className="w-full max-w-lg rounded-[20px] bg-white p-6"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-black">Write a Review</h2>
                <button type="button" onClick={() => setReviewFormOpen(false)} className="grid h-9 w-9 place-items-center rounded-full bg-[#f0f0f0]">
                  <X size={18} />
                </button>
              </div>
              <input value={reviewName} onChange={(event) => setReviewName(event.target.value)} placeholder="Your name" className="mt-5 h-12 w-full rounded-xl bg-[#f0f0f0] px-4 outline-none" />
              <textarea value={reviewText} onChange={(event) => setReviewText(event.target.value)} placeholder="Your review" className="mt-3 min-h-32 w-full rounded-xl bg-[#f0f0f0] p-4 outline-none" />
              <button type="submit" className="mt-4 h-12 w-full rounded-full bg-black text-white">Submit Review</button>
            </form>
          </div>
        )}
    </main>
  )
}

export default ProductDetails
