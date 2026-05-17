export type Product = {
  id: string
  slug: string
  name: string
  brand: string
  category: string
  dressStyle: 'casual' | 'formal' | 'party' | 'gym'
  price: number
  oldPrice?: number
  discount?: number
  rating: number
  reviewsCount: number
  colors: string[]
  sizes: string[]
  images: string[]
  imageUrl?: string
  description: string
  details: string[]
  isNew: boolean
  isTopSelling: boolean
  popularity: number
  imageTone: string
}

const sizes = ['Small', 'Medium', 'Large', 'X-Large']
const tones = [
  'from-[#f5f5f5] to-[#d8d8d8]',
  'from-[#ededed] to-[#c7ced8]',
  'from-[#f3f3f3] to-[#d7d0c5]',
  'from-[#f6f6f6] to-[#d6d6d6]',
  'from-[#f4f4f4] to-[#d2d9cf]',
  'from-[#f7f7f7] to-[#d9d9d9]',
  'from-[#f2f2f2] to-[#d0d0d0]',
  'from-[#f1f1f1] to-[#bfc8d4]',
]

const descriptions = [
  'Crafted from soft breathable fabric, this piece balances everyday comfort with a polished modern silhouette.',
  'Designed for versatile styling, this garment pairs easily with casual outfits and refined weekend looks.',
  'A premium essential made with durable stitching, clean proportions, and a comfortable all-day fit.',
  'Built for confident self-expression with elevated details, reliable materials, and easy care.',
]
const productBrands = ['Versace', 'Zara', 'Gucci', 'Prada', 'Calvin Klein', 'Nike', 'Adidas', 'Puma']
const productImages: Record<string, string> = {
  'tshirt-tape-details': '/arrivals/t-shirt.png',
  'skinny-fit-jeans': '/arrivals/skinny-jeans.png',
  'checkered-shirt': '/arrivals/CHECKERED-SHIRT.png',
  'sleeve-striped-tshirt': '/arrivals/SLEEVE-STRIPED-T-SHIRT.png',
  'vertical-striped-shirt': '/selling/VERTICAL-STRIPED-SHIRT.png',
  'courage-graphic-tshirt': '/selling/COURAGE-GRAPHIC-T-SHIRT.png',
  'loose-fit-bermuda-shorts': '/selling/LOOSE-FIT-BERMUDA-SHORTS.png',
  'faded-skinny-jeans': '/selling/FADED-SKINNY-JEANS.png',
  'gradient-graphic-tshirt': '/selling/COURAGE-GRAPHIC-T-SHIRT.png',
  'polo-tipping-details': '/selling/VERTICAL-STRIPED-SHIRT.png',
  'black-striped-tshirt': '/arrivals/SLEEVE-STRIPED-T-SHIRT.png',
}
const fallbackImages = [
  '/arrivals/t-shirt.png',
  '/arrivals/skinny-jeans.png',
  '/arrivals/CHECKERED-SHIRT.png',
  '/arrivals/SLEEVE-STRIPED-T-SHIRT.png',
  '/selling/COURAGE-GRAPHIC-T-SHIRT.png',
  '/selling/FADED-SKINNY-JEANS.png',
  '/selling/LOOSE-FIT-BERMUDA-SHORTS.png',
  '/selling/VERTICAL-STRIPED-SHIRT.png',
]

const productSeeds = [
  ['tshirt-tape-details', 'T-shirt with Tape Details', 't-shirts', 'casual', 120, undefined, undefined, 4.5, true, false],
  ['skinny-fit-jeans', 'Skinny Fit Jeans', 'jeans', 'casual', 240, 260, 20, 3.5, false, true],
  ['checkered-shirt', 'Checkered Shirt', 'shirts', 'casual', 180, undefined, undefined, 4.5, true, false],
  ['sleeve-striped-tshirt', 'Sleeve Striped T-shirt', 't-shirts', 'casual', 130, 160, 30, 4.5, true, true],
  ['vertical-striped-shirt', 'Vertical Striped Shirt', 'shirts', 'formal', 212, 232, 20, 5.0, false, true],
  ['courage-graphic-tshirt', 'Courage Graphic T-shirt', 't-shirts', 'casual', 145, undefined, undefined, 4.0, false, true],
  ['loose-fit-bermuda-shorts', 'Loose Fit Bermuda Shorts', 'shorts', 'casual', 80, undefined, undefined, 3.0, false, true],
  ['faded-skinny-jeans', 'Faded Skinny Jeans', 'jeans', 'casual', 210, undefined, undefined, 4.5, false, true],
  ['polo-contrast-trims', 'Polo with Contrast Trims', 'polo', 'casual', 212, 242, 20, 4.0, false, false],
  ['gradient-graphic-tshirt', 'Gradient Graphic T-shirt', 't-shirts', 'casual', 145, undefined, undefined, 3.5, true, false],
  ['polo-tipping-details', 'Polo with Tipping Details', 'polo', 'casual', 180, undefined, undefined, 4.5, false, false],
  ['black-striped-tshirt', 'Black Striped T-shirt', 't-shirts', 'casual', 120, 150, 30, 5.0, false, true],
  ['one-life-graphic-t-shirt', 'One Life Graphic T-Shirt', 't-shirts', 'casual', 260, 300, 40, 4.5, true, true],
  ['linen-blend-overshirt', 'Linen Blend Overshirt', 'shirts', 'formal', 190, undefined, undefined, 4.6, true, false],
  ['tailored-black-blazer', 'Tailored Black Blazer', 'blazers', 'formal', 320, 380, 15, 4.8, false, true],
  ['slim-fit-chinos', 'Slim Fit Chinos', 'pants', 'formal', 150, undefined, undefined, 4.2, true, false],
  ['satin-party-shirt', 'Satin Party Shirt', 'shirts', 'party', 175, 220, 20, 4.7, false, true],
  ['velvet-night-jacket', 'Velvet Night Jacket', 'jackets', 'party', 290, undefined, undefined, 4.9, false, true],
  ['metallic-print-tee', 'Metallic Print Tee', 't-shirts', 'party', 135, 165, 18, 4.1, true, false],
  ['relaxed-cargo-pants', 'Relaxed Cargo Pants', 'pants', 'casual', 160, undefined, undefined, 4.3, true, false],
  ['performance-training-tee', 'Performance Training Tee', 't-shirts', 'gym', 95, undefined, undefined, 4.4, true, false],
  ['flex-gym-shorts', 'Flex Gym Shorts', 'shorts', 'gym', 75, 95, 20, 4.2, false, true],
  ['zip-training-hoodie', 'Zip Training Hoodie', 'hoodie', 'gym', 140, undefined, undefined, 4.6, true, true],
  ['compression-base-layer', 'Compression Base Layer', 'activewear', 'gym', 110, 135, 18, 4.0, false, false],
  ['classic-white-oxford', 'Classic White Oxford', 'shirts', 'formal', 160, undefined, undefined, 4.8, true, true],
  ['pleated-formal-trousers', 'Pleated Formal Trousers', 'pants', 'formal', 210, 250, 16, 4.4, false, false],
  ['oversized-washed-hoodie', 'Oversized Washed Hoodie', 'hoodie', 'casual', 155, undefined, undefined, 4.7, true, true],
  ['distressed-blue-jeans', 'Distressed Blue Jeans', 'jeans', 'casual', 230, 270, 15, 4.3, false, false],
  ['party-cuban-collar-shirt', 'Party Cuban Collar Shirt', 'shirts', 'party', 185, undefined, undefined, 4.5, true, false],
  ['sparkle-knit-polo', 'Sparkle Knit Polo', 'polo', 'party', 170, 210, 19, 4.1, false, false],
  ['mesh-running-top', 'Mesh Running Top', 'activewear', 'gym', 88, undefined, undefined, 3.9, true, false],
  ['studio-jogger-pants', 'Studio Jogger Pants', 'activewear', 'gym', 125, 150, 17, 4.4, false, true],
  ['minimal-black-tee', 'Minimal Black Tee', 't-shirts', 'casual', 90, undefined, undefined, 4.6, true, true],
  ['premium-denim-shirt', 'Premium Denim Shirt', 'shirts', 'casual', 205, 240, 15, 4.2, false, false],
  ['double-breasted-coat', 'Double Breasted Coat', 'coats', 'formal', 360, undefined, undefined, 4.9, false, true],
  ['club-graphic-hoodie', 'Club Graphic Hoodie', 'hoodie', 'party', 165, 195, 15, 4.0, true, false],
  ['athletic-quarter-zip', 'Athletic Quarter Zip', 'activewear', 'gym', 135, undefined, undefined, 4.5, true, true],
  ['soft-cotton-shorts', 'Soft Cotton Shorts', 'shorts', 'casual', 70, 90, 22, 3.8, false, false],
  ['heritage-pullover-hoodie', 'Heritage Pullover Hoodie', 'hoodies', 'casual', 150, undefined, undefined, 4.5, true, true],
  ['thermal-zip-hoodie', 'Thermal Zip Hoodie', 'hoodies', 'gym', 170, 210, 19, 4.2, false, true],
  ['midnight-party-hoodie', 'Midnight Party Hoodie', 'hoodies', 'party', 180, 220, 18, 4.4, false, false],
  ['formal-knit-polo', 'Formal Knit Polo', 'polo', 'formal', 175, undefined, undefined, 4.3, true, false],
  ['tailored-evening-shirt', 'Tailored Evening Shirt', 'shirts', 'formal', 225, 260, 13, 4.7, false, true],
  ['woven-dress-shorts', 'Woven Dress Shorts', 'shorts', 'formal', 115, undefined, undefined, 4.1, true, false],
  ['festival-camp-shirt', 'Festival Camp Shirt', 'shirts', 'party', 155, 190, 18, 4.2, true, false],
  ['reflective-party-tee', 'Reflective Party Tee', 't-shirts', 'party', 118, undefined, undefined, 4.0, false, false],
  ['training-compression-shorts', 'Training Compression Shorts', 'shorts', 'gym', 82, 105, 22, 4.3, false, true],
  ['gym-tech-tee', 'Gym Tech Tee', 't-shirts', 'gym', 92, undefined, undefined, 4.5, true, false],
  ['straight-leg-selvedge-jeans', 'Straight Leg Selvedge Jeans', 'jeans', 'casual', 260, undefined, undefined, 4.8, false, true],
  ['washed-black-jeans', 'Washed Black Jeans', 'jeans', 'party', 235, 280, 16, 4.2, true, false],
] as const

export const allProducts: Product[] = productSeeds.map((seed, index) => {
  const [slug, name, category, dressStyle, price, oldPrice, discount, rating, isNew, isTopSelling] = seed
  const tone = tones[index % tones.length]
  const imageUrl = productImages[slug] ?? fallbackImages[index % fallbackImages.length]

  return {
    id: slug,
    slug,
    name,
    brand: productBrands[index % productBrands.length],
    category: category === 'hoodie' ? 'hoodies' : category,
    dressStyle,
    price,
    oldPrice,
    discount,
    rating,
    reviewsCount: 80 + index * 17,
    colors: ['Olive', 'Dark green', 'Dark blue', 'White', 'Black'].slice(0, 3 + (index % 3)),
    sizes,
    images: [imageUrl, tone, tones[(index + 1) % tones.length]],
    imageUrl,
    description: descriptions[index % descriptions.length],
    details: [
      'Soft-touch fabric with a structured but comfortable fit.',
      'Designed to keep its shape after repeated wear.',
      'Pairs well with everyday essentials and seasonal statement pieces.',
    ],
    isNew,
    isTopSelling,
    popularity: 1000 - index * 13,
    imageTone: tone,
  }
})

export const newArrivals = allProducts.filter((product) => product.isNew).slice(0, 4)
export const topSelling = allProducts.filter((product) => product.isTopSelling).slice(0, 4)
export const recommendations = allProducts.slice(8, 12)
