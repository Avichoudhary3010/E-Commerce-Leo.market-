import type { Product } from '../types'

export const products: Product[] = [
  {
    id: 'aurora-hoodie',
    name: 'Aurora Performance Hoodie',
    brand: 'Northwind Collective',
    category: 'Apparel',
    price: 78,
    rating: 4.8,
    reviews: 214,
    description:
      'Technical fleece hoodie with breathable panels, hidden media pocket, and a modern relaxed fit. Built for daily commutes and weekend adventures.',
    badges: ['Bestseller', 'Sustainable', 'Limited run'],
    colors: ['#111827', '#4B5563', '#1F2937'],
    image:
      'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=800&q=80',
    inventory: 26,
    popular: true,
  },
  {
    id: 'haven-throw',
    name: 'Haven Cloud Throw',
    brand: 'Loom & Field',
    category: 'Home',
    price: 120,
    rating: 4.9,
    reviews: 162,
    description:
      'Oversized cashmere-cotton blend throw with hand-finished fringe detailing. Machine washable and naturally temperature regulating.',
    badges: ['Gift pick', 'Artisan made'],
    colors: ['#F0EADF', '#C1A68D', '#A07A57'],
    image:
      'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80',
    inventory: 14,
    popular: true,
  },
  {
    id: 'solstice-watch',
    name: 'Solstice Minimal Watch',
    brand: 'Forma Studio',
    category: 'Accessories',
    price: 210,
    rating: 4.7,
    reviews: 93,
    description:
      'Sapphire-coated glass, ceramic dial, and matte stainless steel case. Comes with both leather and recycled ocean nylon straps.',
    badges: ['Back in stock'],
    colors: ['#1F2937', '#D1D5DB', '#9CA3AF'],
    image:
      'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=800&q=80',
    inventory: 32,
    popular: false,
  },
  {
    id: 'atelier-candle',
    name: 'Atelier Studio Candle',
    brand: 'Field Notes',
    category: 'Home',
    price: 48,
    rating: 4.6,
    reviews: 188,
    description:
      'Soy-wax blend candle with cedarwood, bergamot, and smoked vanilla. 60-hour burn with reusable concrete vessel.',
    badges: ['Editor’s pick', 'Vegan'],
    colors: ['#E5E7EB', '#F3F4F6', '#D1D5DB'],
    image:
      'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=800&q=80',
    inventory: 58,
    popular: true,
  },
  {
    id: 'studio-sneaker',
    name: 'Studio Court Sneaker',
    brand: 'Arcadia Lab',
    category: 'Footwear',
    price: 155,
    rating: 4.5,
    reviews: 137,
    description:
      'Vegetable-tanned leather upper with recycled foam sole. Designed for all-day comfort with a minimal silhouette.',
    badges: ['New arrival'],
    colors: ['#F5F5F4', '#E5E7EB', '#9CA3AF'],
    image:
      'https://images.unsplash.com/photo-1514986888952-8cd320577b68?auto=format&fit=crop&w=800&q=80',
    inventory: 40,
    popular: false,
  },
  {
    id: 'serif-bag',
    name: 'Serif Convertible Bag',
    brand: 'Lineweight',
    category: 'Accessories',
    price: 185,
    rating: 4.9,
    reviews: 121,
    description:
      'Convertible backpack-to-tote with recycled nylon shell, padded laptop sleeve, and hidden passport pocket.',
    badges: ['Limited edition', 'Water resistant'],
    colors: ['#111827', '#6B7280', '#374151'],
    image:
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80',
    inventory: 18,
    popular: true,
  },
  {
    id: 'cascade-bottle',
    name: 'Cascade Infusion Bottle',
    brand: 'Northwind Collective',
    category: 'Tech',
    price: 42,
    rating: 4.4,
    reviews: 77,
    description:
      'Vacuum insulated steel bottle with removable infuser, soft-touch finish, and magnetic tea timer.',
    badges: ['BPA-free'],
    colors: ['#2563EB', '#1D4ED8', '#1E3A8A'],
    image:
      'https://images.unsplash.com/photo-1470246973918-29a93221c455?auto=format&fit=crop&w=800&q=80',
    inventory: 63,
    popular: false,
  },
  {
    id: 'lumina-serum',
    name: 'Lumina Renewal Serum',
    brand: 'Aster Apothecary',
    category: 'Beauty',
    price: 68,
    rating: 4.8,
    reviews: 201,
    description:
      'Vitamin C and botanical complex with micro-encapsulated delivery for brighter, resilient skin.',
    badges: ['Clean beauty', 'Derm tested'],
    colors: ['#FEE2E2', '#FECACA', '#FCA5A5'],
    image:
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80',
    inventory: 47,
    popular: true,
  },
  {
    id: 'atlas-desk',
    name: 'Atlas Modular Desk',
    brand: 'Forma Studio',
    category: 'Home',
    price: 940,
    rating: 4.9,
    reviews: 56,
    description:
      'Solid oak desk system with cable management, height-adjustable legs, and magnetic accessory rail.',
    badges: ['Made to order'],
    colors: ['#D97706', '#B45309', '#78350F'],
    image:
      'https://images.unsplash.com/photo-1487015307662-6ce6210680f0?auto=format&fit=crop&w=900&q=80',
    inventory: 9,
    popular: true,
  },
]

