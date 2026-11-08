import { useState, type ReactNode } from 'react'
import type { Product } from '../../products/products.types'
import { CartContext } from '../cart.context'
import {
  addItem,
  changeQuantity,
  getCartCount,
  removeItem,
} from '../cart.logic'
import { loadCart, saveCart } from '../cart.state'
import type { Cart } from '../cart.types'

interface CartProviderProps {
  children: ReactNode
}

// The one owner of the cart. It wraps every page, so the header, the product
// pages, the cart page, and checkout all read the same cart without passing
// it through props.
function CartProvider({ children }: CartProviderProps) {
  // Lazy initializer: localStorage is read once, not on every render.
  const [items, setItems] = useState<Cart>(loadCart)

  // Every cart change goes through here: update React state, then persist.
  // Saving in the action (an event) avoids an extra useEffect.
  function updateCart(nextItems: Cart) {
    setItems(nextItems)
    saveCart(nextItems)
  }

  function addToCart(product: Product) {
    // An unavailable product can never enter the cart.
    if (!product.inStock) return
    updateCart(addItem(items, product.id))
  }

  function getQuantity(productId: number) {
    return items.find((item) => item.productId === productId)?.quantity ?? 0
  }

  const value = {
    items,
    // Derived from items during render, so it is not stored as state.
    count: getCartCount(items),
    getQuantity,
    addToCart,
    increase: (productId: number) =>
      updateCart(changeQuantity(items, productId, 1)),
    decrease: (productId: number) =>
      updateCart(changeQuantity(items, productId, -1)),
    remove: (productId: number) => updateCart(removeItem(items, productId)),
    clearCart: () => updateCart([]),
  }

  return <CartContext value={value}>{children}</CartContext>
}

export default CartProvider
