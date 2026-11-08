import { formatPrice } from '../../../shared/formatPrice'
import type { CartLine } from '../cart.types'
import { useCart } from '../useCart'

interface CartRowProps {
  line: CartLine
}

function CartRow({ line }: CartRowProps) {
  const { product, quantity, subtotal } = line
  // The row changes the cart only through the actions the provider gives.
  const { increase, decrease, remove } = useCart()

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
          onClick={() => decrease(product.id)}
          aria-label={`Decrease quantity of ${product.name}`}
        >
          −
        </button>
        <output aria-label={`Quantity of ${product.name}`}>{quantity}</output>
        <button
          className="icon-button"
          type="button"
          onClick={() => increase(product.id)}
          aria-label={`Increase quantity of ${product.name}`}
        >
          +
        </button>
      </div>

      <p className="cart-row__subtotal">{formatPrice(subtotal)}</p>

      <button
        className="link-button"
        type="button"
        onClick={() => remove(product.id)}
        aria-label={`Remove ${product.name} from cart`}
      >
        Remove
      </button>
    </li>
  )
}

export default CartRow
