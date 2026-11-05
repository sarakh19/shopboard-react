import { formatPrice } from '../../../shared/formatPrice'
import type { Product } from '../products.types'

interface ProductCardProps {
  product: Product
  quantityInCart: number
  onAddToCart: (productId: number) => void
}

function ProductCard({
  product,
  quantityInCart,
  onAddToCart,
}: ProductCardProps) {
  return (
    <article className="card product-card">
      <p className="product-card__category">{product.category}</p>
      <h3 className="product-card__name">{product.name}</h3>
      <p className="product-card__price">{formatPrice(product.price)}</p>

      {/* A boolean condition before &&, so React never renders a stray "0". */}
      {quantityInCart > 0 && (
        <p className="product-card__in-cart">{quantityInCart} in cart</p>
      )}

      {product.inStock ? (
        <button
          className="button"
          type="button"
          onClick={() => onAddToCart(product.id)}
        >
          Add to Cart
        </button>
      ) : (
        <p className="stock stock--out">Out of stock</p>
      )}
    </article>
  )
}

export default ProductCard
