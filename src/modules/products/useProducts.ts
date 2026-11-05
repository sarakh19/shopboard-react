import { useEffect, useState } from 'react'
import { fetchProducts } from './products.api'
import type { ProductsState } from './products.types'

export function useProducts() {
  const [state, setState] = useState<ProductsState>({ status: 'loading' })
  // Changing this number starts a new request (used by the Retry button).
  const [requestId, setRequestId] = useState(0)

  useEffect(() => {
    // Fetching is a legitimate effect: it synchronizes with an external system.
    const controller = new AbortController()

    fetchProducts(controller.signal)
      .then((products) => setState({ status: 'success', products }))
      .catch((error: unknown) => {
        if (controller.signal.aborted) return
        const message = error instanceof Error ? error.message : 'Unknown error'
        setState({ status: 'error', message })
      })

    // Cancel the request if the component unmounts or a retry starts.
    return () => controller.abort()
  }, [requestId])

  function retry() {
    setState({ status: 'loading' })
    setRequestId((id) => id + 1)
  }

  return { state, retry }
}
