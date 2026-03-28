export interface Product {
  id: number
  name: string
  image: string
  description: string
  shortDescription: string
  price: number
  category: 'tops' | 'bottoms'
  badge?: string
}

const products: Array<Product> = [
  {
    id: 1,
    name: 'Classic T-Shirt',
    image: '/placeholder.png',
    description:
      'The essential streetwear staple. Cut from 100% heavyweight cotton with a relaxed fit that pairs with everything. Pre-shrunk, reinforced seams, and a clean crew neck profile make this the go-to tee for any fit.',
    shortDescription: 'Heavyweight 100% cotton tee with a clean, relaxed fit.',
    price: 2999,
    category: 'tops',
    badge: 'Bestseller',
  },
  {
    id: 2,
    name: 'Graphic Tee',
    image: '/placeholder.png',
    description:
      'Make a statement with our signature graphic tee. Featuring bold original artwork screen-printed on premium cotton. Slightly oversized for that authentic street aesthetic. A wearable piece of art for any occasion.',
    shortDescription: 'Bold screen-printed original artwork on premium cotton.',
    price: 3499,
    category: 'tops',
    badge: 'New Drop',
  },
  {
    id: 3,
    name: 'Cargo Pants',
    image: '/placeholder.png',
    description:
      'Utility meets style. Our cargo pants feature six spacious pockets, adjustable waistband, and a straight-leg silhouette. Made from durable ripstop fabric that holds up to daily wear while keeping you looking sharp on and off the streets.',
    shortDescription: 'Utility ripstop cargo pants with six pockets.',
    price: 5999,
    category: 'bottoms',
    badge: 'Fan Favorite',
  },
  {
    id: 4,
    name: 'Slim Fit Jeans',
    image: '/placeholder.png',
    description:
      'Premium denim with a modern slim silhouette. Crafted from 12oz stretch denim that moves with you all day. Features classic five-pocket styling, reinforced belt loops, and a subtle faded wash that only gets better with age.',
    shortDescription: 'Stretch denim slim jeans with a modern streetwear cut.',
    price: 6999,
    category: 'bottoms',
  },
]

export default products
