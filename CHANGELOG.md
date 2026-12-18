# Decision log

## 2026-12-18 — Repo setup and router choice

- **Did:** Switched to `routing` branch, created working branch `routing_Oardieldei`, ran `pnpm install`. Reviewed task-2-routing.md requirements.
- **Options considered:** React Router (course module `react/modules/router/README.md`) vs TanStack Router (tanstack.com/router/latest). Criteria: clarity for learning basics, type-safe routes, nested layout with `Outlet`, URL-synced pagination via `useSearchParams`/`useParams`.
- **Decision & justification:** Student chose React Router because it's clearer and they want to learn the fundamentals first (discussed with mentor).
- **Concepts explained:** Coaching model — agent maintains CHANGELOG.md, student drives all decisions and writes all code; agent never writes implementation code or makes task-specific picks.
- **TODO:** Study React Router basics; plan URL schema for pagination/detail/search; implement app features.

## 2026-12-18 — Data vs declarative mode

- **Did:** Recorded router data-mode decision.
- **Options considered:** Declarative (component-driven fetching with useEffect/useState) vs Data mode (loaders/actions, useLoaderData). Criteria: where loading/error handled, testability, URL as single source of truth. Reading: docs/router.md → Getting Started and data-routing links.
- **Decision & justification:** Student chose declarative mode to fetch data inside components and learn the basics first.
- **Concepts explained:** Declarative = data fetched inside component; Data mode = loader on route runs before render, component gets data via useLoaderData.
- **TODO:** Plan URL schema (list page, page param, search param, detail route) and component structure; then implement.

## 2026-12-18 — URL schema and component structure

- **Did:** Recorded URL schema and high-level component structure.
- **Options considered:** URL schema variants (path-based vs query-param pagination/search; detail nested beside list vs separate route). Criteria: shareable links, URL matches visible state, pagination synced to URL, detail route with param. Reading: docs/router.md → Basic Routing (URL values) and Hooks (useSearchParams, useParams).
- **Decision & justification:** Student chose: `/` home, `/characters` catalog, `/characters/:id` detail, `?page=2&search=...&category=...` query params, `/about`, `/404` plus `*` catch-all. Layout = BrowserRouter + Routes + header/nav/search wrapper with Outlet for content routes. Data fetched inside components (declarative). Error handling and loading states to be added.
- **Concepts explained:** Outlet renders matched child route inside parent layout; query params live in URL and drive pagination/search; catch-all route `*` handles unknown paths.
- **TODO:** Implement routing + layout shell first, then list page with data fetch, then detail, search, About, 404, unit tests, E2E tests. — Character Catalog (Task 2)

## 2026-12-18 — Routing skeleton implemented

- **Did:** Added `react-router-dom`; implemented `BrowserRouter` + `Routes` + layout with `Outlet`; routes `/`, `/characters`, `/characters/:characterId`, `/about`, `/404` (`*` catch-all); header/nav/search shell; `useSearchParams` for search state; `useParams` for character ID. Fixed unused `searchParams` variable; search input now reads from URL param; `CharacterPage` guards against `undefined` `characterId`. `pnpm lint` and `tsc --noEmit` pass clean.
- **Options considered:** Search value stored in local state only vs synced with URL search params. Criteria: URL reflects visible state, shareable links, back/forward works.
- **Decision & justification:** Student synced search input with URL via `useSearchParams`, so page resets to 1 on search and URL stays the source of truth.
- **Concepts explained:** `useParams()` returns `string | undefined`; guard needed before using ID as string. Search param must be read from URL on mount, not just written on submit.
- **TODO:** Fetch character list in `CharactersPage` (declarative), fetch detail in `CharacterPage`, loading indicator, error handling, pagination controls synced to `?page=`, About content, 404 content, unit tests, E2E tests.
