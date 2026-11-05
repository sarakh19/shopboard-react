import { useState } from 'react'
import StatusMessage from '../../../shared/ui/StatusMessage'
import {
  DEFAULT_FILTERS,
  getCategories,
  getVisibleProducts,
} from '../products.logic'
import type { ProductFilters, ProductsState } from '../products.types'
import ProductList from './ProductList'
import ProductToolbar from './ProductToolbar'

interface ProductsSectionProps {
  productsState: ProductsState
  onRetry: () => void
  getQuantityInCart: (productId: number) => number
  onAddToCart: (productId: number) => void
}

function ProductsSection({
  productsState,
  onRetry,
  getQuantityInCart,
  onAddToCart,
}: ProductsSectionProps) {
  // Filters are only used by the toolbar and the list below it,
  // so this section (their nearest common parent) owns them.
  const [filters, setFilters] = useState<ProductFilters>(DEFAULT_FILTERS)

  function renderContent() {
    switch (productsState.status) {
      case 'loading':
        return <StatusMessage tone="info" title="Loading products…" />

      case 'error':
        return (
          <StatusMessage
            tone="error"
            title={`Could not load products. ${productsState.message}.`}
          >
            <button className="button" type="button" onClick={onRetry}>
              Try again
            </button>
          </StatusMessage>
        )

      case 'success': {
        const { products } = productsState
        if (products.length === 0) {
          return (
            <StatusMessage tone="info" title="No products are available yet." />
          )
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
              <ProductList
                products={visibleProducts}
                getQuantityInCart={getQuantityInCart}
                onAddToCart={onAddToCart}
              />
            ) : (
              <StatusMessage
                tone="info"
                title="No products match these filters."
              >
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
    }
  }

  return (
    <section
      id="products"
      className="panel products-section"
      aria-labelledby="products-title"
    >
      <h2 id="products-title">Products</h2>
      {renderContent()}
    </section>
  )
}

export default ProductsSection
