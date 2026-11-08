import { use } from 'react'
import { createRequestCache } from '../../shared/api/requestCache'
import { fetchProduct, fetchProducts } from './products.api'
import type { Product } from './products.types'

const productListRequests = createRequestCache<Product[]>()
const productRequests = createRequestCache<Product>()

// use() reads the promise: while it is pending, the component suspends and the
// nearest <Suspense> shows its fallback; if it fails, the nearest Error
// Boundary shows its error. No useEffect and no loading/error state needed.
export function useProducts(): Product[] {
  return use(productListRequests('all', fetchProducts))
}

export function useProduct(id: number): Product {
  return use(productRequests(String(id), () => fetchProduct(id)))
}
