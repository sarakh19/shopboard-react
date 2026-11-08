import { useState } from 'react'
import { Link } from 'react-router'
import AsyncBoundary from '../../../shared/components/AsyncBoundary'
import StatusMessage from '../../../shared/components/StatusMessage'
import { useCart } from '../../cart/useCart'
import type { CheckoutFormValues } from '../checkout.schema'
import CheckoutForm from '../components/CheckoutForm'
import OrderSummary from '../components/OrderSummary'

function CheckoutPage() {
  const { items, clearCart } = useCart()
  // Only this page needs to know that an order was placed, so the state
  // stays here instead of in the global cart.
  const [customerName, setCustomerName] = useState<string | null>(null)

  function handlePlaceOrder(values: CheckoutFormValues) {
    setCustomerName(values.fullName)
    clearCart()
  }

  if (customerName !== null) {
    return (
      <section className="panel" aria-labelledby="checkout-title">
        <h1 id="checkout-title" className="page-title">
          Thank you, {customerName}!
        </h1>
        <p>Your order was placed. A confirmation will be sent to your email.</p>
        <p>
          <Link to="/products">Continue shopping</Link>
        </p>
      </section>
    )
  }

  if (items.length === 0) {
    return (
      <section className="panel" aria-labelledby="checkout-title">
        <h1 id="checkout-title" className="page-title">
          Checkout
        </h1>
        <StatusMessage
          tone="info"
          title="Your cart is empty, so there is nothing to check out."
        >
          <Link className="button" to="/products">
            Browse products
          </Link>
        </StatusMessage>
      </section>
    )
  }

  return (
    <div className="layout">
      <section className="panel" aria-labelledby="checkout-title">
        <h1 id="checkout-title" className="page-title">
          Checkout
        </h1>
        <CheckoutForm onPlaceOrder={handlePlaceOrder} />
      </section>

      <aside className="panel summary-panel" aria-labelledby="summary-title">
        <h2 id="summary-title">Order summary</h2>
        <AsyncBoundary
          loadingTitle="Loading your order…"
          errorTitle="Could not load your order."
        >
          <OrderSummary />
        </AsyncBoundary>
      </aside>
    </div>
  )
}

export default CheckoutPage
