import type { Product } from '../products.types'
import ProductCard from './ProductCard'

interface ProductListProps {
  products: Product[]
}

function ProductList({ products }: ProductListProps) {
  return (
    <ul className="product-grid">
      {products.map((product) => (
        // The stable product ID is the key, never the array index.
        <li key={product.id}>
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  )
}

export default ProductList
