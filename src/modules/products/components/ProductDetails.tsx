import { formatPrice } from '../../../shared/formatPrice'
import AddToCartButton from '../../cart/components/AddToCartButton'
import { useProduct } from '../useProducts'

interface ProductDetailsProps {
  productId: number
}

// Loads one product from GET /api/products/:id. Rendered inside an
// AsyncBoundary, which shows the loading, error, and not-found states.
function ProductDetails({ productId }: ProductDetailsProps) {
  const product = useProduct(productId)

  return (
    <article className="product-details">
      <p className="product-card__category">{product.category}</p>
      <h2 className="product-details__name">{product.name}</h2>
      <p className="product-card__price">{formatPrice(product.price)}</p>
      <p className="product-details__stock">
        {product.inStock ? 'In stock' : 'Currently unavailable'}
      </p>
      <AddToCartButton product={product} />
    </article>
  )
}

export default ProductDetails
