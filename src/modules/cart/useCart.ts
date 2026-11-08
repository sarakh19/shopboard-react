import { use } from 'react'
import { useProducts } from '../products/useProducts'
import { CartContext } from './cart.context'
import { getCartLines } from './cart.logic'
import type { CartContextValue, CartLine } from './cart.types'

// Reads the cart from the nearest CartProvider.
export function useCart(): CartContextValue {
  const cart = use(CartContext)
  if (cart === null) {
    throw new Error('useCart() must be used inside <CartProvider>')
  }
  return cart
}

// Cart rows joined with their products (names and prices). It needs the
// products, so it suspends while they load: use it inside an AsyncBoundary.
export function useCartLines(): CartLine[] {
  const { items } = useCart()
  const products = useProducts()
  return getCartLines(items, products)
}
