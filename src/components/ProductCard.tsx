import type { Product } from '../types'

type ProductCardProps = {
  product: Product
  onSelect: (product: Product) => void
  onAddToCart: (product: Product) => void
}

export function ProductCard({
  product,
  onSelect,
  onAddToCart,
}: ProductCardProps) {
  return (
    <article className="product-card shadow">
      <div className="product-card__media" onClick={() => onSelect(product)}>
        <img src={product.image} alt={product.name} loading="lazy" />
        <div className="chip-row">
          {product.badges.map((badge) => (
            <span key={badge}>{badge}</span>
          ))}
        </div>
      </div>
      <div className="product-card__body">
        <div>
          <p className="eyebrow">{product.brand}</p>
          <h3>{product.name}</h3>
          <p className="muted">{product.description}</p>
        </div>
        <div className="product-card__meta">
          <div>
            <p className="price">₹{product.price.toFixed(2)}</p>
            <span>
              {product.rating} · {product.reviews} reviews
            </span>
          </div>
          <div className="color-dots" aria-label="Available colors">
            {product.colors.map((color) => (
              <span key={color} style={{ backgroundColor: color }} />
            ))}
          </div>
        </div>
        <div className="product-card__actions">
          <button className="btn ghost" onClick={() => onSelect(product)}>
            View details
          </button>
          <button className="btn primary" onClick={() => onAddToCart(product)}>
            Add to cart
          </button>
        </div>
      </div>
    </article>
  )
}

