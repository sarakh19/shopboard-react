import type { Product } from '../products/products.types'

// The cart stores only IDs and quantities. Names and prices stay in the
// product data, so a saved cart can never hold an outdated price.
export interface CartItem {
  productId: number
  quantity: number
}

export type Cart = CartItem[]

// A display-ready cart row: the item joined with its full product.
export interface CartLine {
  product: Product
  quantity: number
  subtotal: number
}
