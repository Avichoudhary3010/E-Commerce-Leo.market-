import { useCart } from '../context/CartContext'

type CartDrawerProps = {
  isOpen: boolean
  onClose: () => void
  onCheckout: () => void
}

export function CartDrawer({ isOpen, onClose, onCheckout }: CartDrawerProps) {
  const { items, subtotal, updateQuantity, removeFromCart, clearCart } =
    useCart()

  return (
    <>
      <div className={`drawer ${isOpen ? 'open' : ''}`}>
        <header>
          <div>
            <p className="eyebrow">Your cart</p>
            <h2>Ready to checkout?</h2>
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="Close cart">
            ✕
          </button>
        </header>
        <div className="drawer__body">
          {!items.length ? (
            <div className="empty-state">
              <h3>Cart is empty</h3>
              <p>Add items to see them here.</p>
            </div>
          ) : (
            <ul>
              {items.map((item) => (
                <li key={item.product.id}>
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    loading="lazy"
                  />
                  <div>
                    <h4>{item.product.name}</h4>
                    <p>{item.product.brand}</p>
                    <span>₹{item.product.price.toFixed(2)}</span>
                  </div>
                  <div className="qty">
                    <button
                      onClick={() =>
                        updateQuantity(item.product.id, item.quantity - 1)
                      }
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      onClick={() =>
                        updateQuantity(item.product.id, item.quantity + 1)
                      }
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                  <button
                    className="icon-btn"
                    onClick={() => removeFromCart(item.product.id)}
                    aria-label="Remove item"
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
        <footer>
          <div>
            <p>Subtotal</p>
            <strong>₹{subtotal.toFixed(2)}</strong>
          </div>
          <button
            className="btn primary"
            disabled={!items.length}
            onClick={() => {
              if (!items.length) return
              onCheckout()
            }}
          >
            Checkout (₹{subtotal.toFixed(2)})
          </button>
          <button className="btn ghost" onClick={clearCart} disabled={!items.length}>
            Clear cart
          </button>
        </footer>
      </div>
      {isOpen && <div className="backdrop" onClick={onClose} />}
    </>
  )
}

