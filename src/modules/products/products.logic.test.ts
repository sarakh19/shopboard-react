/// <reference types="node" />
import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import type { Product } from './products.types'
import {
  DEFAULT_FILTERS,
  getCategories,
  getVisibleProducts,
  matchesPrice,
  matchesQuery,
} from './products.logic.ts'

const products: Product[] = [
  { id: 1, name: 'Wireless Mouse', category: 'Tech', price: 25, inStock: true },
  { id: 2, name: 'Standing Desk', category: 'Home', price: 300, inStock: false },
  { id: 3, name: 'USB Hub', category: 'Tech', price: 60, inStock: true },
]

const names = (list: Product[]) => list.map((product) => product.name)

describe('products logic', () => {
  it('lists each category once, in first-seen order', () => {
    assert.deepEqual(getCategories(products), ['Tech', 'Home'])
  })

  it('matches price ranges at their boundaries', () => {
    assert.equal(matchesPrice(49.99, 'under-50'), true)
    assert.equal(matchesPrice(50, '50-100'), true)
    assert.equal(matchesPrice(100, '50-100'), true)
    assert.equal(matchesPrice(100, 'over-100'), false)
    assert.equal(matchesPrice(1000, 'all'), true)
  })

  it('searches names case-insensitively and ignores extra spaces', () => {
    assert.equal(matchesQuery('Wireless Mouse', '  MOUSE '), true)
    assert.equal(matchesQuery('Wireless Mouse', ''), true)
    assert.equal(matchesQuery('Wireless Mouse', 'desk'), false)
  })

  it('returns every product with the default filters', () => {
    assert.deepEqual(names(getVisibleProducts(products, DEFAULT_FILTERS)), [
      'Wireless Mouse',
      'Standing Desk',
      'USB Hub',
    ])
  })

  it('combines category filter and price sorting', () => {
    const visible = getVisibleProducts(products, {
      ...DEFAULT_FILTERS,
      category: 'Tech',
      sort: 'price-desc',
    })
    assert.deepEqual(names(visible), ['USB Hub', 'Wireless Mouse'])
  })

  it('does not reorder the original array when sorting', () => {
    getVisibleProducts(products, { ...DEFAULT_FILTERS, sort: 'price-asc' })
    assert.deepEqual(names(products), ['Wireless Mouse', 'Standing Desk', 'USB Hub'])
  })
})
