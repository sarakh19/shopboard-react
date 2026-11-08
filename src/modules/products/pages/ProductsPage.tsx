import AsyncBoundary from '../../../shared/components/AsyncBoundary'
import ProductCatalog from '../components/ProductCatalog'

function ProductsPage() {
  return (
    <section className="panel" aria-labelledby="products-title">
      <h1 id="products-title" className="page-title">
        Products
      </h1>
      <AsyncBoundary
        loadingTitle="Loading products…"
        errorTitle="Could not load products."
      >
        <ProductCatalog />
      </AsyncBoundary>
    </section>
  )
}

export default ProductsPage
