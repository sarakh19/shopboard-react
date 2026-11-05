import { formatPrice } from '../../../shared/formatPrice'
import type { CartLine } from '../cart.types'

interface CartRowProps {
  line: CartLine
  onIncrease: (productId: number) => void
  onDecrease: (productId: number) => void
  onRemove: (productId: number) => void
}

function CartRow({ line, onIncrease, onDecrease, onRemove }: CartRowProps) {
  const { product, quantity, subtotal } = line

  return (
    <li className="cart-row">
      <div className="cart-row__info">
        <p className="cart-row__name">{product.name}</p>
        <p className="cart-row__price">{formatPrice(product.price)} each</p>
      </div>

      <div className="quantity">
        <button
          className="icon-button"
          type="button"
          onClick={() => onDecrease(product.id)}
          aria-label={`Decrease quantity of ${product.name}`}
        >
          −
        </button>
        <output aria-label={`Quantity of ${product.name}`}>{quantity}</output>
        <button
          className="icon-button"
          type="button"
          onClick={() => onIncrease(product.id)}
          aria-label={`Increase quantity of ${product.name}`}
        >
          +
        </button>
      </div>

      <p className="cart-row__subtotal">{formatPrice(subtotal)}</p>

      <button
        className="link-button"
        type="button"
        onClick={() => onRemove(product.id)}
        aria-label={`Remove ${product.name} from cart`}
      >
        Remove
      </button>
    </li>
  )
}

export default CartRow
