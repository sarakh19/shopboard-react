import { useState } from 'react'
import StatusMessage from '../../../shared/components/StatusMessage'
import {
  DEFAULT_FILTERS,
  getCategories,
  getVisibleProducts,
} from '../products.logic'
import type { ProductFilters } from '../products.types'
import { useProducts } from '../useProducts'
import ProductList from './ProductList'
import ProductToolbar from './ProductToolbar'

// Rendered inside an AsyncBoundary: useProducts() suspends while loading and
// throws to the Error Boundary on failure, so here the products are ready.
function ProductCatalog() {
  const products = useProducts()
  // Only the toolbar and the list below it use the filters,
  // so this component (their nearest common parent) owns them.
  const [filters, setFilters] = useState<ProductFilters>(DEFAULT_FILTERS)

  if (products.length === 0) {
    return <StatusMessage tone="info" title="No products are available yet." />
  }

  // Derived during render: no extra state, no effect.
  const visibleProducts = getVisibleProducts(products, filters)

  return (
    <>
      <ProductToolbar
        categories={getCategories(products)}
        filters={filters}
        onFiltersChange={setFilters}
        onReset={() => setFilters(DEFAULT_FILTERS)}
      />
      <p className="results-summary" aria-live="polite">
        Showing {visibleProducts.length} of {products.length} products
      </p>
      {visibleProducts.length > 0 ? (
        <ProductList products={visibleProducts} />
      ) : (
        <StatusMessage tone="info" title="No products match these filters.">
          <button
            className="button button--secondary"
            type="button"
            onClick={() => setFilters(DEFAULT_FILTERS)}
          >
            Reset filters
          </button>
        </StatusMessage>
      )}
    </>
  )
}

export default ProductCatalog
