import { Link, useParams } from 'react-router'
import AsyncBoundary from '../../../shared/components/AsyncBoundary'
import StatusMessage from '../../../shared/components/StatusMessage'
import ProductDetails from '../components/ProductDetails'

const NOT_FOUND_TITLE = 'We could not find this product.'

function ProductDetailsPage() {
  // The id comes from the URL (/products/:productId) as a string.
  const { productId } = useParams()
  const id = Number(productId)
  const isValidId = Number.isInteger(id) && id > 0

  return (
    <section className="panel" aria-labelledby="product-title">
      <p>
        <Link to="/products">← Back to products</Link>
      </p>
      <h1 id="product-title" className="visually-hidden">
        Product details
      </h1>
      {isValidId ? (
        <AsyncBoundary
          loadingTitle="Loading product…"
          errorTitle="Could not load this product."
          notFoundTitle={NOT_FOUND_TITLE}
          resetKeys={[id]}
        >
          <ProductDetails productId={id} />
        </AsyncBoundary>
      ) : (
        // No request for an id like "abc": it can never exist.
        <StatusMessage tone="info" title={NOT_FOUND_TITLE} />
      )}
    </section>
  )
}

export default ProductDetailsPage
