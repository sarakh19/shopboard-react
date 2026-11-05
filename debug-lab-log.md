# Debug lab log

Bugs found in the Debug Lab shop at
[shopboard-api.vercel.app/debug-lab](https://shopboard-api.vercel.app/debug-lab),
using React DevTools and the browser Console. The fixes below are the code I would write in
the lab's source (`debug-lab-src.zip`). ShopBoard React already follows each fix.

## Bug 1

- **What I saw:** After reloading the page, the Console showed the React warning
  `Each child in a list should have a unique "key" prop`, naming `CategoryChips`.
- **Component:** `CategoryChips`
- **How I found it:** Console warning. The sentence
  `Check the render method of CategoryChips` named the component, and I opened
  `CategoryChips.tsx` in the Sources tab.
- **Cause:** `CategoryChips.tsx` line 9 renders `<span className="chip">{category}</span>`
  inside `categories.map(...)` without a `key`. React needs a key on every list item to know
  which item is which between renders.
- **Fix:**
  ```tsx
  <p className="chips">
    {categories.map((category) => (
      <span key={category} className="chip">
        {category}
      </span>
    ))}
  </p>
  ```

## Bug 2

- **What I saw:** A stray `0` appeared on the sold-out product cards and in the empty cart.
  Nobody wrote that `0` in the page text.
- **Component:** `StockNote` and `CartPanel`
- **How I found it:** Looked at the page. In the Components tab, the sold-out cards'
  `StockNote` had the prop `stock: 0`, and the empty `CartPanel` had `cart: []`.
- **Cause:** `StockNote.tsx` line 6 uses `{stock && <span>…</span>}` and `CartPanel.tsx`
  line 19 uses `{cart.length && <ul>…</ul>}`. When the number is `0`, `0 && x` evaluates to
  `0`, and React renders numbers, so `0` is shown.
- **Fix:** Use a boolean condition before `&&`:
  `{stock > 0 && <span>Only {stock} left</span>}` in `StockNote` and
  `{cart.length > 0 && <ul>…</ul>}` in `CartPanel`.

## Bug 3

- **What I saw:** I saved (♡) the Leather Tote Bag, then sorted by _Price: low to high_.
  The heart moved to a different product, the one now in the first position.
- **Component:** `ProductList` (the heart's state lives in `ProductCard`)
- **How I found it:** Components tab. Each `ProductCard` showed `key="0"`, `key="1"`, …
  The keys stayed in the same order after sorting while the products changed.
  The `saved` state was in the hooks of the card with `key="0"`.
- **Cause:** `ProductList.tsx` line 18 uses `key={index}`. React keeps each component's state
  by its key. After sorting, `key="0"` belongs to a different product, so the `saved` state
  stays with position 0 instead of with the Leather Tote Bag.
- **Fix:** Use a stable ID from the data:
  ```tsx
  <ProductCard key={product.id} product={product} onAdd={onAdd} />
  ```

## Bug 4

- **What I saw:** After sorting by price and going back to _Featured_, the products stayed in
  price order instead of the original order from page load.
- **Component:** `ProductList`
- **How I found it:** Components tab. I selected `ProductList` and compared its `products`
  prop before and after sorting. The prop itself had changed order, even though `App` never
  changes it.
- **Cause:** `ProductList.tsx` line 13 calls `products.sort(...)`. `sort()` reorders the
  array in place, so it changed the shared `PRODUCTS` array (a prop). The original order is
  lost.
- **Fix:** Sort a copy, never the prop:
  ```tsx
  const shown =
    sort === 'price-asc'
      ? products.toSorted((a, b) => a.price - b.price)
      : products
  ```

## Bug 5

- **What I saw:** I added the Canvas Backpack and clicked **+** twice. The quantity and the
  total did not change. When I added another product, the backpack quantity jumped to 3.
- **Component:** `CartRow` (with `App`, which owns the cart)
- **How I found it:** Components tab. After clicking **+**, `CartRow`'s `item.qty` prop
  was higher than the number on the screen. With _Highlight updates when components
  render_ turned on, clicking **+** did not re-render anything.
- **Cause:** `CartRow.tsx` line 11 mutates the prop: `item.qty = item.qty + 1`. Then
  `App.tsx` line 35 calls `setCart(cart)` with the same array. React compares the old and
  new state by reference, sees the same array, and skips the re-render. The hidden change
  only appears at the next render (adding another product).
- **Fix:** In `CartRow`, send the ID up instead of changing the prop:

  ```tsx
  <button type="button" onClick={() => onIncrease(item.id)}>
    +
  </button>
  ```

  In `App`, which owns the cart, create a new array:

  ```tsx
  function increase(id: number) {
    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item,
      ),
    )
  }
  ```
