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
