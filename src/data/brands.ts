export type Brand = {
  name: string
  slug: string
  description: string
  category: string
  productsCount: number
  popularity: number
}

export const brands: Brand[] = [
  { name: 'Versace', slug: 'versace', description: 'Bold Italian luxury with expressive statement pieces.', category: 'Luxury Fashion', productsCount: 42, popularity: 98 },
  { name: 'Zara', slug: 'zara', description: 'Trend-led essentials for sharp everyday wardrobes.', category: 'Modern Essentials', productsCount: 68, popularity: 94 },
  { name: 'Gucci', slug: 'gucci', description: 'Iconic fashion codes mixed with modern silhouettes.', category: 'Luxury Fashion', productsCount: 37, popularity: 97 },
  { name: 'Prada', slug: 'prada', description: 'Minimal premium tailoring and refined contemporary staples.', category: 'Premium Tailoring', productsCount: 31, popularity: 96 },
  { name: 'Calvin Klein', slug: 'calvin-klein', description: 'Clean, confident basics with a timeless urban edge.', category: 'Minimal Basics', productsCount: 54, popularity: 91 },
  { name: 'Nike', slug: 'nike', description: 'Performance-inspired pieces built for movement and comfort.', category: 'Sportswear', productsCount: 76, popularity: 99 },
  { name: 'Adidas', slug: 'adidas', description: 'Sport heritage, versatile layers, and elevated activewear.', category: 'Sportswear', productsCount: 63, popularity: 95 },
  { name: 'Puma', slug: 'puma', description: 'Casual athletic style with bold streetwear energy.', category: 'Sportswear', productsCount: 29, popularity: 88 },
  { name: 'Balenciaga', slug: 'balenciaga', description: 'Architectural streetwear with oversized premium shapes.', category: 'Streetwear', productsCount: 24, popularity: 93 },
  { name: 'Off-White', slug: 'off-white', description: 'Graphic street culture, utility details, and collector pieces.', category: 'Streetwear', productsCount: 22, popularity: 90 },
  { name: 'Louis Vuitton', slug: 'louis-vuitton', description: 'Heritage craftsmanship translated into modern fashion icons.', category: 'Luxury Fashion', productsCount: 28, popularity: 97 },
  { name: 'New Balance', slug: 'new-balance', description: 'Comfort-led sports style with refined everyday appeal.', category: 'Sportswear', productsCount: 34, popularity: 89 },
]

export const brandCollections = [
  { title: 'Casual Wear', description: 'Relaxed staples for everyday confidence.', tone: 'from-[#f3f3f3] to-[#d7d7d7]' },
  { title: 'Luxury Fashion', description: 'Statement pieces from heritage houses.', tone: 'from-[#f5f1ea] to-[#d8c8ae]' },
  { title: 'Streetwear', description: 'Graphic shapes and urban layers.', tone: 'from-[#eeeeee] to-[#bfc4ca]' },
  { title: 'Sportswear', description: 'Performance comfort with modern style.', tone: 'from-[#f2f5f3] to-[#b8cec2]' },
  { title: 'Formal Collection', description: 'Tailored pieces for refined occasions.', tone: 'from-[#f7f7f7] to-[#cfcfcf]' },
]

export const brandTestimonials = [
  {
    name: 'Maya R.',
    quote: 'The brand selection feels curated, not random. I can build full outfits from premium labels in one place.',
  },
  {
    name: 'Chris L.',
    quote: 'I found authentic streetwear and tailored basics without jumping between different stores.',
  },
  {
    name: 'Nina K.',
    quote: 'The collections make it easy to discover brands that match my style and budget.',
  },
]
