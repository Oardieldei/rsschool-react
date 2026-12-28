# Decision log — Mini-shop (Task 3)

## 2026-12-24 — State library choice

- **Did:** Discussed state library options with mentor; chose Redux Toolkit.
- **Options considered:** Redux Toolkit vs Zustand (criteria: structure vs boilerplate, selective subscriptions, immutability, tooling/persistence, testing; reading: docs/state-management.md).
- **Decision & justification:** Redux Toolkit — chosen to deeply understand how state managers work (discussed with mentor).
- **Concepts explained:** None yet (first decision point).
- **TODO:** proceed to store shape/slices decision.

## 2026-12-24 — Store shape and slices

- **Did:** Decided store structure with Redux Toolkit.
- **Options considered:** Single combined slice vs separate slices for products and cart vs hybrid approach; cart item shape (id + quantity vs full product copy); derived values (totals, counters) stored vs computed via selectors. Criteria: separate server data from client state, testability, partial updates (Feature 3). Reading: docs/state-management.md (Redux Toolkit guide).
- **Decision & justification:** Two slices (products and cart) separate the entities; storing only id + quantity in the cart avoids duplication; counters (including sum) are calculated on change to stay current and not clutter data.
- **Concepts explained:** Store shape separation, derived state via selectors vs stored state, partial updates requirement.
- **TODO:** proceed to Context vs store decision (theme vs cart).

## 2026-12-24 — Context vs store (theme vs cart)

- **Did:** Decided where theme and cart state live.
- **Options considered:** Theme in Context + cart in store vs everything in Context vs everything in store. Criteria: how often the value changes, how many components read it, Context has no selective subscription (every consumer re-renders on any value change). Reading: docs/context-api.md → Understanding Context API.
- **Decision & justification:** Theme in Context (rare change, app-wide read); cart in store (frequent changes, selective subscription — only affected components re-render).
- **Concepts explained:** Context has no selective subscription; theme fits Context because it changes rarely; cart fits store because it changes often and needs partial updates.
- **TODO:** proceed to cart persistence approach decision (middleware vs custom hook).

## 2026-12-24 — Cart persistence approach

- **Did:** Decided how cart state persists to localStorage.
- **Options considered:** Redux Toolkit middleware/store subscription vs custom hook syncing to localStorage. Criteria: where sync logic lives, rehydration on load, testability. Reading: docs/state-management.md (Redux Toolkit persistence).
- **Decision & justification:** Custom hook for cart persistence — separates concerns and helps understand the interaction between mechanisms during learning.
- **Concepts explained:** Persistence means state survives page reload via localStorage; custom hook keeps sync logic outside the store.
- **TODO:** proceed to testing strategy decision (Vitest/RTL for store, components, theme context).

## 2026-12-25 — Initial store setup

- **Did:** Set up Redux Toolkit store with `products` and `cart` slices, `productApi` and `fetchProducts` thunk; connected via `<Provider>` in App.
- **Options considered:** (store shape already logged) two slices vs single; cart item id+quantity vs full copy; persistence via custom hook vs middleware.
- **Decision & justification:** Two slices (products/cart), cart stores id+quantity only, custom hook for persistence — as previously logged.
- **Concepts explained:** Redux Toolkit slice/thunk setup, Provider wiring, derived state via selectors.
- **TODO:** dispatch fetchProducts on mount (not yet called); add selectors; implement persistence hook; build product/cart UI.

## 2026-12-26 — Router choice

- **Did:** Set up React Router with `BrowserRouter`, `AppLayout` with `Outlet`, routes for `/`, `/cart`, and `*` (404).
- **Options considered:** React Router vs TanStack Router vs no router (light decision; routing isn't graded in this task). Criteria: what "persists across navigation" requires, setup cost, familiarity from the Routing task, fit with the rest of the stack.
- **Decision & justification:** React Router — chosen to get extra practice with routing.
- **Concepts explained:** Client-side routing with BrowserRouter/Outlet; basename from import.meta.env.BASE_URL for deploy.
- **TODO:** no further router work planned for this task.

## 2026-12-26 — Project skeleton and store wiring

- **Did:** Built app skeleton: `Page` dispatches `fetchProducts` on mount; `TopElement` with `Logo` and `CartSummaryTheme` (CartSummary, Theme); `Catalog`, `Cart`, `Error404` placeholders; `Button` component; typed hooks in use. Build, lint, tests pass.
- **Options considered:** N/A (progress note).
- **Decision & justification:** N/A — progress note, no new decision; documents work done since initial store setup.
- **Concepts explained:** App-level data fetching via thunk in useEffect; component composition; route-based layout.
- **TODO:** add selectors; implement theme Context; wire product/cart UI; fix require-await warning in productsThunk.

## 2026-12-27 — Cart UI implementation

- **Did:** Implemented cart UI: `Cart` page lists cart items with product info, quantity, line totals, and grand total; `CartProduct` supports +/-, remove; `ProductItem` "Buy now" dispatches `addItem`; `CartSummary` in header now wired to store (was hardcoded); clear cart button.
- **Options considered:** N/A (progress note).
- **Decision & justification:** N/A — progress note, no new decision; implements previously logged cart slice shape (id + quantity) and derived totals.
- **Concepts explained:** Reading store via useAppSelector; dispatching cart actions from components; deriving cart totals from cart + products.
- **TODO:** implement cart persistence (localStorage via custom hook); add selectors; implement theme Context; add tests; fix require-await warning.

## 2026-12-27 — Cart persistence (localStorage)

- **Did:** Implemented `useCartRestore` (rehydrates cart from localStorage on mount with type validation) and `useCartPersistence` (writes cart to localStorage on change); added `updateCart` action; wired both hooks in `Page`.
- **Options considered:** N/A (progress note; approach already logged as custom hook).
- **Decision & justification:** N/A — progress note; implements previously logged custom hook persistence decision.
- **Concepts explained:** Persistence hook pattern: restore on mount, persist on change; type guard for unknown localStorage data; Redux Toolkit `updateCart` replaces state immutably.
- **TODO:** implement theme Context; add selectors; add tests; add E2E specs; fix require-await warning.

## 2026-12-28 — Theme via Context API

- **Did:** Implemented `ThemeContext` (`createContext`), `ThemeProvider` (useState + toggleTheme cycling light/red/dark, useEffect sets `data-theme` on `<html>`), `useTheme` hook, wired `ThemeProvider` in App; `Theme` component triggers toggle. No persistence (decided). Build passes.
- **Options considered:** N/A (progress note; Context vs store already logged; chose createContext+Provider over React 19 `use` for learning).
- **Decision & justification:** N/A — progress note; theme in Context per earlier decision; no persistence per student choice; createContext+Provider for learning.
- **Concepts explained:** React Context API: createContext, Provider, useContext; direct DOM access in useEffect for theme attribute; Context has no selective subscription.
- **TODO:** add CSS variables for themes; add selectors; add tests (store, components, theme context); add E2E specs; fix require-await warning.

## 2026-12-28 — Selector extraction

- **Did:** Extracted `selectTotalItems`, `selectTotalPrice`, `selectCartProducts` into `src/store/selectors.ts`; updated `Cart` and `CartSummary` to use them instead of inline computation.
- **Options considered:** N/A (progress note).
- **Decision & justification:** N/A — progress note, no new decision; implements previously logged derived-state-via-selectors approach.
- **Concepts explained:** Centralizing derived state; reusable selectors; `useAppSelector` with selector functions.
- **TODO:** add CSS variables for themes; add tests (store, components, theme context); add E2E specs; fix require-await warning.
