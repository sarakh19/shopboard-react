import { Link } from 'react-router'
import { formatPrice } from '../../../shared/formatPrice'
import AddToCartButton from '../../cart/components/AddToCartButton'
import type { Product } from '../products.types'

interface ProductCardProps {
  product: Product
}

function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="card product-card">
      <p className="product-card__category">{product.category}</p>
      <h3 className="product-card__name">
        <Link to={`/products/${product.id}`}>{product.name}</Link>
      </h3>
      <p className="product-card__price">{formatPrice(product.price)}</p>
      <AddToCartButton product={product} />
    </article>
  )
}

export default ProductCard
