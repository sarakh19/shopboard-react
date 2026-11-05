import { useState } from 'react'
import Footer from '../components/Footer'
import Header from '../components/Header'
import Hero from '../components/Hero'
import {
  addItem,
  changeQuantity,
  getCartCount,
  getCartLines,
  getCartTotal,
  removeItem,
} from '../modules/cart/cart.logic'
import { loadCart, saveCart } from '../modules/cart/cart.state'
import type { Cart } from '../modules/cart/cart.types'
import CartPanel from '../modules/cart/components/CartPanel'
import ProductsSection from '../modules/products/components/ProductsSection'
import type { Product } from '../modules/products/products.types'
import { useProducts } from '../modules/products/useProducts'

// Hoisted so the "no products yet" value is the same array on every render.
const NO_PRODUCTS: Product[] = []

function App() {
  const { state: productsState, retry } = useProducts()

  // The cart is shared by Header, ProductsSection, and CartPanel,
  // so App (their nearest common parent) owns it.
  // Lazy initializer: localStorage is read once, not on every render.
  const [cart, setCart] = useState<Cart>(loadCart)

  const products =
    productsState.status === 'success' ? productsState.products : NO_PRODUCTS

  // Derived values: calculated during render instead of stored in state.
  const cartLines = getCartLines(cart, products)
  const cartCount = getCartCount(cartLines)
  const cartTotal = getCartTotal(cartLines)

  // Every cart change goes through here: update React state, then persist.
  // Saving in the event handler avoids an extra useEffect.
  function updateCart(nextCart: Cart) {
    setCart(nextCart)
    saveCart(nextCart)
  }

  function handleAddToCart(productId: number) {
    const product = products.find((item) => item.id === productId)
    // Guard here too: an unavailable product can never enter the cart.
    if (product === undefined || !product.inStock) return
    updateCart(addItem(cart, productId))
  }

  function getQuantityInCart(productId: number) {
    return cart.find((item) => item.productId === productId)?.quantity ?? 0
  }

  return (
    <>
      <Header cartCount={cartCount} />

      <main id="top" className="container">
        <Hero />

        <div className="layout">
          <ProductsSection
            productsState={productsState}
            onRetry={retry}
            getQuantityInCart={getQuantityInCart}
            onAddToCart={handleAddToCart}
          />
          <CartPanel
            productsStatus={productsState.status}
            lines={cartLines}
            count={cartCount}
            total={cartTotal}
            onIncrease={(id) => updateCart(changeQuantity(cart, id, 1))}
            onDecrease={(id) => updateCart(changeQuantity(cart, id, -1))}
            onRemove={(id) => updateCart(removeItem(cart, id))}
          />
        </div>
      </main>

      <Footer />
    </>
  )
}

export default App
