import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useState } from 'react'

type ProductGalleryProps = {
  images: string[]
}

function ProductGallery({ images }: ProductGalleryProps) {
  const galleryImages = images.map((tone, index) => ({
    id: `${tone}-${index}`,
    label: index === 0 ? 'Front view' : index === 1 ? 'Side view' : 'Detail view',
    source: tone,
  }))
  const [activeImage, setActiveImage] = useState(galleryImages[0])
  const shouldReduceMotion = useReducedMotion()

  return (
    <div className="grid gap-3 sm:grid-cols-[152px_1fr] sm:gap-4">
      <div className="order-2 flex gap-3 overflow-x-auto sm:order-1 sm:flex-col sm:overflow-visible">
        {galleryImages.map((image) => (
          <motion.button
            key={image.id}
            type="button"
            aria-label={`Show ${image.label}`}
            onClick={() => setActiveImage(image)}
            whileHover={shouldReduceMotion ? undefined : { scale: 1.03 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
            className={[
              'grid h-[106px] w-[106px] shrink-0 place-items-center overflow-hidden rounded-[20px] bg-[#f0eeed] ring-1 transition sm:h-[167px] sm:w-full',
              activeImage.id === image.id ? 'ring-2 ring-black' : 'ring-transparent hover:ring-black/20',
            ].join(' ')}
          >
            <ProductMockup source={image.source} small />
          </motion.button>
        ))}
      </div>

      <div className="order-1 grid min-h-[360px] place-items-center overflow-hidden rounded-[20px] bg-[#f0eeed] sm:order-2 sm:min-h-[530px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeImage.id}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.99 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="h-full w-full"
          >
            <ProductMockup source={activeImage.source} />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

type ProductMockupProps = {
  source: string
  small?: boolean
}

function ProductMockup({ source, small = false }: ProductMockupProps) {
  const isImage = source.startsWith('/')

  return (
    <div className={`relative h-full w-full ${isImage ? 'bg-[#f0eeed]' : `bg-gradient-to-br ${source}`}`} aria-hidden="true">
      {isImage ? (
        <img src={source} alt="" className="h-full w-full object-contain p-4" />
      ) : (
        <>
          <div
            className={[
              'absolute left-1/2 top-[13%] -translate-x-1/2 rounded-t-[42%] rounded-b-[22px] bg-white shadow-2xl shadow-black/10',
              small ? 'h-[70%] w-[48%]' : 'h-[72%] w-[42%]',
            ].join(' ')}
          />
          <div className="absolute left-[23%] top-[23%] h-[36%] w-[17%] rotate-[-18deg] rounded-full bg-white/85" />
          <div className="absolute right-[23%] top-[23%] h-[36%] w-[17%] rotate-[18deg] rounded-full bg-white/85" />
          <div className="absolute left-1/2 top-[36%] h-[20%] w-[22%] -translate-x-1/2 rounded-full border-4 border-black/70" />
        </>
      )}
    </div>
  )
}

export default ProductGallery
