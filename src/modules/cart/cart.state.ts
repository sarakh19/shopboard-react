// Cart persistence. This is the only module that touches localStorage.
import type { Cart, CartItem } from './cart.types'

// Versioned key: if the saved shape ever changes, old data is simply ignored.
const STORAGE_KEY = 'shopboard:cart:v1'

function isCartItem(value: unknown): value is CartItem {
  // The `in` checks let TypeScript narrow the type without an unsafe `as` cast.
  return (
    typeof value === 'object' &&
    value !== null &&
    'productId' in value &&
    'quantity' in value &&
    typeof value.productId === 'number' &&
    typeof value.quantity === 'number' &&
    Number.isInteger(value.quantity) &&
    value.quantity > 0
  )
}

export function loadCart(): Cart {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
    // Valid JSON can still be the wrong shape, e.g. {} or "hello".
    if (!Array.isArray(saved)) return []
    return saved.filter(isCartItem)
  } catch {
    // Corrupted JSON or blocked storage: start with an empty cart.
    return []
  }
}

export function saveCart(cart: Cart): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart))
  } catch {
    // Storage can be blocked (e.g. private browsing); the cart still works until reload.
  }
}
