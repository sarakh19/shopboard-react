/// <reference types="node" />
import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import type { Product } from '../products/products.types'
import {
  addItem,
  changeQuantity,
  getCartCount,
  getCartLines,
  getCartTotal,
  removeItem,
} from './cart.logic.ts'

const products: Product[] = [
  { id: 1, name: 'Mouse', category: 'Tech', price: 20, inStock: true },
  { id: 2, name: 'Desk', category: 'Home', price: 150, inStock: true },
]

describe('cart logic', () => {
  it('adds a new product with quantity 1', () => {
    assert.deepEqual(addItem([], 1), [{ productId: 1, quantity: 1 }])
  })

  it('increases the quantity when the product is already in the cart', () => {
    assert.deepEqual(addItem([{ productId: 1, quantity: 1 }], 1), [
      { productId: 1, quantity: 2 },
    ])
  })

  it('never changes the cart it receives', () => {
    const cart = [{ productId: 1, quantity: 1 }]
    addItem(cart, 1)
    changeQuantity(cart, 1, 1)
    removeItem(cart, 1)
    assert.deepEqual(cart, [{ productId: 1, quantity: 1 }])
  })

  it('removes an item when its quantity reaches 0', () => {
    assert.deepEqual(changeQuantity([{ productId: 1, quantity: 1 }], 1, -1), [])
  })

  it('removes an item', () => {
    const cart = [
      { productId: 1, quantity: 1 },
      { productId: 2, quantity: 3 },
    ]
    assert.deepEqual(removeItem(cart, 1), [{ productId: 2, quantity: 3 }])
  })

  it('builds cart lines and skips products that no longer exist', () => {
    const lines = getCartLines(
      [
        { productId: 1, quantity: 2 },
        { productId: 99, quantity: 1 },
      ],
      products,
    )
    assert.equal(lines.length, 1)
    assert.equal(lines[0]?.subtotal, 40)
  })

  it('counts items and totals prices', () => {
    const lines = getCartLines(
      [
        { productId: 1, quantity: 2 },
        { productId: 2, quantity: 1 },
      ],
      products,
    )
    assert.equal(getCartCount(lines), 3)
    assert.equal(getCartTotal(lines), 190)
  })
})
