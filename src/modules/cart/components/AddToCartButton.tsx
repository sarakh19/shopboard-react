import type { Product } from '../../products/products.types'
import { useCart } from '../useCart'

interface AddToCartButtonProps {
  product: Product
}

// Used by the product card and the product page. It reads the cart from
// Context, so the components above it do not pass cart props down.
function AddToCartButton({ product }: AddToCartButtonProps) {
  const { getQuantity, addToCart } = useCart()
  const quantityInCart = getQuantity(product.id)

  return (
    <>
      {/* A boolean condition before &&, so React never renders a stray "0". */}
      {quantityInCart > 0 && (
        <p className="product-card__in-cart">{quantityInCart} in cart</p>
      )}

      {product.inStock ? (
        <button
          className="button"
          type="button"
          onClick={() => addToCart(product)}
        >
          Add to Cart
        </button>
      ) : (
        <p className="stock stock--out">Out of stock</p>
      )}
    </>
  )
}

export default AddToCartButton
