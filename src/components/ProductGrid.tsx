import type { Product } from '../types'
import { ProductCard } from './ProductCard'

type ProductGridProps = {
  products: Product[]
  onSelect: (product: Product) => void
  onAddToCart: (product: Product) => void
}

export function ProductGrid({
  products,
  onSelect,
  onAddToCart,
}: ProductGridProps) {
  if (!products.length) {
    return (
      <div className="empty-state">
        <h3>No items match your filters</h3>
        <p>Try adjusting the price range or searching a different keyword.</p>
      </div>
    )
  }

  return (
    <section className="grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onSelect={onSelect}
          onAddToCart={onAddToCart}
        />
      ))}
    </section>
  )
}

