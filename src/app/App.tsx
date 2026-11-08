import { lazy } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router'
import CartProvider from '../modules/cart/components/CartProvider'
import RootLayout from './RootLayout'

// Each page is its own JavaScript file, downloaded only when the page is
// first opened. RootLayout's <Suspense> shows a message while it downloads.
const HomePage = lazy(() => import('./pages/HomePage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))
const ProductsPage = lazy(
  () => import('../modules/products/pages/ProductsPage'),
)
const ProductDetailsPage = lazy(
  () => import('../modules/products/pages/ProductDetailsPage'),
)
const CartPage = lazy(() => import('../modules/cart/pages/CartPage'))
const CheckoutPage = lazy(
  () => import('../modules/checkout/pages/CheckoutPage'),
)

function App() {
  return (
    <BrowserRouter>
      {/* Above the routes, so every page shares the same cart. */}
      <CartProvider>
        <Routes>
          <Route element={<RootLayout />}>
            <Route index element={<HomePage />} />
            <Route path="products" element={<ProductsPage />} />
            <Route
              path="products/:productId"
              element={<ProductDetailsPage />}
            />
            <Route path="cart" element={<CartPage />} />
            <Route path="checkout" element={<CheckoutPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </CartProvider>
    </BrowserRouter>
  )
}

export default App
