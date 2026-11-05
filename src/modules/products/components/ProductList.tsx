import type { Product } from '../products.types'
import ProductCard from './ProductCard'

interface ProductListProps {
  products: Product[]
  getQuantityInCart: (productId: number) => number
  onAddToCart: (productId: number) => void
}

function ProductList({
  products,
  getQuantityInCart,
  onAddToCart,
}: ProductListProps) {
  return (
    <ul className="product-grid">
      {products.map((product) => (
        // The stable product ID is the key, never the array index.
        <li key={product.id}>
          <ProductCard
            product={product}
            quantityInCart={getQuantityInCart(product.id)}
            onAddToCart={onAddToCart}
          />
        </li>
      ))}
    </ul>
  )
}

export default ProductList
