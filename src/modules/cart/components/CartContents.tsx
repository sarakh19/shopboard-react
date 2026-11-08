import { Link } from 'react-router'
import StatusMessage from '../../../shared/components/StatusMessage'
import { useCartLines } from '../useCart'
import CartRow from './CartRow'
import CartSummary from './CartSummary'

// The cart rows need product names and prices, so this part suspends while
// the products load. CartPage wraps it in an AsyncBoundary.
function CartContents() {
  const lines = useCartLines()

  if (lines.length === 0) {
    // Saved items whose products no longer exist are skipped.
    return (
      <StatusMessage
        tone="info"
        title="The products in your cart are no longer available."
      />
    )
  }

  return (
    <>
      <ul className="cart-list">
        {lines.map((line) => (
          <CartRow key={line.product.id} line={line} />
        ))}
      </ul>
      <CartSummary lines={lines} />
      <Link className="button" to="/checkout">
        Go to checkout
      </Link>
    </>
  )
}

export default CartContents
