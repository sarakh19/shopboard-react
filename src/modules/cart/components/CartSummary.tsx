import { formatPrice } from '../../../shared/formatPrice'
import { getCartCount, getCartTotal } from '../cart.logic'
import type { CartLine } from '../cart.types'

interface CartSummaryProps {
  lines: CartLine[]
}

// Item count and total, shown on the cart page and at checkout.
function CartSummary({ lines }: CartSummaryProps) {
  const count = getCartCount(lines)
  const total = getCartTotal(lines)

  return (
    <dl className="cart-summary">
      <div>
        <dt>Items</dt>
        <dd>{count}</dd>
      </div>
      <div>
        <dt>Total</dt>
        <dd className="cart-summary__total">{formatPrice(total)}</dd>
      </div>
    </dl>
  )
}

export default CartSummary
