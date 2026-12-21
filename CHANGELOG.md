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

## 2026-12-18 — API choice

- **Did:** Student selected https://digi-api.com/api/v1/ as the data source instead of Rick & Morty API due to rate-limit concerns.
- **Options considered:** Rick & Morty API (suggested in task) vs digi-api.com. Criteria: key-free, paginated, has detail endpoints, no aggressive rate limits.
- **Decision & justification:** Student chose digi-api.com after mentor recommendation about rate limits.
- **Concepts explained:** Before coding, student must explore API: list endpoint with pagination format, detail endpoint by ID, search/filter support, response shape for TypeScript types (no `any`).
- **TODO:** Report API findings (list URL + page param, detail URL, search support, response fields), then implement fetching with useEffect/useState inside components.

## 2026-12-18 — API structure explored

- **Did:** Reviewed live digi-api.com responses for list and detail endpoints.
- **Options considered:** None — information gathering step.
- **Decision & justification:** API confirmed suitable: list returns `{ content: [{id, name, href, image}], pageable: {currentPage, elementsOnPage, totalElements, totalPages, previousPage, nextPage} }`, detail returns full object with nested arrays (images, levels, types, attributes, fields, descriptions, skills, priorEvolutions, nextEvolutions). Search supported via `?name=`. Pagination nuance: `page=0` appears in `previousPage` on page 1, so URL page param may be 0-indexed while `currentPage` is 1 — must guard against negative page when building pagination controls.
- **Concepts explained:** TypeScript types needed for list item, detail object, and pageable meta (no `any`). `useEffect` + `useState` for declarative fetching; `useSearchParams` to read `page` and `search` from URL.
- **TODO:** Define TS types in a shared file; implement `CharactersPage` fetching with loading/error states; pagination controls sync with `?page=`; implement `CharacterPage` detail fetch; then About, 404, unit tests, E2E tests.

## 2026-12-18 — TypeScript interfaces for digi-api

- **Did:** Created interfaces in `src/interfaces/`: `ContentItem` (list item: id, name, href, image), `CharactersList` (content + pageable with currentPage, elementsOnPage, totalElements, totalPages, previousPage, nextPage), `Character` (full detail with nested arrays for images, levels, types, attributes, fields, descriptions, skills, priorEvolutions, nextEvolutions), plus `DigimonField`, `DigimonDescription`, `DigimonSkill`, `DigimonEvolutions`. All arrays typed as `[]` (not tuples). `pnpm tsc --noEmit` and `pnpm lint` pass clean.
- **Options considered:** None — information gathering / type definition step based on live API responses.
- **Decision & justification:** Student defined TS types matching actual digi-api.com response shape; no `any` used. Page param nuance noted: `previousPage` uses `page=0` on page 1, `currentPage` is 1 — guard against negative page in pagination controls.
- **Concepts explained:** `[Type]` is a tuple (exactly one element); `Type[]` is an array. API responses must be matched exactly to avoid type errors under `strict: true`.
- **TODO:** Implement `CharactersPage` fetching with loading/error states; pagination controls sync with `?page=`; implement `CharacterPage` detail fetch; then About, 404, unit tests, E2E tests.

## 2026-12-20 — API layer, catalog hook, filters and search synced to URL

- **Did:** Added `src/api/catalogApi.ts` (`getCatalogData` with `fetch` to digi-api.com, error handling via `response.ok`), `src/api/filtersApi.ts` (`getFilterValueList` paginated fetch for attribute/level/xAntibody options), `src/hooks/useCatalog.ts` (declarative fetch with `useEffect`/`useState`, states `info`/`isLoading`/`error`, `ignore` cleanup, re-fetch on `page`/`pageSize`/filters/`name`/`exact` change), `src/hooks/useFilterOptions.ts` (loads attribute/level/xAntibody options). Synced search (`?name=`) and filters (`?attribute=`, `?level=`, `?xAntibody=`) with URL via `useSearchParams`/`setSearchParams` in `SearchElem`, `FiltersElem`, and `Full.tsx` (uses `navigate` to `/characters` on search, resets page to 0). Fixed `catalogApi.ts` URL to include `/api/v1/digimon` path. `pnpm tsc --noEmit` and `pnpm lint` pass clean.
- **Options considered:** Search stored in local state only vs synced with URL; filters as separate state vs URL params. Criteria: URL reflects visible state, shareable links, back/forward works, page resets on search.
- **Decision & justification:** Student synced search and filters with URL query params, page resets to 0 on search/filter change.
- **Concepts explained:** `useEffect` dependency array controls re-fetch; `setIsLoading` in `useState` triggers re-render without re-running effect (not in deps). `URLSearchParams` for building query strings.
- **TODO:** Connect `useCatalog` to `CharactersPage` (render list, loading, error, pagination controls); implement `CharacterPage` detail fetch; About content; 404 content; unit tests; E2E tests.

## 2026-12-20 — Detail link preserves list context via useLocation

- **Did:** In `CharactersPage`, read the current location with `useLocation()` and append `search` to the card detail URL (`/characters/${id}${search}`), so page/filters/search stay in the URL when opening a detail.
- **Options considered:** Build the detail path with the current query string (from `searchParams`/`useLocation`); pass a `Link` route object with `pathname` + `search`; use a URL-building helper; keep the list context outside the URL in router/local state. Criteria: shareable/bookmarkable detail URLs, back/forward, URL as source of truth, page + selected item in the URL, one place to build the URL, testability. Reading: `docs/router.md` → Link, useSearchParams, URL values, useLocation.
- **Decision & justification:** Student chose `useLocation`: gets the current location immediately and substitutes it into the address; convenient and more readable than a new function.
- **Concepts explained:** `location.search` includes the leading `?`; keeping the list query in the detail URL keeps the list context when the nested detail route renders; the list still reads `page`/filters from the URL.
- **TODO:** Implement detail fetch/loading/close; reconcile page numbering with TASK.md (`?page=1` vs 0-based API); add unit/E2E tests; fix lint/format warnings.
- **Skills used:** /options, /log-decision

## 2026-12-20 — Intermediate fixes and detail page

- **Did:** Fixed `useCatalog` to clear `error` at the start of each fetch so stale errors don't show while reloading; fixed typo in `useCharacter` error message (`Wrong character`); guarded `info.images[0].href` with optional chaining in `CharacterPage`; moved `useCharacter` call unconditionally before the guard so it satisfies Rules of Hooks. Detail page now renders image/name/release date, description, levels/attributes/skills/fields and prior/next evolutions; Close navigates back to `/characters${search}` preserving list context.
- **Options considered:** Keep 0-based page numbering as previously decided vs switch to `?page=1` per TASK.md FAQ. Criteria: consistency with digi-api (0-based), user perception, URL spec. Student decided to keep 0-based to avoid confusion.
- **Decision & justification:** Student kept page numbering 0-based because switching to 1 would add more confusion than clarity.
- **Concepts explained:** Rules of Hooks — hooks must run unconditionally at the top level of the component, not inside conditions; optional chaining guards empty arrays; error state resets before each fetch to avoid stale messages.
- **TODO:** Fix lint errors (rules-of-hooks in `CharacterPage`, max-lines warnings), run `pnpm format:fix`, add unit/E2E tests, About/404 content, deployment.
- **Skills used:** /hooks-review

## 2026-12-20 — Pages content, styles, and 404 navigation fix

- **Did:** Filled `HomePage` (welcome text), `AboutPage` (author info + link to RS School React course), `Error404Page` (404 message + Go Back via `navigate(-1)` instead of `window.history.back()`). Added current page display (`page + 1`) in pagination. Added per-component/page CSS files (`Full.css`, `FiltersElem.css`, `HeaderElem.css`, `Navigation.css`, `SearchElem.css`, `AppLayout.css`, `AboutPage.css`, `CharactersPage.css`, `CharacterPage.css`, `Error404Page.css`, `HomePage.css`), removed `style.css`, changed `index.html` stylesheet link to favicon link.
- **Options considered:** 404 back navigation via `window.history.back()` vs React Router `navigate(-1)`. Criteria: navigation must not bypass the router (TASK.md penalty -50 for direct DOM/window navigation). Student chose `navigate(-1)`.
- **Decision & justification:** Student chose `navigate(-1)` to stay within React Router and avoid the penalty for bypassing the router.
- **Concepts explained:** `window.location`/`window.history` calls bypass React Router and break client-side navigation; `useNavigate` keeps navigation inside the router and preserves the SPA behavior.
- **TODO:** Unit tests (Vitest/RTL) for routing/pagination/detail with mocked network; E2E tests (Playwright) for paginate/open-close detail/search/404; fix max-lines-per-function lint warnings; deploy app and add live link to PR.
- **Skills used:** none

## 2026-12-21 — Unit tests (Vitest/RTL) for routing, pagination, and detail view

- **Did:** Added 15 test files (55 tests) covering `CharactersPage` (loading, error, card list, current page number, Prev/Next URL sync, detail link preserves search params), `CharacterPage` (loading, error, character data, Close navigates back with search), API modules (`catalogApi`, `characterApi`, `filtersApi`), hooks (`useCatalog`, `useCharacter`, `useFilterOptions`), and presentational components (`SearchElem`, `FiltersElem`, `Navigation`, `HeaderElem`, `DigimonDescriptionElem`, `CharacterSubInfo`). Network mocked via `vi.mock` of API modules; routing via `MemoryRouter`; assertions on user-visible behavior (text, href, location). `pnpm test` — 15 files / 55 tests passed; `pnpm coverage` — statements 90.33%, branches 79.48%, functions 90.74%, lines 92.89%, all above thresholds (80/50/50/80).
- **Options considered:** Unit tests (Vitest + RTL, mocked network) vs E2E only; `BrowserRouter` vs `MemoryRouter` in unit tests; mocking API modules vs stubbing global `fetch`. Criteria: isolation of components/hooks, fast execution, coverage of routing/pagination/detail per Feature 8, no network dependency in CI.
- **Decision & justification:** Student chose Vitest + RTL with mocked API modules and `MemoryRouter` for unit tests, reserving Playwright E2E for real user journeys against the built app.
- **Concepts explained:** Coverage thresholds from `vite.config.ts` are enforced by `vitest run --coverage`; unit tests verify behavior via RTL queries by role/text, not implementation classes; `MemoryRouter` provides router context without browser history.
- **TODO:** E2E tests (Playwright) for paginate/open-close detail/search/404; fix max-lines-per-function lint warnings; deploy app and add live link to PR.
- **Skills used:** /test-ideas
