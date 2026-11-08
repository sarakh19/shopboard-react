// React's use() must receive the SAME promise on every render. A promise
// created during render would be new each time and start a new request on
// every render. So each request is started once and cached by key.
//
// A failed request stays in the cache, so React can show its error.
// retryFailedRequests() removes failed requests, so the next render
// (after the user clicks "Try again") starts them again.

const clearFailedFunctions: (() => void)[] = []

export function createRequestCache<Value>() {
  const requests = new Map<string, Promise<Value>>()
  const failedKeys = new Set<string>()

  clearFailedFunctions.push(() => {
    for (const key of failedKeys) {
      requests.delete(key)
    }
    failedKeys.clear()
  })

  return function getRequest(
    key: string,
    load: () => Promise<Value>,
  ): Promise<Value> {
    const cached = requests.get(key)
    if (cached !== undefined) return cached

    const request = load()
    request.catch(() => failedKeys.add(key))
    requests.set(key, request)
    return request
  }
}

export function retryFailedRequests(): void {
  for (const clearFailed of clearFailedFunctions) {
    clearFailed()
  }
}
