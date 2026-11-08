import CartSummary from '../../cart/components/CartSummary'
import { useCartLines } from '../../cart/useCart'

// Read-only list of what is being ordered. It needs the products, so the
// checkout page wraps it in its own AsyncBoundary: if the products are slow
// or fail, the form next to it still works.
function OrderSummary() {
  const lines = useCartLines()

  return (
    <>
      <ul className="order-list">
        {lines.map((line) => (
          <li key={line.product.id}>
            {line.product.name} × {line.quantity}
          </li>
        ))}
      </ul>
      <CartSummary lines={lines} />
    </>
  )
}

export default OrderSummary
