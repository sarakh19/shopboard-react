import { formatPrice } from '../../../shared/formatPrice'
import StatusMessage from '../../../shared/ui/StatusMessage'
import type { ProductsState } from '../../products/products.types'
import type { CartLine } from '../cart.types'
import CartRow from './CartRow'

interface CartPanelProps {
  // Cart rows need product names and prices, so they depend on the product request.
  productsStatus: ProductsState['status']
  lines: CartLine[]
  count: number
  total: number
  onIncrease: (productId: number) => void
  onDecrease: (productId: number) => void
  onRemove: (productId: number) => void
}

function CartPanel({
  productsStatus,
  lines,
  count,
  total,
  onIncrease,
  onDecrease,
  onRemove,
}: CartPanelProps) {
  function renderContent() {
    if (productsStatus === 'loading') {
      return <StatusMessage tone="info" title="Loading your cart…" />
    }
    if (productsStatus === 'error') {
      return (
        <StatusMessage
          tone="error"
          title="Your cart will appear once products load."
        />
      )
    }
    if (lines.length === 0) {
      return (
        <StatusMessage
          tone="info"
          title="Your cart is empty. Add a product to get started."
        />
      )
    }

    return (
      <>
        <ul className="cart-list">
          {lines.map((line) => (
            <CartRow
              key={line.product.id}
              line={line}
              onIncrease={onIncrease}
              onDecrease={onDecrease}
              onRemove={onRemove}
            />
          ))}
        </ul>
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
      </>
    )
  }

  return (
    <aside id="cart" className="panel cart-panel" aria-labelledby="cart-title">
      <h2 id="cart-title">Your cart</h2>
      {renderContent()}
    </aside>
  )
}

export default CartPanel
