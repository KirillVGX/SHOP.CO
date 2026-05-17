import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronDown, ChevronRight, SlidersHorizontal, X } from 'lucide-react'
import { useRef, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import FiltersSidebar from '../../components/Filters/FiltersSidebar'
import Pagination from '../../components/Pagination/Pagination'
import ProductCard from '../../components/ProductCard/ProductCard'
import { allProducts } from '../../data/products'
import { fadeUp, staggerContainer } from '../../lib/animations'

function CategoryPage() {
  const { slug = 'casual' } = useParams()
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q')?.trim().toLowerCase() ?? ''

  return <CategoryPageContent key={`${slug}-${query}`} slug={slug} query={query} />
}

type CategoryPageContentProps = {
  slug: string
  query: string
}

function CategoryPageContent({ slug, query }: CategoryPageContentProps) {
  const navigate = useNavigate()
  const [filtersOpen, setFiltersOpen] = useState(false)
  const shouldReduceMotion = useReducedMotion()
  const minPrice = Math.min(...allProducts.map((product) => product.price), 0)
  const maxPrice = Math.max(...allProducts.map((product) => product.price), 500)
  const defaultMinPrice = 50
  const defaultMaxPrice = 200
  const [draftMinPrice, setDraftMinPrice] = useState(defaultMinPrice)
  const [draftMaxPrice, setDraftMaxPrice] = useState(defaultMaxPrice)
  const [appliedMinPrice, setAppliedMinPrice] = useState(defaultMinPrice)
  const [appliedMaxPrice, setAppliedMaxPrice] = useState(defaultMaxPrice)
  const [currentPage, setCurrentPage] = useState(1)
  const productsTopRef = useRef<HTMLDivElement>(null)
  const title = slug
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')

  const itemsPerPage = 9
  const filteredProducts = allProducts
    .filter((product) => {
      if (slug === 'search') {
        if (!query) return true
        const searchable = [
          product.name,
          product.category,
          product.brand,
          product.dressStyle,
          product.description,
          ...product.colors,
        ].join(' ').toLowerCase()

        return searchable.includes(query)
      }
      if (slug === 'sale') return Boolean(product.discount)
      if (slug === 'new-arrivals') return product.isNew
      if (slug === 'top-selling') return product.isTopSelling
      return product.dressStyle === slug || product.category === slug
    })
    .filter((product) => product.price >= appliedMinPrice && product.price <= appliedMaxPrice)
    .sort((a, b) => b.popularity - a.popularity)
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage)
  const safeCurrentPage = Math.min(currentPage, Math.max(totalPages, 1))
  const startIndex = (safeCurrentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const visibleProducts = filteredProducts.slice(startIndex, endIndex)
  const heading = slug === 'search' && query ? `Search results for "${query}"` : title
  const showingText = filteredProducts.length === 0
    ? 'Showing 0 Products'
    : `Showing ${startIndex + 1}-${Math.min(endIndex, filteredProducts.length)} of ${filteredProducts.length} Products`
  const changePage = (page: number) => {
    setCurrentPage(Math.min(Math.max(page, 1), Math.max(totalPages, 1)))
    productsTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
  const applyFilters = () => {
    setAppliedMinPrice(draftMinPrice)
    setAppliedMaxPrice(draftMaxPrice)
    setCurrentPage(1)
    setFiltersOpen(false)
  }
  const resetFilters = () => {
    setDraftMinPrice(minPrice)
    setDraftMaxPrice(maxPrice)
    setAppliedMinPrice(minPrice)
    setAppliedMaxPrice(maxPrice)
    setCurrentPage(1)
    setFiltersOpen(false)
  }
  const filterProps = {
    minPrice,
    maxPrice,
    selectedMinPrice: draftMinPrice,
    selectedMaxPrice: draftMaxPrice,
    onMinPriceChange: setDraftMinPrice,
    onMaxPriceChange: setDraftMaxPrice,
    onApply: applyFilters,
    onReset: resetFilters,
  }

  return (
    <main className="bg-white">
      <div className="mx-auto max-w-[1240px] px-4 pb-20 sm:px-6 lg:px-0">
        <nav className="flex items-center gap-1 border-t border-black/10 py-6 text-sm text-black/60" aria-label="Breadcrumb">
          <Link to="/" className="transition hover:text-black">
            Home
          </Link>
          <ChevronRight size={16} aria-hidden="true" />
          <Link to={`/category/${slug}${query ? `?q=${encodeURIComponent(query)}` : ''}`} className="transition hover:text-black">
            {heading}
          </Link>
        </nav>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="grid gap-5 lg:grid-cols-[295px_1fr]"
        >
          <div className="hidden lg:block">
            <FiltersSidebar {...filterProps} />
          </div>

          <section ref={productsTopRef}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h1 className="text-[32px] font-bold leading-none text-black sm:text-[40px]">
                {heading}
              </h1>

              <div className="flex items-center gap-3">
                <p className="hidden text-base text-black/60 sm:block">
                  {showingText}
                </p>
                <button
                  type="button"
                  className="hidden items-center gap-1 text-base text-black/60 transition hover:text-black sm:flex"
                >
                  Sort by: <span className="font-medium text-black">Most Popular</span>
                  <ChevronDown size={16} aria-hidden="true" />
                </button>
                <motion.button
                  type="button"
                  aria-label="Open filters"
                  onClick={() => setFiltersOpen(true)}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
                  className="grid h-10 w-10 place-items-center rounded-full bg-[#f0f0f0] transition hover:bg-black hover:text-white lg:hidden"
                >
                  <SlidersHorizontal size={20} />
                </motion.button>
              </div>
            </div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 md:gap-5"
            >
              {visibleProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </motion.div>

            {visibleProducts.length === 0 && (
              <div className="mt-12 rounded-[20px] border border-black/10 p-10 text-center">
                <h2 className="text-2xl font-bold text-black">No products found</h2>
                <p className="mt-2 text-black/60">Try another search term or browse a different category.</p>
                <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => {
                      resetFilters()
                      navigate(`/category/${slug}`)
                    }}
                    className="inline-flex h-12 items-center justify-center rounded-full border border-black/10 px-6 text-sm font-medium text-black transition hover:bg-black hover:text-white"
                  >
                    Reset filters
                  </button>
                  {slug === 'search' && query && (
                    <Link
                      to="/category/search"
                      className="inline-flex h-12 items-center justify-center rounded-full border border-black/10 px-6 text-sm font-medium text-black transition hover:bg-black hover:text-white"
                    >
                      Clear search
                    </Link>
                  )}
                  <Link
                    to="/category/casual"
                    className="inline-flex h-12 items-center justify-center rounded-full bg-black px-6 text-sm font-medium text-white transition hover:bg-black/85"
                  >
                    Browse Casual
                  </Link>
                </div>
              </div>
            )}

            {filteredProducts.length > itemsPerPage && (
              <div className="mt-8">
                <Pagination
                  currentPage={safeCurrentPage}
                  totalPages={totalPages}
                  onPageChange={changePage}
                />
              </div>
            )}
          </section>
        </motion.div>
      </div>

      <AnimatePresence>
        {filtersOpen && (
          <div className="fixed inset-0 z-[70] lg:hidden">
            <motion.button
              type="button"
              aria-label="Close filters overlay"
              onClick={() => setFiltersOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/40"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="absolute inset-x-0 bottom-0 max-h-[88svh] overflow-y-auto rounded-t-[24px] bg-white p-4"
            >
              <div className="mb-3 flex justify-end">
                <button
                  type="button"
                  aria-label="Close filters"
                  onClick={() => setFiltersOpen(false)}
                  className="grid h-10 w-10 place-items-center rounded-full bg-[#f0f0f0]"
                >
                  <X size={20} />
                </button>
              </div>
              <FiltersSidebar {...filterProps} />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </main>
  )
}

export default CategoryPage
