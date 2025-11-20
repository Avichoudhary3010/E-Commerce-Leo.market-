import { useState } from 'react'
import { useCart } from '../context/CartContext'
import type { FormEvent } from 'react'

type CheckoutPanelProps = {
  isOpen: boolean
  onClose: () => void
}

export function CheckoutPanel({ isOpen, onClose }: CheckoutPanelProps) {
  const { items, subtotal, clearCart } = useCart()
  const [step, setStep] = useState<'form' | 'success'>('form')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setStep('success')
    clearCart()
  }

  const shipping = subtotal > 300 ? 0 : 12
  const tax = subtotal * 0.08
  const total = subtotal + shipping + tax

  return (
    <>
      <div className={`checkout ${isOpen ? 'open' : ''}`}>
        <header>
          <div>
            <p className="eyebrow">Checkout</p>
            <h2>
              {step === 'form' ? 'Complete your order' : 'Order confirmed'}
            </h2>
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="Close checkout">
            ✕
          </button>
        </header>

        {step === 'form' ? (
          <div className="checkout__content">
            <section>
              <h3>Order summary</h3>
              <ul className="summary-list">
                {items.map((item) => (
                  <li key={item.product.id}>
                    <div>
                      <strong>{item.product.name}</strong>
                      <span>
                        {item.quantity} × ₹{item.product.price.toFixed(2)}
                      </span>
                    </div>
                    <p>₹{(item.product.price * item.quantity).toFixed(2)}</p>
                  </li>
                ))}
              </ul>
              <div className="summary-totals">
                <div>
                  <span>Subtotal</span>
                  <strong>₹{subtotal.toFixed(2)}</strong>
                </div>
                <div>
                  <span>Shipping</span>
                  <strong>{shipping ? `₹${shipping.toFixed(2)}` : 'Free'}</strong>
                </div>
                <div>
                  <span>Tax (8%)</span>
                  <strong>₹{tax.toFixed(2)}</strong>
                </div>
                <div>
                  <span>Total</span>
                  <strong>₹{total.toFixed(2)}</strong>
                </div>
              </div>
            </section>

            <form onSubmit={handleSubmit} className="checkout__form">
              <h3>Shipping</h3>
              <div className="form-grid">
                <label>
                  Full name
                  <input required placeholder="Avi Choudhary" />
                </label>
                <label>
                  Email
                  <input type="email" required placeholder="you@email.com" />
                </label>
                <label className="span-2">
                  Address
                  <input required placeholder="123 Market Street" />
                </label>
                <label>
                  City
                  <input required />
                </label>
                <label>
                  Postal code
                  <input required />
                </label>
                <label>
                  Country
                  <input required />
                </label>
                <label>
                  Phone
                  <input type="tel" required />
                </label>
              </div>

              <h3>Payment</h3>
              <div className="form-grid">
                <label className="span-2">
                  Card number
                  <input required inputMode="numeric" placeholder="4242 4242 4242 4242" />
                </label>
                <label>
                  Expiry
                  <input required placeholder="MM/YY" />
                </label>
                <label>
                  CVC
                  <input required placeholder="123" />
                </label>
              </div>

              <button className="btn primary" type="submit">
                Place order (₹{total.toFixed(2)})
              </button>
            </form>
          </div>
        ) : (
          <div className="checkout__success">
            <h3>Thank you for supporting independent makers.</h3>
            <p>
              We sent a confirmation email with order tracking and delivery
              updates. Expect dispatch within 2 business days.
            </p>
            <button className="btn primary" onClick={onClose}>
              Back to catalog
            </button>
          </div>
        )}
      </div>
      {isOpen && <div className="backdrop" onClick={onClose} />}
    </>
  )
}

