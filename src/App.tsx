import { useEffect, useMemo, useRef, useState } from 'react'
import './App.css'
import { Hero } from './components/Hero'
import { FilterBar } from './components/FilterBar'
import { ProductGrid } from './components/ProductGrid'
import { CartDrawer } from './components/CartDrawer'
import { Testimonials } from './components/Testimonials'
import { Newsletter } from './components/Newsletter'
import { Footer } from './components/Footer'
import { CheckoutPanel } from './components/CheckoutPanel'
import { Toast } from './components/Toast'
import { products as catalog } from './data/products'
import type { Product } from './types'
import { useCart } from './context/CartContext'
 
function App() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [priceRange, setPriceRange] = useState('any')
  const [sortBy, setSortBy] = useState('featured')
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(
    catalog[0],
  )
  const [cartOpen, setCartOpen] = useState(false)
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [toast, setToast] = useState<string | null>(null)
  const catalogRef = useRef<HTMLElement | null>(null)
  const { addToCart, itemCount } = useCart()

  useEffect(() => {
    if (!toast) return
    const timeout = window.setTimeout(() => setToast(null), 2500)
    return () => window.clearTimeout(timeout)
  }, [toast])

  const categories = useMemo(
    () => ['All', ...new Set(catalog.map((product) => product.category))],
    [],
  )

  const filteredProducts = useMemo(() => {
    return catalog.filter((product) => {
      const matchesCategory =
        category === 'All' || product.category === category
      const matchesSearch =
        !search ||
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.brand.toLowerCase().includes(search.toLowerCase())

      const matchesPrice = (() => {
        if (priceRange === 'under-75') return product.price < 75
        if (priceRange === '75-150')
          return product.price >= 75 && product.price <= 150
        if (priceRange === '150-300')
          return product.price > 150 && product.price <= 300
        if (priceRange === '300+') return product.price > 300
        return true
      })()

      return matchesCategory && matchesSearch && matchesPrice
    })
  }, [category, search, priceRange])

  const sortedProducts = useMemo(() => {
    const clone = [...filteredProducts]
    if (sortBy === 'price-asc') {
      clone.sort((a, b) => a.price - b.price)
    } else if (sortBy === 'price-desc') {
      clone.sort((a, b) => b.price - a.price)
    } else if (sortBy === 'rating') {
      clone.sort((a, b) => b.rating - a.rating)
    } else {
      clone.sort((a, b) => Number(b.popular) - Number(a.popular))
    }
    return clone
  }, [filteredProducts, sortBy])

  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product)
    catalogRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleShopClick = () => {
    catalogRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleAddToCart = (product: Product) => {
    addToCart(product)
    setToast('Item added to cart successfully')
  }

  return (
    <div className="app">
      <div className="fabric" aria-hidden="true" />

      <header className="topbar">
        <div>
          <p className="eyebrow">Leo</p>
          <h2>Leo.market</h2>
        </div>
        <nav>
          <a href="#collection">Collection</a>
          <a href="#testimonials">Testimonials</a>
          <a href="#newsletter">Join</a>
        </nav>
        <button className="btn ghost" onClick={() => setCartOpen(true)}>
          View cart ({itemCount})
        </button>
      </header>

      <Hero onShopClick={handleShopClick} />

      <main>
        <section id="collection" ref={catalogRef}>
          <FilterBar
            search={search}
            onSearchChange={setSearch}
            categories={categories}
            selectedCategory={category}
            onCategoryChange={setCategory}
            priceRange={priceRange}
            onPriceChange={setPriceRange}
            sortBy={sortBy}
            onSortChange={setSortBy}
          />

          <section className="spotlight shadow">
            {selectedProduct ? (
              <>
                <div className="spotlight__media">
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
                  />
                </div>
                <div className="spotlight__content">
                  <p className="eyebrow">{selectedProduct.brand}</p>
                  <h2>{selectedProduct.name}</h2>
                  <p className="lead">{selectedProduct.description}</p>
                  <div className="spotlight__meta">
                    <div>
                      <span>Price</span>
                      <strong>₹{selectedProduct.price.toFixed(2)}</strong>
                    </div>
                    <div>
                      <span>Rating</span>
                      <strong>
                        {selectedProduct.rating} ({selectedProduct.reviews})
                      </strong>
                    </div>
                    <div>
                      <span>Inventory</span>
                      <strong>{selectedProduct.inventory} left</strong>
                    </div>
                  </div>
                  <div className="spotlight__badges">
                    {selectedProduct.badges.map((badge) => (
                      <span key={badge}>{badge}</span>
                    ))}
                  </div>
                  <div className="spotlight__actions">
                    <button
                      className="btn primary"
                      onClick={() => handleAddToCart(selectedProduct)}
                    >
                      Add to cart
                    </button>
                    <button className="btn ghost">Save to wishlist</button>
                  </div>
                </div>
              </>
            ) : (
              <div className="empty-state">
                <h3>Select a product to see details</h3>
                <p>Browse the catalog below to get started.</p>
              </div>
            )}
          </section>

          <ProductGrid
            products={sortedProducts}
            onSelect={handleSelectProduct}
            onAddToCart={handleAddToCart}
          />
        </section>

        <section id="testimonials">
          <Testimonials />
        </section>

        <section id="newsletter">
          <Newsletter />
        </section>
      </main>

      <Footer />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        onCheckout={() => {
          setCartOpen(false)
          setCheckoutOpen(true)
        }}
      />
      <CheckoutPanel
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
      />
      <Toast show={!!toast} message={toast ?? ''} />
    </div>
  )
}

export default App
