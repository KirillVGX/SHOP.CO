import { motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'

type PaginationProps = {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
}

function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  const shouldReduceMotion = useReducedMotion()
  const pages = getVisiblePages(currentPage, totalPages)

  return (
    <nav className="flex flex-col items-center justify-between gap-4 border-t border-black/10 pt-5 sm:flex-row" aria-label="Pagination">
      <PageButton
        label="Previous"
        icon="left"
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
      />

      <div className="flex items-center gap-1">
        {pages.map((page, index) => (
          <motion.button
            key={`${page}-${index}`}
            type="button"
            disabled={page === '...'}
            onClick={() => typeof page === 'number' && onPageChange(page)}
            whileHover={shouldReduceMotion ? undefined : { scale: page === '...' ? 1 : 1.05 }}
            className={[
              'grid h-10 min-w-10 place-items-center rounded-lg px-3 text-sm font-medium transition',
              page === currentPage ? 'bg-[#f0f0f0] text-black' : 'text-black/50 hover:bg-[#f0f0f0] hover:text-black',
              page === '...' ? 'cursor-default hover:bg-transparent' : '',
            ].join(' ')}
          >
            {page}
          </motion.button>
        ))}
      </div>

      <PageButton
        label="Next"
        icon="right"
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
      />
    </nav>
  )
}

type PageButtonProps = {
  label: string
  icon: 'left' | 'right'
  disabled: boolean
  onClick: () => void
}

function PageButton({ label, icon, disabled, onClick }: PageButtonProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className="inline-flex h-10 items-center gap-2 rounded-lg border border-black/10 px-3.5 text-sm font-medium text-black transition hover:bg-black hover:text-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-white disabled:hover:text-black"
    >
      {icon === 'left' && <ArrowLeft size={16} />}
      {label}
      {icon === 'right' && <ArrowRight size={16} />}
    </button>
  )
}

function getVisiblePages(currentPage: number, totalPages: number) {
  if (totalPages <= 7) return Array.from({ length: totalPages }, (_, index) => index + 1)

  if (currentPage <= 4) return [1, 2, 3, 4, '...', totalPages - 1, totalPages]
  if (currentPage >= totalPages - 3) return [1, 2, '...', totalPages - 3, totalPages - 2, totalPages - 1, totalPages]

  return [1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages]
}

export default Pagination
