# ShopBoard React

An educational shopping dashboard built with **React, TypeScript, and Vite** for
_Day 4: React Fundamentals & Components_.

Users can browse products loaded from an API, search, filter, and sort them, add available
products to a cart, change quantities, and keep their cart after a page reload.

## Technology stack

| Area     | Tools                                                                          |
| -------- | ------------------------------------------------------------------------------ |
| UI       | React 19 (function components + Hooks)                                         |
| Language | TypeScript (strict mode)                                                       |
| Build    | Vite                                                                           |
| Quality  | ESLint, Prettier, Husky, lint-staged                                           |
| Styling  | Plain CSS, mobile-first, light and dark themes                                 |
| Data     | [ShopBoard API](https://shopboard-api.vercel.app); `localStorage` for the cart |

## Getting started

Requirements: Node.js 20 or newer.

```bash
npm install        # install dependencies (also installs the Husky git hook)
npm run dev        # start the dev server at http://localhost:5173
```

Other commands:

```bash
npm run typecheck     # TypeScript type checking (tsc -b)
npm run lint          # ESLint (fails on any warning)
npm run format        # format all files with Prettier
npm run format:check  # check formatting
npm run build         # type-check + production build into dist/
npm run preview       # serve the production build
```

Before each commit, Husky runs **lint-staged**, which runs ESLint and Prettier on the staged files.

## Folder structure

```
src/
├── app/
│   └── App.tsx                     # Root: owns shared state, composes the page
├── components/                     # Layout components
│   ├── Header.tsx
│   ├── Hero.tsx
│   └── Footer.tsx
├── modules/
│   ├── products/
│   │   ├── components/
│   │   │   ├── ProductsSection.tsx
│   │   │   ├── ProductToolbar.tsx
│   │   │   ├── ProductList.tsx
│   │   │   └── ProductCard.tsx
│   │   ├── products.types.ts       # Product, filter, and request-state types
│   │   ├── products.api.ts         # fetchProducts(): validation + toProduct() mapper
│   │   ├── products.logic.ts       # Pure search / filter / sort functions
│   │   └── useProducts.ts          # Loading / error / success request state
│   └── cart/
│       ├── components/
│       │   ├── CartPanel.tsx
│       │   └── CartRow.tsx
│       ├── cart.types.ts           # CartItem, Cart, CartLine
│       ├── cart.logic.ts           # Pure cart updates and totals
│       └── cart.state.ts           # localStorage persistence
├── shared/
│   ├── api/
│   │   └── client.ts               # getJson(): the only file that calls fetch
│   ├── formatPrice.ts
│   └── ui/
│       └── StatusMessage.tsx       # Reusable loading / error / empty message
├── main.tsx
└── index.css
```

## Component tree

```
App                         state: cart, product request (via useProducts)
├── Header                  props: cartCount
├── Hero
├── ProductsSection         props: productsState, onRetry, getQuantityInCart, onAddToCart
│   │                       state: filters
│   ├── StatusMessage       props: tone, title, children (loading / error / empty / no match)
│   ├── ProductToolbar      props: categories, filters, onFiltersChange, onReset
│   └── ProductList         props: products, getQuantityInCart, onAddToCart
│       └── ProductCard     props: product, quantityInCart, onAddToCart
├── CartPanel               props: productsStatus, lines, count, total, onIncrease, onDecrease, onRemove
│   ├── StatusMessage       props: tone, title (loading / error / empty)
│   └── CartRow             props: line, onIncrease, onDecrease, onRemove
└── Footer
```

The tree is easy to inspect with **React Developer Tools**: every component is a named
function with a default export, so it appears by name with its props and state.

## Props and state ownership

State lives in the **nearest common parent** of the components that need it.

| State                  | Owner                 | Why there                                                                   |
| ---------------------- | --------------------- | --------------------------------------------------------------------------- |
| `cart`                 | `App`                 | Needed by `Header` (count), `ProductsSection` (add), and `CartPanel` (rows) |
| product request status | `App` (`useProducts`) | Products are needed by both the product list and the cart rows              |
| `filters`              | `ProductsSection`     | Only `ProductToolbar` and `ProductList` use them                            |

- **Data flows down** through props: `App → ProductsSection → ProductList → ProductCard`.
- **Events flow up** through callbacks: clicking _Add to Cart_ calls
  `onAddToCart(product.id)`, which travels up to `App`, and `App` updates the cart.
- **Derived values are not stored in state.** Cart count, cart total, cart rows, and the
  visible (searched, filtered, and sorted) products are calculated during render.

## Features

- Products loaded from the ShopBoard API, validated at runtime, and converted to the app's
  own `Product` type.
- **Loading**, **error** (with a _Try again_ button), **empty**, and **success** states.
- Product cards rendered with `.map()` and stable `product.id` keys.
- Conditional rendering: out-of-stock products show a label instead of an _Add to Cart_ button.
  `App` also refuses to add an unavailable product.
- Search by product name, filter by category and price, sort by price, reset filters, and a
  "no matches" empty state. Search, filters, and sorting all work together.
- Cart with increase, decrease, and remove; the cart count appears in the header.
- The cart is saved to `localStorage` under a versioned key and survives reloads. Corrupted
  saved data is ignored instead of crashing the page.
- Responsive layout (1 → 2 → 3 product columns, cart beside the products on wide screens),
  light and dark themes, labeled form controls, and visible keyboard focus.

## Architecture

The code is split into **feature modules** (`products`, `cart`) instead of by file type.
Inside each module, every file has one job:

| File type              | Responsibility             | Allowed to use                    |
| ---------------------- | -------------------------- | --------------------------------- |
| `*.types.ts`           | Type definitions           | Nothing else                      |
| `shared/api/client.ts` | HTTP requests              | `fetch` (the only file that does) |
| `*.api.ts`             | API paths, checks, mapping | `getJson()` from the client       |
| `*.logic.ts`           | Pure calculations          | Only its arguments                |
| `*.state.ts`           | Persistence                | `localStorage`                    |
| `use*.ts`              | React state for a request  | React Hooks + the API module      |
| `components/*.tsx`     | Rendering and user events  | Props, callbacks, logic functions |

Key decisions:

- **The cart stores only `{ productId, quantity }`.** Names and prices always come from the
  product data, so a saved cart can never show an outdated price.
- **Pure logic is separate from React.** `cart.logic.ts` and `products.logic.ts` take data and
  return new data, so they are easy to read and test and never mutate state.
- **Untrusted data is validated.** API responses and saved cart data are typed as `unknown`
  and checked with type guards, without `any`, `!`, or unsafe casts.
- **Fetching uses `useEffect` with an `AbortController`**, because fetching synchronizes with an
  external system. Saving the cart happens in the event handler, so no extra effect is needed.
- **The API's names stay in one place.** The API sends `title`, `category_name`, `price_cents`,
  and `in_stock`. `toProduct()` in `products.api.ts` converts them to the app's `Product`
  (`name`, `category`, `price` in dollars, `inStock`), so no component knows the API's format.

## API

Products come from `GET https://shopboard-api.vercel.app/api/products`. `BASE_URL` lives only in
`src/shared/api/client.ts`. To test the UI states, add a switch to it:

| State   | `BASE_URL`                                    |
| ------- | --------------------------------------------- |
| Success | `https://shopboard-api.vercel.app`            |
| Loading | `https://shopboard-api.vercel.app/delay/3000` |
| Error   | `https://shopboard-api.vercel.app/fail/500`   |
| Empty   | `https://shopboard-api.vercel.app/empty`      |

## What was reused from Day 3

Following the instructor's clarification, only two things were reused from the Day 3 project
(Gift Lab), adapted for React:

1. **The module-based folder structure:** one folder per feature (`modules/products`,
   `modules/cart`) and a `shared` folder for code used by several modules.
2. **The API client approach:** one `getJson(path, parse)` function in `shared/api/client.ts`
   is the only code that calls `fetch`; each module passes its own function that checks the data.

Everything else, including the types, logic, cart persistence, and all components, was written
for this React project. No Gift Lab business logic was copied.
