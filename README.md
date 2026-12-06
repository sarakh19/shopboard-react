# ShopBoard React

[![CI](https://github.com/sarakh19/shopboard-react/actions/workflows/ci.yml/badge.svg)](https://github.com/sarakh19/shopboard-react/actions/workflows/ci.yml)

A multi-page shopping app built with **React, TypeScript, and Vite**. Day 4 built the
components; Day 5 added routing, one shared cart, a validated checkout, and Suspense / Error
Boundary loading and error states.

Users can browse products loaded from an API, search, filter, and sort them, open a product
page, add available products to a cart that works on every page and survives a refresh, and
check out with a validated form.

## Technology stack

| Area     | Tools                                                                          |
| -------- | ------------------------------------------------------------------------------ |
| UI       | React 19 (function components, Hooks, `use()`, Suspense, `lazy()`)             |
| Routing  | React Router (`BrowserRouter`, nested routes, shared layout)                   |
| State    | React Context for the cart; local `useState` everywhere else                   |
| Forms    | react-hook-form, Zod (`@hookform/resolvers`), shadcn/ui                        |
| Errors   | react-error-boundary                                                           |
| Language | TypeScript (strict mode)                                                       |
| Build    | Vite                                                                           |
| Quality  | ESLint, Prettier, Husky, lint-staged, GitHub Actions CI                        |
| Tests    | `node:test` unit tests for the pure cart and product logic                     |
| Styling  | Plain CSS (mobile-first, light and dark) + Tailwind CSS for shadcn/ui          |
| Data     | [ShopBoard API](https://shopboard-api.vercel.app); `localStorage` for the cart |

## Getting started

Requirements: Node.js 20 or newer (the unit tests need Node.js 22.18+ or 24, which run TypeScript directly).

```bash
npm install        # install dependencies (also installs the Husky git hook)
npm run dev        # start the dev server at http://localhost:5173
```

Other commands:

```bash
npm run typecheck     # TypeScript type checking (tsc -b)
npm run lint          # ESLint (fails on any warning)
npm test              # unit tests for cart and product logic (node:test, no extra libraries)
npm run format        # format all files with Prettier
npm run format:check  # check formatting
npm run build         # type-check + production build into dist/
npm run preview       # serve the production build
```

Before each commit, Husky runs **lint-staged**, which runs ESLint and Prettier on the staged
files. A lint error stops the commit.

On every push, **GitHub Actions** runs lint, typecheck, the unit tests, and the production build.

## Routes

All pages share `RootLayout` (header, `<main>`, footer). Every page is loaded with
`React.lazy()`, so its code is downloaded only when the page is first opened.

| Path                   | Page                 | Module     |
| ---------------------- | -------------------- | ---------- |
| `/`                    | `HomePage`           | `app`      |
| `/products`            | `ProductsPage`       | `products` |
| `/products/:productId` | `ProductDetailsPage` | `products` |
| `/cart`                | `CartPage`           | `cart`     |
| `/checkout`            | `CheckoutPage`       | `checkout` |
| `*` (anything else)    | `NotFoundPage`       | `app`      |

## Folder structure

```
src/
├── app/
│   ├── App.tsx                     # BrowserRouter, CartProvider, routes, lazy pages
│   ├── RootLayout.tsx              # Shared layout: Header, <Outlet />, Footer
│   └── pages/
│       ├── HomePage.tsx
│       └── NotFoundPage.tsx
├── components/                     # Layout components
│   ├── Header.tsx
│   ├── Hero.tsx
│   └── Footer.tsx
├── modules/
│   ├── products/
│   │   ├── components/
│   │   │   ├── ProductCatalog.tsx  # Products + filters, empty and no-match states
│   │   │   ├── ProductToolbar.tsx
│   │   │   ├── ProductList.tsx
│   │   │   ├── ProductCard.tsx
│   │   │   └── ProductDetails.tsx
│   │   ├── pages/
│   │   │   ├── ProductsPage.tsx
│   │   │   └── ProductDetailsPage.tsx
│   │   ├── products.types.ts       # Product and filter types
│   │   ├── products.api.ts         # fetchProducts(), fetchProduct(id), toProduct()
│   │   ├── products.logic.ts       # Pure search / filter / sort functions
│   │   └── useProducts.ts          # useProducts(), useProduct(id): use() + request cache
│   ├── cart/
│   │   ├── components/
│   │   │   ├── CartProvider.tsx    # Owns the cart state and its actions
│   │   │   ├── AddToCartButton.tsx
│   │   │   ├── CartContents.tsx
│   │   │   ├── CartRow.tsx
│   │   │   └── CartSummary.tsx
│   │   ├── pages/
│   │   │   └── CartPage.tsx
│   │   ├── cart.types.ts           # CartItem, Cart, CartLine, CartContextValue
│   │   ├── cart.logic.ts           # Pure cart updates and totals
│   │   ├── cart.state.ts           # localStorage persistence
│   │   ├── cart.context.ts         # createContext()
│   │   └── useCart.ts              # useCart(), useCartLines()
│   └── checkout/
│       ├── components/
│       │   ├── CheckoutForm.tsx    # react-hook-form + zodResolver + shadcn/ui
│       │   └── OrderSummary.tsx
│       ├── pages/
│       │   └── CheckoutPage.tsx
│       └── checkout.schema.ts      # All checkout validation rules (Zod)
├── shared/
│   ├── api/
│   │   ├── client.ts               # getJson() and ApiError: the only file that calls fetch
│   │   └── requestCache.ts         # Cached promises for use(), retry of failed requests
│   ├── components/                 # Our reusable components
│   │   ├── AsyncBoundary.tsx       # Error Boundary + Suspense with "Try again"
│   │   └── StatusMessage.tsx       # Loading / error / empty message
│   ├── ui/                         # shadcn/ui components (generated, lowercase names)
│   │   ├── button.tsx
│   │   ├── field.tsx
│   │   ├── input.tsx
│   │   ├── label.tsx
│   │   └── separator.tsx           # Used by field.tsx
│   ├── lib/
│   │   └── utils.ts                # cn() helper for shadcn/ui
│   └── formatPrice.ts
├── main.tsx
└── index.css
```

## Component tree

```
App
└── BrowserRouter
    └── CartProvider                state: cart items (saved to localStorage)
        └── RootLayout              (route layout)
            ├── Header              reads: count (useCart)
            ├── AsyncBoundary       props: loadingTitle, errorTitle, resetKeys=[pathname]
            │   └── <Outlet />      one of the pages below
            └── Footer

HomePage                            /
└── Hero

ProductsPage                        /products
└── AsyncBoundary                   props: loadingTitle, errorTitle
    └── ProductCatalog              state: filters · reads: useProducts()
        ├── StatusMessage           props: tone, title, children (empty / no match)
        ├── ProductToolbar          props: categories, filters, onFiltersChange, onReset
        └── ProductList             props: products
            └── ProductCard         props: product
                └── AddToCartButton props: product · reads: getQuantity, addToCart

ProductDetailsPage                  /products/:productId · reads: useParams()
├── StatusMessage                   (invalid id)
└── AsyncBoundary                   props: …, notFoundTitle, resetKeys=[id]
    └── ProductDetails              props: productId · reads: useProduct(id)
        └── AddToCartButton         props: product

CartPage                            /cart · reads: items
├── StatusMessage                   (empty cart)
└── AsyncBoundary
    └── CartContents                reads: useCartLines()
        ├── CartRow                 props: line · reads: increase, decrease, remove
        └── CartSummary             props: lines

CheckoutPage                        /checkout · state: customerName · reads: items, clearCart
├── StatusMessage                   (empty cart)
├── CheckoutForm                    props: onPlaceOrder · react-hook-form owns the fields
│   └── Field, FieldLabel, Input, FieldError, Button   (shadcn/ui)
└── AsyncBoundary
    └── OrderSummary                reads: useCartLines()
        └── CartSummary             props: lines

NotFoundPage                        *
```

`StatusMessage` is also the fallback inside every `AsyncBoundary` (loading, error with
_Try again_, not found). The tree is easy to inspect with **React Developer Tools**: every
component is a named function with a default export.

## State: one owner, one copy

| State                    | Owner                         | Why there                                                         |
| ------------------------ | ----------------------------- | ----------------------------------------------------------------- |
| cart items               | `CartProvider` (Context)      | Needed on every page: header badge, product cards, cart, checkout |
| product list / a product | request cache (`useProducts`) | Server data, not React state: `use()` reads a cached promise      |
| `filters`                | `ProductCatalog`              | Only the toolbar and the list use them                            |
| form values and errors   | react-hook-form               | Only the checkout form uses them                                  |
| `customerName`           | `CheckoutPage`                | Only this page shows the "Thank you" message after placing order  |
| current URL / product id | React Router                  | The URL is the source of truth; pages read it with `useParams()`  |

- **Why Context and not Zustand:** the cart is small, changes only on clicks, and React
  already has Context, so no extra library is needed. The provider re-renders only when the
  cart changes. If many unrelated parts of the app needed to subscribe to small slices of a
  large store, Zustand's selectors would be the better choice.
- **Components change the cart only through actions.** `useCart()` gives `addToCart`,
  `increase`, `decrease`, `remove`, and `clearCart`. Nobody gets `setItems`. Every action
  creates a new array (in `cart.logic.ts`) and saves it to `localStorage` in the same event,
  so no `useEffect` is needed.
- **No prop drilling.** `Header`, `AddToCartButton`, and `CartRow` read the cart with
  `useCart()` instead of receiving cart props through components that do not use them.
- **Derived values are not state.** The cart count, cart lines, subtotals, total, categories,
  and visible products are calculated during render.

## Loading, error, and empty states

- **Suspense + `use()`**: `useProducts()` and `useProduct(id)` call `use()` on a cached
  promise. While it is pending, the nearest `<Suspense>` shows a loading message.
- **Error Boundaries** (`react-error-boundary`): a failed request shows an error with a
  _Try again_ button. `onReset` removes the failed requests from the cache, so the retry
  fetches again. A 404 on the product page shows "not found" instead of a retry.
- **Each part has its own boundary.** The header, the cart badge, and the checkout form keep
  working while the products load or fail. At checkout, the form is usable even if the order
  summary fails.
- **Empty and no-match states**: no products from the API, no products matching the filters,
  an empty cart, an empty checkout, an invalid or unknown product id, and an unknown URL.
- **No effect that does not need to be one.** There is no `useEffect` in the app: data is read
  with `use()`, the cart is saved in its actions, and derived values are calculated.

## Checkout form

- One Zod schema (`checkout.schema.ts`) holds every rule and message; the form type is
  `z.infer<typeof checkoutSchema>`.
- `useForm({ resolver: zodResolver(checkoutSchema), mode: 'onTouched' })`: errors appear when
  a field is left or on submit, and update while typing after that.
- shadcn/ui `Field`, `FieldLabel`, `Input`, `FieldError`, and `Button`. Each input has a
  label, `autoComplete`, `aria-invalid`, and `aria-describedby` pointing to its error.
- On an invalid submit, the first invalid field is focused. On success, the cart is cleared
  and a confirmation is shown.

## API

Products come from `GET /api/products` and one product from `GET /api/products/:id`.
`BASE_URL` lives only in `src/shared/api/client.ts`. To test the UI states, add a switch to it:

| State   | `BASE_URL`                                    |
| ------- | --------------------------------------------- |
| Success | `https://shopboard-api.vercel.app`            |
| Loading | `https://shopboard-api.vercel.app/delay/3000` |
| Error   | `https://shopboard-api.vercel.app/fail/500`   |
| Empty   | `https://shopboard-api.vercel.app/empty`      |

## Architecture

The code is split into **feature modules** (`products`, `cart`, `checkout`) instead of by file
type. Inside each module, every file has one job:

| File type              | Responsibility                 | Allowed to use                    |
| ---------------------- | ------------------------------ | --------------------------------- |
| `*.types.ts`           | Type definitions               | Nothing else                      |
| `shared/api/client.ts` | HTTP requests                  | `fetch` (the only file that does) |
| `*.api.ts`             | API paths, checks, mapping     | `getJson()` from the client       |
| `*.logic.ts`           | Pure calculations              | Only its arguments                |
| `*.state.ts`           | Persistence                    | `localStorage`                    |
| `*.context.ts`         | The Context object             | `createContext`                   |
| `*.schema.ts`          | Validation rules               | Zod                               |
| `use*.ts`              | Reading a feature's data       | React Hooks + logic, API          |
| `components/*.tsx`     | Rendering and user events      | Props, hooks, logic functions     |
| `pages/*.tsx`          | One route: layout of its parts | Components, `AsyncBoundary`       |

Key decisions:

- **The cart stores only `{ productId, quantity }`.** Names and prices always come from the
  product data, so a saved cart can never show an outdated price.
- **Pure logic is separate from React.** `cart.logic.ts` and `products.logic.ts` take data and
  return new data, so they never mutate state.
- **Untrusted data is validated.** API responses and saved cart data are typed as `unknown`
  and checked with type guards, without `any`, `!`, or unsafe casts.
- **The API's names stay in one place.** `toProduct()` in `products.api.ts` converts `title`,
  `category_name`, `price_cents`, and `in_stock` to the app's `Product`.
- **shadcn/ui uses the app's colors.** `index.css` maps shadcn's color names (`primary`,
  `destructive`, `input`…) to the existing ShopBoard tokens, so the form matches the design.

## What was reused from Day 3

Following the instructor's clarification, only two things were reused from the Day 3 project
(Gift Lab), adapted for React:

1. **The module-based folder structure:** one folder per feature and a `shared` folder for
   code used by several modules.
2. **The API client approach:** one `getJson(path, parse)` function in `shared/api/client.ts`
   is the only code that calls `fetch`; each module passes its own function that checks the data.

Everything else was written for this React project. No Gift Lab business logic was copied.
