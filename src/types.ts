export type ProductCategory =
  | 'Apparel'
  | 'Accessories'
  | 'Home'
  | 'Beauty'
  | 'Tech'
  | 'Footwear'

export type Product = {
  id: string
  name: string
  brand: string
  category: ProductCategory
  price: number
  rating: number
  reviews: number
  description: string
  badges: string[]
  colors: string[]
  image: string
  inventory: number
  popular: boolean
}

export type CartItem = {
  product: Product
  quantity: number
}

