import { Link } from 'react-router'
import AsyncBoundary from '../../../shared/components/AsyncBoundary'
import StatusMessage from '../../../shared/components/StatusMessage'
import CartContents from '../components/CartContents'
import { useCart } from '../useCart'

function CartPage() {
  const { items } = useCart()

  return (
    <section className="panel cart-page" aria-labelledby="cart-title">
      <h1 id="cart-title" className="page-title">
        Your cart
      </h1>
      {/* An empty cart is known without the products, so no loading here. */}
      {items.length === 0 ? (
        <StatusMessage
          tone="info"
          title="Your cart is empty. Add a product to get started."
        >
          <Link className="button" to="/products">
            Browse products
          </Link>
        </StatusMessage>
      ) : (
        <AsyncBoundary
          loadingTitle="Loading your cart…"
          errorTitle="Could not load your cart."
        >
          <CartContents />
        </AsyncBoundary>
      )}
    </section>
  )
}

export default CartPage
