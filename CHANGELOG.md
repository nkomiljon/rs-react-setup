# Decision log — Character Catalog (Task 2)

## 2026-12-17 — Setup: working branch + router choice

- **Did:** Created working branch `routing_nkomiljon` from `routing` (in sync with `origin/routing`). No app code yet.
- **Options considered:** React Router vs TanStack Router. Criteria: type safety of params/search params, ergonomics of reading/validating `?page=`/`?search=`, where data loading lives, learning cost & ecosystem, fit with the later state/query stack. Reading: `docs/router.md` (Getting Started, URL values, `useSearchParams`), TanStack Router Overview + Search Params guide.
- **Decision & justification:** React Router — "ekotizimi katta va misollar ko'p" (large ecosystem, many examples).
- **Concepts explained:** Shared routing concepts (`Outlet`, `Link`, programmatic navigation); React Router modes (declarative / data / framework); search params as strings (`URLSearchParams`) vs schema-validated typed search (`validateSearch`).
- **TODO:** Decide React Router data vs declarative mode; URL schema; E2E scope. Student still to explain "why `page` lives in the URL, not `useState`".

## 2026-12-18 — API layer: request function structure

- **Did:** Reviewed the student's first draft of `src/api/rickAndMortyApi.ts` (no code written by AI). Review points raised: untyped `response.json()` result (implicit `any`), missing `response.ok` check (API returns 404 for an empty search), `catch` swallowing errors and logging `AbortError`, list-only fetch with no page/search/by-id support, typo, Oxfmt issues (quotes) in 5 files. Also flagged that `main.tsx` (`BrowserRouter`, declarative) and `src/router/route.ts` (`createBrowserRouter`, data) mix two router modes — pending the mode decision.
- **Options considered:** (A) one universal request function, (B) a separate function per request, (C) a shared internal helper + thin per-endpoint functions. Criteria: precise return types without `any`, duplication of ok/error/abort handling, call-site readability, ease of mocking in unit tests, extensibility. Reading: TS Handbook — Generics; MDN — Using Fetch (checking response status); MDN — URLSearchParams.
- **Decision & justification:** Declined by student — chose option B (separate function per request) but gave no reason yet. Justification still owed.
- **Concepts explained:** `fetch` rejects only on network failure, not on HTTP error status; error propagation (throw vs result object).
- **TODO:** Justification for option B; response types in `src/types/`; router mode (data vs declarative); URL schema; E2E scope. Student still to explain "why `page` lives in the URL, not `useState`".

## 2026-12-18 — API error handling & router mode

- **Did:** Student added `response.ok` checks to both API functions (`throw` on non-OK status). Reviewed: the `throw` is caught by the function's own `catch` and turned into `null`, so callers still can't tell HTTP errors, network errors and aborts apart. Format/lint/typecheck clean.
- **Options considered:** Router mode — data (`createBrowserRouter` + `loader`/`errorElement`/`useNavigation`) vs declarative (`BrowserRouter` + component `useEffect` with loading/error state). Error delivery — (A) API throws, caller catches (component `.catch` or route `errorElement`) vs (B) API returns a result object (`{ ok: true, data } | { ok: false, error }`). Criteria: who owns loading/error state, whether TypeScript forces the caller to handle errors, test ergonomics, fit with the router mode (`errorElement` reacts only to throws). Reading: `docs/router.md` (Installation Declarative Mode, Router Provider), MDN — Using Fetch (checking response status), MDN — AbortController.
- **Decision & justification:** Deferred by student — both router mode and error-delivery approach (A/B). Revisit before wiring the list page to the API.
- **Concepts explained:** `fetch` rejects only when no response is received (network failure, abort), not on 4xx/5xx; the three UI states (loading/error/data); abort via `AbortController` + effect cleanup; data-mode `loader` + `errorElement` + `useRouteError`; why catch-all `console.error` + `return null` loses error information and hides aborts.
- **TODO:** Router mode + A/B (deferred); `created` type (`Date` vs string); `page`/`search` params and plural name for the list function; justification for option B (separate functions) still owed; URL schema; E2E scope. `main.tsx` (declarative) and `src/router/route.ts` (data) still conflict until mode is chosen.

## 2026-12-18 — API layer: `getCharacters(page, search, signal)`

- **Did:** Student fixed `created` to `string` (JSON has no `Date`), renamed the list function to `getCharacters`, added `page`/`search` parameters, and built the query with `URLSearchParams` (`page` always set, `name` only when search is non-empty). Verified against the live API: `?name=rick&page=2` → 107 results / 6 pages; `?page=3` → page 3 of 42. Format/lint/typecheck clean. No code written by AI.
- **Options considered:** n/a — implementation step under the earlier "separate function per request" choice; no new design decision.
- **Decision & justification:** Student chose to omit `name` when search is empty and to keep `page` independent of search.
- **Concepts explained:** `URLSearchParams` (string-only values, auto-encoding, `=`/`?` handling — a `=` inside the key becomes `%3D`); servers silently ignore unknown query params, so a "working" request can still be wrong; checking built URLs by logging them and opening them in the browser.
- **TODO:** Error handling A/B + router mode (deferred); invalid `page` values (`NaN`, `0`) — tie to URL schema decision; optional cleanup of unused `params = {}`; justification for option B still owed; URL schema; E2E scope.

## 2026-12-18 — API error delivery: result object

- **Did:** Student rewrote `getCharacters` to return a result union `{ data: T } | { aborted: boolean; message: string }` instead of `null`; abort is detected via `DOMException` + `AbortError`. Reviewed: first draft had `data: []` in the error branch (error looked like empty data) — student removed it. Still open: non-OK status is thrown into the function's own `catch`, so the status code (e.g. 404 for an empty search) survives only as text; `getCharacterById` still uses `console.error` + `return null`.
- **Options considered:** (A) throw + caller catches vs (B) result object — previously deferred; generic examples of both shown (custom `HttpError` with `status`; `ApiResult<T>` with an `ok` discriminant). Reading: TS Handbook — Narrowing / Discriminated unions.
- **Decision & justification:** Declined by student — chose option B (result object) by implementing it, but gave no reason yet. Justification still owed. (Replaces the earlier "Deferred" for the error-delivery decision; router mode remains deferred.)
- **Concepts explained:** discriminated unions and narrowing (`ok` literal field vs `'data' in result`); why an error must not look like data; catch only where the error can be meaningfully handled.
- **TODO:** Keep HTTP status in the error result; convert `getCharacterById` to the same style; justification for B (and for "separate functions"); router mode (deferred); URL schema; E2E scope.

**2026-12-18 — Note:** student asked for the whole app structure to be laid out "without asking questions" — declined handing over component decomposition / URL schema; explained the structure the task itself fixes (layout + `Outlet`, list with nested detail route, About, 404, api/types layers) and returned the open decisions (component split, URL schema, router mode) as options + criteria.

## 2026-12-18 — Router mode: data mode

- **Did:** Decision only; no router code written by AI. Generic (blog) examples of the same nested tree in declarative (`BrowserRouter` + `<Routes>`) and data (`createBrowserRouter` + `children`/`loader`/`errorElement` + `RouterProvider`) modes shown. Wireframes of all screens (list, detail loading/loaded, search results/empty, error, About, 404) provided as requirement visualisation.
- **Options considered:** Data mode vs declarative mode. Criteria: who owns loading/error state (router vs component), how errors reach the UI (`errorElement` reacts only to throws), testing setup (`createMemoryRouter` vs `MemoryRouter`). Reading: `docs/router.md` → Installation Declarative Mode, Router Provider, Browser Router.
- **Decision & justification:** Data mode — "loading va xatoni router boshqaradi" (the router manages loading and errors).
- **Concepts explained:** nested routes via `children` + `<Outlet />`; catch-all `path: '*'`; `loader` / `useLoaderData` / `useNavigation` / `errorElement`; noted the tension between "router handles errors" and the API's result-object style (`errorElement` only catches thrown errors).
- **TODO:** Remove `BrowserRouter` from `main.tsx` in favour of `RouterProvider`; rename `src/router/route.ts` → `.tsx`; decide how a non-OK API result reaches `errorElement` (or not); Layout/About/404 routes; finish `getCharacters` (`ok: true/false`, `status?`) and convert `getCharacterById`; URL schema; component split; E2E scope.

## 2026-12-18 — Router skeleton + first `charactersLoader` draft

- **Did:** Student replaced `BrowserRouter` with `RouterProvider` in `main.tsx`, renamed the router file to `src/router/route.tsx`, added a `Layout` (`src/components/Layout.tsx`) as the root route element with a `Characters` page child, and drafted `src/utils/charactersLoader.ts` reading `page`/`name` from the query string. Open issues: `charactersLoader` not imported in `route.tsx`; unused `params`; `page`/`name` are `string | null` but `getCharacters` expects `number`/`string`; About and `'*'` routes not yet in the tree. No code written by AI.
- **Options considered:** URL schema — query params (`?page=2&name=rick`) vs path segments (`/page/2`) vs mixed; reading: `docs/router.md` → URL values, `useSearchParams`, `useParams`. Loader error bridge — throw to `errorElement` vs return the result for the component vs mixed (404 handled in UI, others thrown).
- **Decision & justification:** URL schema — Declined by student: chose query params for page and search (`page`, `name`) by implementing them, but gave no reason yet. Justification still owed. Error bridge — Unresolved (not student's call yet): loader currently returns the API result as-is; to be decided when the list page consumes it.
- **Concepts explained:** what a loader is (`request.url` → `URL.searchParams`, `params` for `:segments`, `request.signal` for abort); return → `useLoaderData`, throw → `errorElement`; loaders re-run when the URL changes; `index: true` routes; `react-router-dom` is merged into `react-router` since v7.
- **TODO:** Fix loader types (null / non-numeric `page`, default `page=1` must appear in the URL per FAQ); import loader in router; add About + 404 routes; justification for URL schema; error bridge; finish API (`ok: true/false`, `status?`, `getCharacterById`).

## 2026-12-19 — Routes, master-detail skeleton, first component split

- **Did:** Student fixed About to a static `about` path (was `:id`, which swallowed unknown single-segment URLs instead of 404), nested a `:id` → `Details` placeholder route under the list route, added `<Outlet />` in `Characters`, laid list + detail side by side with flex (`.content`), extracted `CharacterCard` (`src/components/character-card/`) and started an empty `Pagination` component. No code written by AI.
- **Options considered:** Where `<Outlet />` goes (parent route component, beside the list — not inside `map`); `:id` as child of the list route vs sibling of `about` (master-detail requires child). Component decomposition criteria: single responsibility, reuse, where state lives, testability. CSS: flex vs grid for side-by-side layout (MDN Flexbox / Grid).
- **Decision & justification:** Component split (separate `CharacterCard`, `Pagination`) — Declined by student: chosen by implementing, no reason given yet. Justification still owed.
- **Concepts explained:** master-detail pattern; route `children` + `<Outlet />` must both exist; static vs dynamic segment ranking; relative vs absolute child paths; internal `<Link>`/`NavLink` vs external `<a>` (+ `rel="noopener noreferrer"` with `target="_blank"`); hand-written `useLoaderData<…>` generics are unchecked assertions — `useLoaderData<typeof loader>` infers the real type.
- **TODO:** Search form was removed from `Characters` (Feature 5); card links drop `page`/`name` query; About content + Layout nav links; `ok: true/false` literals; error bridge (empty search currently crashes the page); `page` validation + redirect/default decision; Pagination implementation; justifications owed (URL schema, component split, option B).

## 2026-12-19 — Pagination component (first draft)

- **Did:** Student wrote `src/components/pagination/Pagination.tsx` (+ CSS) with props `currentPage`/`totalPages` and Prev/Next `<button>`s, rendered under the list with hard-coded values (`1`, `20`). Buttons have no handlers or disabled states yet. No code written by AI.
- **Options considered:** current page via props vs read from the URL inside Pagination (criterion: unit-testability); navigation via (A) `<Link to={{ search }}>` vs (B) `<button>` + `setSearchParams` (criteria: link vs action semantics, open-in-new-tab, accessibility role, test locators, disabled state); preserving `name` by copying `URLSearchParams`. Reading: `docs/router.md` → Link, `useSearchParams`.
- **Decision & justification:** Props for current/total pages and `<button>`s (option B) — Declined by student: chosen by implementing, no reason given yet. Justification still owed.
- **Concepts explained:** building the next URL from a copy of the current search params; first/last page edge cases; whether pagination keeps an open detail (`to={{ search }}` keeps the pathname).
- **TODO:** wire real `currentPage` (from URL) and `totalPages` (`data.info.pages`); click handling (callback prop vs hook inside); disabled Prev/Next at bounds; `type="button"`; `<nav>` landmark; Oxfmt issues in 6 files.

## 2026-12-19 — Pagination: callback prop + real total

- **Did:** Student added `onPageChange: (page: number) => void` to `Pagination`, passed `totalPages={info.pages}` from loader data, and a `handlePageChange` stub (console.log) in `Characters`. Still open: local `useState` copy of `currentPage` inside `Pagination` (URL never changes, so list and "Page N" diverge); `currentPage` hard-coded to `1`. No code written by AI.
- **Options considered:** URL update via callback prop (parent calls `setSearchParams`) vs `useSearchParams` inside `Pagination` — criteria: unit-test setup (router needed or not), reuse, prop count. Source of `currentPage`: parse URL in the component (`useSearchParams`) vs loader returns the page it validated (single source of validation). Generic `setSearchParams` + `new URLSearchParams(searchParams)` example shown.
- **Decision & justification:** Callback prop — Declined by student: chosen by implementing, no reason given yet. Justification still owed. Source of `currentPage` — open.
- **Concepts explained:** URL as state (`setSearchParams` → loader re-runs → re-render); copying props into `useState` only captures the first render.
- **TODO:** remove `useState` from `Pagination`; implement `handlePageChange` with `setSearchParams` preserving `name`; choose `currentPage` source; `>=` for Next bound; student still to explain "why `page` lives in the URL, not `useState`".

## 2026-12-19 — Pagination wired to the URL

- **Did:** Student removed the custom `src/hooks/useSearchParams.ts` (React Router's hook is used instead), called `useSearchParams()` in `Characters`, implemented `handlePageChange` (copy params → `set('page', String)` → `setSearchParams`, preserving `name`), removed `useState` from `Pagination`, and passed `currentPage` read from the URL (`searchParams.get('page')!` → `Number`). Prev/Next now change the URL and the loader re-runs. No code written by AI.
- **Options considered:** `currentPage` source — (A) parse URL in the component vs (B) loader returns the validated page; criterion: displayed page must always match the loaded list (Feature 3), single place for validation.
- **Decision & justification:** Option A (read from URL in the component) — Declined by student: chosen by implementing, no reason given yet. Justification still owed.
- **Concepts explained:** `useSearchParams` is a library hook (call it, don't re-implement it — a hand-made version via `window.history` bypasses the router so loaders don't re-run); hooks only at the top level of a component; the non-null assertion `!` is an unchecked "trust me", like a hand-written generic.
- **TODO:** `!` hides `null`/`NaN` (`/` shows "Page 0", `?page=abc` shows "Page NaN"); `page` validation in loader + redirect/default decision; Next bound `===` vs `>=`.

## 2026-12-19 — Page validation + redirect to a canonical `?page=`

- **Did:** Student wrote `src/utils/parsePage.ts` (positive integer or `1`), used it in both `charactersLoader` and `Characters` (removed the `!` assertion), and added a loader `throw redirect(...)` when the raw `page` differs from the parsed one — `/` → `/?page=1`, `?page=abc&name=rick` → `?page=1&name=rick`, valid pages pass through. Redirect terminates (after redirect raw === parsed). No code written by AI.
- **Options considered:** silent default vs `redirect` (FAQ: `page` must always be in the URL); shared `parsePage` helper vs duplicated parsing in loader and component; `throw` vs `return redirect`. Reading: React Router `redirect` docs.
- **Decision & justification:** Shared `parsePage` + loader redirect — Declined by student: chosen by implementing, no reason given yet. Justification still owed.
- **Concepts explained:** `|| 1` only catches falsy values (not `-3`/`2.5`); comparing raw vs `String(parsed)` to decide a redirect; infinite redirect loops and how to rule them out; `url.searchParams.set` keeps other params.
- **TODO:** `?page=999` → API 404 → page still crashes (error bridge undecided); `ok: true/false` literals; unit tests for `parsePage` (contract table).

**2026-12-19 — Note:** error-bridge decision (what happens when an API result is `ok: false`: loader throws to `errorElement` / component checks / mixed) has been raised repeatedly since router-mode selection and postponed each time; on the detail-loader id validation (reuse `parsePage` vs separate `number | null` parser vs let the API 404) the student asked for a recommendation instead of choosing. Both recorded as **Declined by student** for now — options + criteria given, justification owed; to be updated as soon as the student picks.

**2026-12-19 — Note:** student asked to be shown the `detailsLoader` fix "without asking questions" — declined writing it for them; explained the infinite-redirect bug (condition always true + unchanged target URL), took the student's own redirect attempt as their chosen direction (invalid id → back to the list, option D; justification owed) and gave a generic example + checklist.

## 2026-12-19 — `detailsLoader`: invalid id → back to the list

- **Did:** Student wrote `src/utils/detailsLoader.ts`: reads `params.id`, converts with `Number`, and on a non-positive-integer id throws `redirect('/' + url.search)` (keeps `page`/`name`). Two infinite-redirect drafts were found and fixed along the way (condition always true + unchanged URL; then target `/page`, which itself matched `:id`). Loader not yet attached to the `:id` route; `getCharacterById` still returns `Character | null`. No code written by AI.
- **Options considered:** invalid id handling — (A) reuse `parsePage` (falls back to character 1), (B) `parseId` → `null` → "not found", (C) let the API 404, (D) redirect to the list keeping the query. Criteria: what a user with a broken link sees, function naming clarity, avoidable API requests, testability.
- **Decision & justification:** Option D (redirect to the list) — Declined by student: chosen by implementing, no reason given yet. Justification still owed. Valid-format-but-missing ids (`/99999`) still return `ok: false` → error bridge still undecided.
- **Concepts explained:** `params` (path) vs `searchParams` (query); parent and child loaders run in parallel, each reads only what it needs; `params.id` is `string | undefined` vs `get()` → `string | null`; a redirect target must not match the same loader again.
- **TODO:** remove `console.log(params)`; attach `loader: detailsLoader`; convert `getCharacterById` to `APIResult<Character>`; `ok: true/false` literals; error bridge; `Details` UI (data, loading indicator, close link).

## 2026-12-20 — Detail panel behaviour on page change

- **Did:** Decision only; no code change needed — `setSearchParams` keeps the pathname, so `/5?page=1` → `/5?page=2` leaves the detail open (current behaviour). Student researched a real app: enabled Gmail's reading pane (split view) and observed that an open email stays open while paging the list.
- **Options considered:** (A) detail stays open when the page changes vs (B) detail closes (`navigate({ pathname: '/', search })`). Criteria: is the detail a continuation of the list selection or an independent context; selected card not visible on the new page; consistency with search/filters; what the E2E test asserts. Real-app observation exercise (Gmail reading pane, Jira, Notion peek, GitHub file tree). Also contrasted Gmail's default full-page mode (detail as a sibling route replacing the list) with split mode (detail as a child route via the list's `<Outlet />`), which Feature 4 requires.
- **Decision & justification:** A (stays open) — "Gmailda xat ochiq qoldi" (in Gmail's reading pane the open email stays open when paging).
- **Concepts explained:** in real teams this UX choice comes from design/product; the invariant is that the URL always reflects what is on screen; consistency across pagination/search; lock the behaviour in an E2E assertion.
- **TODO:** decide whether search behaves the same way (keep detail open on a new query); E2E spec should assert the detail stays open after paging.

## 2026-12-20 — Search: placement and URL update

- **Did:** Decision only (implementation next).
- **Options considered:** Placement — (A) on the list page (`Characters`, above the list, as in the wireframe) vs (B) in the `Header` (visible on About/404 too; submit would also need to navigate to the list). URL update — `<Form method="get">` vs `onSubmit` + `setSearchParams` vs `useNavigate`. Timing — on submit vs on every keystroke (request count, history entries). Criteria also: does the search box survive an error state (ties to the error bridge), consistency with "detail stays open" (A), Feature 3 page reset to 1.
- **Decision & justification:** List page + `setSearchParams` on submit — Declined by student: choices made, no reason given yet. Justification still owed.
- **Concepts explained:** `<Form method="get">` rebuilds the query from form fields and navigates to its `action` route; `setSearchParams` keeps the pathname (so an open detail stays, matching decision A).
- **TODO:** implement search (initial value from URL, reset `page` to 1, remove `name` when empty); separate `SearchForm` component or inline; justification.

## 2026-12-20 — Search input stays in sync with the URL

- **Did:** Search implemented: `SearchForm` (`name="q"`, trims input, `onSearch` callback); `Characters.handleSearchChange` sets or deletes `name`, resets `page` to 1, calls `setSearchParams`. Initial value passed from the URL through a prop into `defaultValue`. Student tested search "rick", then "morty", then browser Back: URL and list went back to Rick, but the input still showed "morty". Next step: switch to a controlled input.
- **Options considered:** (1) controlled input (`value` + `onChange`, state synced when the URL value changes); (2) remount via `key` tied to the current query (uncontrolled, fresh `defaultValue`); (3) accept the mismatch. Criteria: single vs duplicated source of truth, amount of sync code, what happens to in-progress typing when the URL changes, ease of testing "Back restores the input". Reading: React docs "Resetting state with a key", "Controlled vs uncontrolled components"; `docs/router.md` → Hooks.
- **Decision & justification:** Controlled input — "value URL'dan olinishi kerak" (the input's value must come from the URL).
- **Concepts explained:** `defaultValue` is read only on mount; a component on the same route is re-rendered, not remounted, on navigation, so new props don't reset uncontrolled inputs; `key` changes force a remount.
- **TODO:** implement the controlled input with URL sync; remove `method="get"`; BEM class names; justification for search placement still owed.

## 2026-12-20 — Search input sync mechanism

- **Did:** Student's first attempt used `useEffect(() => setValue(initialValue), [initialValue])`, which failed `pnpm lint` (`react(set-state-in-effect)`). Other issues found: `initialValue` not passed from `Characters` (TS2741), input had `value` without `onChange` (read-only), `handleSubmit` still read `FormData`. Implementation of the chosen option next.
- **Options considered:** (2) adjust state during render: keep the previous prop in state and compare, inside `SearchForm`; (key) remount `SearchForm` via a `key` tied to the current query, set in `Characters`. (`useEffect` ruled out by the linter; disabling the rule rejected.) Criteria: other state lost on remount, whether the sync logic is visible inside `SearchForm.tsx`, amount of code, readability for a reviewer. Reading: React docs "You Might Not Need an Effect" → "Adjusting some state when a prop changes"; "Resetting state with a key". Both shown on a non-task example (note title editor). Student answered the criteria questions: nothing is lost on remount (no); seeing the sync inside `SearchForm.tsx` is not important (no).
- **Decision & justification:** Option 2 (sync inside `SearchForm`): Declined by student. Student asked for "the correct solution" several times, then chose by restating the option ("Sinxronlashni SearchFormda qilaman") without a reason. Justification still owed, and the choice does not match their own criteria answers.
- **Concepts explained:** `useState(initial)` reads its argument only on the first render, like `defaultValue`; controlled (`value` + `onChange`, React owns the text) vs uncontrolled (`defaultValue`, the browser owns it); effects are for syncing with external systems; a render-time `setState` needs a guard condition or it loops; a `key` change remounts a component.
- **TODO:** implement option 2; pass `initialValue` from the URL; add `onChange`; drop `FormData`/`name="q"` if unused; remove `method="get"`; `pnpm format:fix`; Back/Forward test.

## 2026-12-20 — Search input sync implemented

- **Did:** `SearchForm` is now a controlled input: `value` state plus `onChange`; previous `initialValue` kept in state and compared during render (guarded `if` updates both states); `handleSubmit` reads state instead of `FormData`. `Characters` passes `searchParams.get('name') ?? ''`. Student tested rick → morty → Back → Forward and a direct `?name=` URL: the input matches the URL. tsc, lint, format and unit tests pass.
- **Options considered:** see the previous entry (implementation of option 2).
- **Decision & justification:** Implementation of the logged option 2. Justification for choosing it over `key` still owed.
- **Concepts explained:** a controlled input without `onChange` is read-only (React resets it to `value` on every render); `useState()` with no argument is typed as `undefined`; `??` applies only to `null`/`undefined`.
- **TODO:** remove the redundant `?? ''`, `name="q"` and `method="get"` (still in the file at review time); BEM class names.

## 2026-12-21 — Full review: error boundary, detail, header, cards

- **Did:** Student added `errorElement` to the list and detail routes (component renders an empty `<div>`), attached `detailsLoader`, converted `getCharacterById` to `APIResult`, removed the `console.log`, fixed Next to `>=`, added an `EmptyDetails` index route, and restyled the app (new card/header/hero markup, root `style.css`). The full codebase was reviewed: tsc, lint, format and tests pass. Open issues: the loaders return `ok: false` instead of throwing, so `errorElement` only catches the resulting render crash (`undefined.results`); `useLoaderData` generics are unchecked; `ok: boolean` is not a literal; hardcoded `aria-current` on cards and the header link; hardcoded "Human"/`dot--alive` in the detail/card; About, 404 link, loading indicator and close control still missing.
- **Options considered:** Error bridge: (A) loader throws, handled by `errorElement` + `useRouteError`; (B) loader returns `APIResult`, the component checks `ok`; (C) mixed (expected cases in the component, unexpected failures thrown). Criteria: what stays on screen (search box) during an error, expected vs unexpected failures, typing (`unknown` from `useRouteError` vs a union), consistency between the list and detail loaders, testability. Reading: React Router "Error Boundaries" and "Data Loading"; `docs/router.md` → API Reference. Student asked to fill in a behaviour table for 4 scenarios.
- **Decision & justification:** Declined by student: asked twice to pick A/B/C and fill in the behaviour table; instead started wiring `errorElement` without stating an option or a reason. Justification still owed.
- **Concepts explained:** `errorElement` catches only thrown errors (loader throw or render crash), not returned values; returned `ok: false` reaches the component as normal data; `useRouteError()` returns `unknown`.
- **TODO:** error-bridge choice + justification; About content; 404 link back; detail loading indicator + close control; remove hardcoded `aria-current`; App.tsx/App.test.tsx cleanup; unit tests; E2E; deploy.
