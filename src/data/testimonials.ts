export type Testimonial = {
  id: string
  name: string
  rating: number
  review: string
  verified: boolean
}

export const testimonials: Testimonial[] = [
  {
    id: 'sarah-m',
    name: 'Sarah M.',
    rating: 5,
    verified: true,
    review:
      'I am blown away by the quality and style of the clothes I received. Every piece feels thoughtfully made and fits exactly how I hoped.',
  },
  {
    id: 'alex-k',
    name: 'Alex K.',
    rating: 5,
    verified: true,
    review:
      'The denim is comfortable, structured, and easy to wear all day. Delivery was fast and the sizing guide was accurate.',
  },
  {
    id: 'james-l',
    name: 'James L.',
    rating: 5,
    verified: true,
    review:
      'Finally found basics that do not feel basic. The shirts hold their shape after washing and look premium without being overpriced.',
  },
  {
    id: 'emily-r',
    name: 'Emily R.',
    rating: 5,
    verified: true,
    review:
      'I ordered outfits for a weekend trip and loved every item. The materials feel soft, the colors match the photos, and styling is effortless.',
  },
  {
    id: 'daniel-t',
    name: 'Daniel T.',
    rating: 4,
    verified: true,
    review:
      'Great selection and really clean packaging. One item ran slightly large, but the return process was quick and easy.',
  },
  {
    id: 'sophia-w',
    name: 'Sophia W.',
    rating: 5,
    verified: true,
    review:
      'The quality exceeded my expectations. I bought a dress and two tops, and all of them feel like pieces I will keep for years.',
  },
  {
    id: 'michael-b',
    name: 'Michael B.',
    rating: 5,
    verified: true,
    review:
      'The fit is sharp without being tight. I appreciate how easy it is to build a full outfit from one place.',
  },
  {
    id: 'olivia-p',
    name: 'Olivia P.',
    rating: 4,
    verified: true,
    review:
      'Stylish, comfortable, and reliable. Shipping updates were clear, and the products arrived earlier than expected.',
  },
  {
    id: 'nathan-c',
    name: 'Nathan C.',
    rating: 5,
    verified: true,
    review:
      'The graphic tees are excellent. The print feels durable, the cotton is soft, and the cut looks modern.',
  },
  {
    id: 'ava-h',
    name: 'Ava H.',
    rating: 5,
    verified: true,
    review:
      'I love that the clothes feel elevated but still practical. Everything pairs well with pieces I already own.',
  },
  {
    id: 'logan-s',
    name: 'Logan S.',
    rating: 4,
    verified: true,
    review:
      'Good value for the price and a strong range of sizes. The checkout experience was smooth from start to finish.',
  },
  {
    id: 'mia-g',
    name: 'Mia G.',
    rating: 5,
    verified: true,
    review:
      'The new arrivals are exactly my style. I received compliments the first day I wore the striped shirt.',
  },
]
