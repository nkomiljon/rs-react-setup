# Decision log — Weather Dashboard (Task 1)

## 2026-12-13 — Setup: working branch & folder structure

- **Did:** Created working branch `functional-components_nkomiljon` from `functional-components`; student ran `pnpm install` and read `docs/TASK.md`. Created top-level `src/features/` and `src/shared/` folders (sub-folders pending the component decomposition).
- **Options considered:** A) by type (`components/`, `hooks/`, `api/`, `types/`); B) by feature (`features/<name>/` + `shared/`); C) folder per component (combinable with A or B). Criteria: project size, which files change together, where tests live, how it scales into later modules. Reading: React FAQ — File Structure.
- **Decision & justification:** B (by feature) — "Feature fayllari bir joyda turadi" (a feature's files stay in one place).
- **Concepts explained:** Folder structure as a design decision that follows the component decomposition.
- **TODO:** Decide which folders go under `features/`, and whether ErrorBoundary, `useLocalStorage`, the weather API and the types belong to a feature or to `shared/`. Component decomposition (what each component shows, its props, its state) still to be sketched.

## 2026-12-13 — Folder structure revised: by feature → by type

- **Did:** Replaced the empty `src/features/` and `src/shared/` folders with `src/components/`, `src/hooks/`, `src/api/`, `src/types/` (each holding a `.gitkeep` until real files land).
- **Options considered:** Same as the previous entry: A) by type, B) by feature, C) folder per component. Criteria: project size, which files change together, where tests live, how it scales into later modules.
- **Decision & justification:** Switched from B to A (by type) — "loyiha hajmi katta bo'ladi kelajakda" (the project will grow large in later modules).
- **Concepts explained:** Why Git needs `.gitkeep` to track empty folders; the log is append-only, so a changed decision becomes a new entry.
- **TODO:** Decide where the reducer lives if `useReducer` is chosen, and whether tests sit next to the code or in a separate folder. Component decomposition still to be sketched.

## 2026-12-13 — SearchBar: where the input & units state lives

- **Did:** Decision only; no code yet. Student will write `src/components/SearchBar.tsx`.
- **Options considered:** A) state inside `SearchBar` (own `useState`, reports to the parent via a callback on submit); B) state lifted to `App` (`SearchBar` gets values + change handlers as props, holds no state). Criteria: who besides `SearchBar` needs the text while typing; whether units are needed only at submit time or kept in `App`; which variant is easier to test in isolation. Reading: react.dev — Sharing State Between Components, Reacting to Input with State; `docs/hooks.md` → `useState`.
- **Decision & justification:** Declined by student — chose B (state lifted to `App`) but gave no reason. Justification still owed.
- **Concepts explained:** Controlled input: React state, not the DOM, owns the input's value (shown with a non-task example).
- **TODO:** Student to add a one-line reason for B. Remaining components (`WeatherCard`, `SavedLocations`, list items, `App`'s state) still to be decomposed.

## 2026-12-13 — City lookup: how to choose among geocoding matches

- **Did:** Decision only. Student started `src/components/SearchBar.tsx`. The draft keeps `useState` inside `SearchBar`, which does not match the earlier decision B (state in `App`); student to reconcile.
- **Options considered:** A) take the first geocoding match on submit; B) show a list of matches after submit and let the user pick; C) live suggestions while typing (autocomplete). Criteria: fit with TASK's "on submit" requirement, ambiguous city names, number of requests and effect-cleanup difficulty (Feature 6), where the matches list lives, how many network calls tests must mock. Reading: Open-Meteo Geocoding API docs; react.dev — `useEffect`, fetching data with effects.
- **Decision & justification:** Declined by student — chose C (live autocomplete) but gave no reason. Justification still owed.
- **Concepts explained:** Open-Meteo's forecast API takes coordinates, not names, so a separate Geocoding API turns a city name into coordinates and may return several matches.
- **TODO:** Reasons for C and for the earlier SearchBar decision B. Reconcile the `SearchBar` draft with decision B (or revise B). Define how C works with the "on submit" requirement.

## 2026-12-13 — App: where the remaining state lives

- **Did:** Decision only. Listed every piece of app data from TASK.md: input text, units, autocomplete suggestions, current result, its loading/error state, saved locations. Input text and units were already placed in `App`.
- **Options considered:** For each piece: keep it local in the one component that uses it, or lift it to the nearest common parent. Criterion: which components read it and which write it. Reading: react.dev — Thinking in React, step 4.
- **Decision & justification:** Declined by student — chose to keep all of it (suggestions, current result, its loading/error state, saved locations) in `App` but gave no reason. Justification still owed.
- **Concepts explained:** Lifting state to the nearest common parent when several components read or change it.
- **TODO:** Where the `ErrorBoundary` sits (asked, not yet answered). Next decision: `useState` vs `useReducer` for the saved-locations collection.

## 2026-12-13 — SearchBar: controlled input, Search button, smoke test

- **Did:** Student wrote `SearchBar` as a stateless component: city input controlled through `value`/`onCityChange` props, `<label>` linked to the input, `<form onSubmit>` and a `type="submit"` Search button. `App` holds `city` in `useState`; `handleSubmit` calls `preventDefault()` and does nothing else yet. Student moved `SearchBarProps` from `src/types/` into the component file. Smoke test now checks that the textbox and the Search button render. Lint, types, format and tests pass.
- **Options considered:** No new decision; this step implements decision B (state lifted to `App`). Review points raised for the student: passing the DOM event vs a plain string in `onCityChange`; where a props interface belongs (`types/` vs the component file).
- **Decision & justification:** No new decision this step. `SearchBarProps` moved into the component file — reason not stated.
- **Concepts explained:** A controlled-input value of `""` with no state update freezes the input; the full controlled loop (onChange → setState → re-render → value); `preventDefault()` on form submit; lint `consistent-function-scoping` as a sign that `handleSubmit` is not finished yet; a commented-out assertion makes a test pass without checking anything; querying by role in RTL.
- **TODO:** Define what Search does with autocomplete (C): submit with no suggestion picked, and whether clicking a suggestion fetches right away. Add the `Units` type and the units selector. Search/results layout. Justifications still owed for decisions B, C and the `App` state placement.

## 2026-12-13 — Search submit behaviour (partial)

- **Did:** Decision only, no code.
- **Options considered:** With autocomplete (C): does clicking a suggestion fetch the weather right away or wait for Search; what Search does when no suggestion is picked (take the first match, show an error, or something else).
- **Decision & justification:** Partly answered by student — "Search sends the request to Open-Meteo and shows loading until the answer arrives." Still unanswered: what clicking a suggestion does, and where the coordinates come from when no suggestion is picked.
- **Concepts explained:** `Units` (`metric` vs `imperial`): measurement systems, how Open-Meteo takes them as request parameters, and TypeScript string literal union types.
- **TODO:** Answer the two open sub-questions above. Add the `Units` type and the units selector.

## 2026-12-13 — Units selector: inside SearchBar or a separate component

- **Did:** Student added `src/types/Units.ts` (`'imperial' | 'metric'`) and a units `<select>` inside the `SearchBar` form, next to the Search button. The select is not controlled yet: no `value`/`onChange`, no state in `App`, `Units` type not used yet.
- **Options considered:** A) keep the `<select>` inside `SearchBar`; B) a separate `UnitsSelect` component rendered by `SearchBar`. State stays in `App` either way. Criteria: reuse elsewhere, single responsibility vs the size of the markup, whether units belong to the form, how it gets tested. Reading: react.dev — Thinking in React, step 1.
- **Decision & justification:** Declined by student — chose A (inside `SearchBar`) but gave no reason. Justification still owed.
- **Concepts explained:** —
- **TODO:** Make the units select controlled (state in `App`, typed with `Units`), add its `<label>`, and choose a default value.

## 2026-12-13 — Justification supplied: units selector inside SearchBar

- **Did:** No code. Student supplied the reason owed for the earlier units-selector decision.
- **Options considered:** See the "Units selector: inside SearchBar or a separate component" entry.
- **Decision & justification:** A (inside `SearchBar`) — "hozircha bu qism takror ishlatilmaydi" (this part is not reused anywhere for now).
- **Concepts explained:** —
- **TODO:** Justifications still owed for SearchBar state placement (B), autocomplete (C), and `App` state placement.

## 2026-12-13 — Justification supplied: SearchBar state lives in App

- **Did:** No code. Student supplied the reason owed for SearchBar decision B.
- **Options considered:** See the "SearchBar: where the input & units state lives" entry.
- **Decision & justification:** B (state in `App`) — "ma'lumotlar parent komponentda bo'lishi kerak" (the data should live in the parent component).
- **Concepts explained:** —
- **TODO:** Justifications still owed for autocomplete (C) and `App` state placement.

## 2026-12-13 — Units select: controlled, string → Units conversion

- **Did:** `App` holds `units` in `useState<Units>('imperial')`. `SearchBar` converts the select's string to `Units` with `as Units` inside its own `onChange` and calls `onUnitsChange(units: Units)`, so `App` no longer deals with DOM events for units. `Units` is imported in both files; the label duplication was resolved by keeping `aria-label`. Lint (warnings only), types, format and tests pass.
- **Options considered:** A) type assertion `as Units`; B) a type-guard function (`v is Units`) that checks at runtime; C) move the conversion into `SearchBar` so `App` gets a ready `Units` value (combined with A or B). Criteria: real risk given the options come from a typed array, catching a future mismatch, size and readability, whether `App` should know about DOM events, testability. Reading: TS Handbook — Type Assertions; Narrowing → type predicates.
- **Decision & justification:** Declined by student — implemented C+A (conversion in `SearchBar` via `as Units`) but gave no reason. Justification still owed.
- **Concepts explained:** DOM `event.target.value` is always `string`; what `as` does (no runtime check) vs a type predicate (a runtime check that TypeScript understands); string literal unions.
- **TODO:** Reason for C+A, and an explanation in the student's words of why `as` is safe here. Units-select behaviour test. Autocomplete flow (open sub-questions), the search/results layout, and the fetch.

## 2026-12-13 — Units conversion revised: `as` → validating function

- **Did:** Student replaced `as Units` in `SearchBar` with `getValidUnitValue(value: string): Units`. It returns the value if it equals `'imperial'` or `'metric'`, otherwise it falls back to `'imperial'`. The callback parameter was renamed `event` → `unit`. Lint (warnings only), types, format and tests pass.
- **Options considered:** Same as the previous entry (assertion / type guard / conversion in `SearchBar`).
- **Decision & justification:** Switched to C + a runtime check with a fallback value (close to option B, but it returns a default instead of narrowing with a type predicate). No reason given; justification still owed.
- **Concepts explained:** TypeScript narrows a `string` to a literal type after `===` comparisons.
- **TODO:** Reason for this choice. The list of valid units now lives in three places (`Units` type, `units` array, the function). The silent fallback branch cannot be reached from the UI. Units-select behaviour test still not written.

## 2026-12-13 — Structure & architecture review; where validation belongs

- **Did:** No code. On the student's request, reviewed the current structure and architecture and listed weaknesses (see TODO).
- **Options considered:** Where the units array, type and check live: (a) all in `types/Units.ts`; (b) array + type in `types/`, check in a new `utils/`; (c) all in `utils/` or a new `constants/` folder. Criteria: the type is derived from the array; runtime values vs types; who imports them. Reading: TS Handbook — Indexed Access Types; Narrowing → type predicates.
- **Decision & justification:** Unresolved (not student's call yet) — student asked about `utils/` but has not chosen.
- **Concepts explained:** Deriving a union type from an `as const` array (`(typeof ARR)[number]`); array-based type predicates. TypeScript only checks your own code, so guards belong at the boundaries where outside data comes in (localStorage, API responses, URL). Nothing that runs in the browser can be protected from DevTools; client-side validation is for robustness, not security.
- **TODO:** No commit yet on the working branch. Search/results layout missing. `handleSubmit` and the autocomplete flow are undefined. `SearchBar` callback API is inconsistent (DOM event for city, plain value for units) and the `value` prop name is vague. All state in `App` → `App` will grow; the `useState` vs `useReducer` decision is still ahead. Stale placeholder comment in `App.tsx`. Naming convention for type files (one file per type?). `tempC` vs per-location `units`.

## 2026-12-13 — Units: where the array, type and check live

- **Did:** Decision only. Adds a new `src/utils/` folder to the by-type structure.
- **Options considered:** (a) all in `types/Units.ts`; (b) array + derived type in `types/`, type-predicate function in a new `utils/`; (c) all in `utils/` or a new `constants/` folder. Criteria: the type is derived from the array; runtime values vs compile-time types; who imports them (SearchBar, later localStorage reading, tests). Reading: TS Handbook — Indexed Access Types; Narrowing → type predicates.
- **Decision & justification:** (b) — "bu mantiqan to'g'ri" (it is the logical choice). Reason is very general; student was asked to say what makes it logical.
- **Concepts explained:** —
- **TODO:** Implement: `as const` array + derived `Units` type, an `isUnits`-style predicate in `utils/`, and decide what `SearchBar` does when the check fails. Then write the units test and commit.

## 2026-12-13 — Units refactor (first pass) + consistent SearchBar callbacks

- **Did:** `types/Units.ts` now exports `units = ['imperial', 'metric'] as const` and derives `Units` from it. `getValidUnitValue` moved to `src/utils/utils.ts`, still with hard-coded comparisons and an `'imperial'` fallback. `SearchBar` builds its options from the shared array. `onCityChange` now passes a plain string, so both callbacks pass values, not DOM events. Lint (warnings only), types, format and tests pass.
- **Options considered:** Implements the earlier decision (b).
- **Decision & justification:** No new decision. Partly matches (b): the function is not yet a type predicate and does not use the array, so the valid values still live in two places.
- **Concepts explained:** —
- **TODO:** Make the check use the shared array (type predicate). Decide what happens when the check fails. Fix lint `no-shadow` (`city` parameter in `App`), remove the unused `ChangeEvent` import and the leftover `types/.gitkeep`. Name for `utils/utils.ts`. Units test, then commit.

## 2026-12-13 — Units check: `isUnit` + handling an invalid value

- **Did:** Renamed `UNITS`/`Unit` and moved the check to `src/utils/isUnit.ts`. It widens the array with `UNITS as readonly string[]` and uses `.includes`, so the valid values live in one place. In `SearchBar`, the select's `onChange` stores the value in `const selected`; on success it calls `onUnitsChange(selected as Unit)`, on failure `console.error(...)`. Fixed `no-shadow` in `App` (`currentCity`). Lint (warnings only), types, format and tests pass.
- **Options considered:** For an invalid value: do nothing (keep the current state), fall back to a default, or something else. Criteria: what the user sees, and whether a silent fallback hides bugs.
- **Decision & justification:** Declined by student — implemented "do not update state + `console.error`" but gave no reason. Justification still owed.
- **Concepts explained:** A `boolean` return value tells TypeScript nothing about the argument, so it does not narrow; a type predicate (`value is Unit`) does. Narrowing an unknown value with `as` (hides problems) vs widening the array (safe). Moving logic out of JSX into a named handler.
- **TODO:** `isUnit` still returns `boolean`, so `as Unit` is back in `SearchBar`; switch to a predicate and drop the `as`. Optionally extract the inline handler. Weigh `console.error` against TASK's "console stays clean". Remove leftover `.gitkeep` files. Units test, then commit.

## 2026-12-13 — Units select: what to do when the check fails

- **Did:** Decision only. Replaces the earlier `console.error` approach.
- **Options considered:** `console.error`; do nothing (a controlled select snaps back to the current state); log only in development (`import.meta.env.DEV`); other. Criteria: TASK's "console stays clean", how realistic the case is, how a developer would find out. Reading: Vite — Env Variables.
- **Decision & justification:** Do nothing — "foydalanuvchilar bu joyga yetib bora olmaydi" (users cannot reach this branch, since the options come from the same `UNITS` array).
- **Concepts explained:** A controlled select reverts on its own if state is not updated. What goes in an `else` depends on where the data comes from: an impossible UI case, localStorage (fall back to a safe default), API (show a readable error), a code bug (`throw` → Error Boundary), production monitoring.
- **TODO:** Remove the `else`/`console.error`. `isUnit` → `value is Unit`, then drop `as Unit`. Remove `.gitkeep` files. Units test, then commit. Revisit invalid values for real when reading localStorage (Feature 5).

## 2026-12-13 — `isUnit` is now a type predicate

- **Did:** `isUnit(value: string): value is Unit`. `SearchBar` calls `onUnitsChange(selected)` with no `as`; TypeScript narrows `selected` after the check. Types, format and tests pass.
- **Options considered:** Implements the earlier decisions (b) and "do nothing on failure".
- **Decision & justification:** No new decision.
- **Concepts explained:** —
- **TODO:** The `else { return; }` left behind triggers lint `no-useless-return`. Two imports from `../types/Units` in `SearchBar` can be merged. `.gitkeep` files still present in `components/` and `types/`. Student's own explanation of why the `as` is no longer needed. Units test, then commit.

## 2026-12-13 — Explain-back: why `as Unit` is no longer needed

- **Did:** No code. Student explained the concept in their own words.
- **Options considered:** —
- **Decision & justification:** — (explain-back, not a decision). Student: "Predicate `if` ichida turni `Unit`ga toraytiradi" (the predicate narrows the type to `Unit` inside the `if`).
- **Concepts explained:** Two separate ideas: deriving `Unit` from `UNITS` keeps the list in one place, and the type predicate narrows the value, which is what removes the need for `as`. Types exist only at compile time, not at runtime ("dynamic" was a misconception, now corrected).
- **TODO:** Lint `no-useless-return`, merge the two imports, remove `.gitkeep` files, units test, commit.

## 2026-12-13 — Test strategy for SearchBar (deferred)

- **Did:** Student created `src/components/SearchBar.test.tsx` next to the component. It renders `SearchBar` with props but has no assertions yet.
- **Options considered:** A) `SearchBar` in isolation with `vi.fn()` callbacks, checking the component's contract (e.g. `onUnitsChange` is called with `'metric'`); B) an integration test through `App`, checking the select keeps `metric`; C) both. Criteria: what each test catches when it breaks, user-visible behaviour vs contract, isolation as `App` grows (fetch, localStorage), coverage. Reading: Testing Library — Guiding Principles; Vitest — `vi.fn`.
- **Decision & justification:** Deferred by student — wants to build the app first and write tests afterwards. Revisit before Feature 8 work starts, at the latest when the saved-locations reducer/hook exists.
- **Concepts explained:** `vi.fn()` mock functions. Why `toHaveValue('metric')` fails on an isolated `SearchBar` (state lives in `App`).
- **TODO:** `SearchBar.test.tsx` has no `expect`. Leftover `return;` in the select handler (lint `no-useless-return`). Student chose not to commit yet.

## 2026-12-13 — Data source: how a city name becomes coordinates

- **Did:** Decision only. Explained that Open-Meteo needs no API key (free for non-commercial use, ~10k requests/day, CORS allowed) and showed the Geocoding and Forecast endpoints.
- **Options considered:** (a) Open-Meteo Geocoding API + Forecast API (two different requests); (b) a small local mock list of cities with coordinates; (c) another key-free API that takes city names. Criteria: any city vs a fixed list, fit with autocomplete, number of requests and mocks in tests, TASK recommends Open-Meteo. Reading: Open-Meteo Geocoding API docs, Forecast API docs.
- **Decision & justification:** (a) — "autocomplete uchun geocoding kerak" (autocomplete needs geocoding).
- **Concepts explained:** TASK.md does not name geocoding, but it follows from the requirements: the user types a city name, `SavedLocation` needs `latitude`/`longitude`, and the Forecast API accepts only coordinates. Geocoding is another endpoint of the same provider, not another service.
- **TODO:** Submit flow: what clicking a suggestion does; what Search does with no suggestion picked.

## 2026-12-13 — Submit flow with autocomplete

- **Did:** Decision only.
- **Options considered:** Clicking a suggestion: (a) fill the input and remember the chosen place's coordinates, fetch on Search; (b) fetch the weather right away. Search with no suggestion picked: (a) geocode and take the first match; (b) show "pick a city from the list" and send nothing; (c) other. Criteria: TASK's "on submit" trigger, the new "selected place" state (where it lives, what happens when the text is edited afterwards), user experience.
- **Decision & justification:** Declined by student — chose 1(a) and 2(a) but gave no reason. Justification still owed.
- **Concepts explained:** The app's data flow: Geocoding (name → candidates with coordinates), then Forecast (coordinates + units → current weather); each request has its own loading/error/cleanup.
- **TODO:** Reason for 1(a)/2(a). What happens to the selected place when the input text changes after picking a suggestion.

## 2026-12-13 — API layer: one file for both Open-Meteo calls (first draft)

- **Did:** Student created `src/api/openMeteo.ts` with `fetchGeocodingData(city)` and `fetchWeatherData(lat, lon, units)` and changed `Geocoding` to an `interface`. Review found: an empty `catch` swallows every error (lint `no-unused-vars`); a non-OK response silently returns `undefined`; the return type is an implicit `any` from `response.json()`; the URL is built by hand without encoding; each function creates its own `AbortController`, so nobody outside can abort; `temperature_unit` receives `'imperial'`/`'metric'`, but the API expects `celsius`/`fahrenheit`; the `Geocoding` type is not used.
- **Options considered:** (a) one file per endpoint; (b) one file for both. Criteria: size, shared `response.ok`/error logic, mocking in tests, consistency with the units files.
- **Decision & justification:** Declined by student — chose (b) one file (`openMeteo.ts`) but gave no reason. Justification still owed.
- **Concepts explained:** `.ts` vs `.tsx` (JSX only); `URLSearchParams`; `fetch` does not reject on 4xx/5xx; `response.json()` is `any`; passing an `AbortSignal` in from the caller.
- **TODO:** Decide A (no results: `[]` or throw) and B (non-OK response: what to throw, and the message). Fix the issues listed under "Did".

## 2026-12-13 — `fetchGeocodingData`: errors are thrown, not swallowed

- **Did:** Student removed the `try/catch` from `fetchGeocodingData`. It now throws on `!response.ok` and returns `data.results`. Review: when nothing is found it returns `undefined`; the return type is still an implicit `any`; the `AbortController` is still created inside the function; the URL is still not encoded. `fetchWeatherData` is unchanged (its empty `catch` fails lint). Format check fails (double quotes).
- **Options considered:** For each case (found / nothing found / server error / network down): treat it as a result or as an error. Error handling split into layers: the API layer throws, the state layer (effect) catches and sets error state and ignores `AbortError`, the UI shows a message. Plain function vs hook for the API call.
- **Decision & justification:** B — throw on a bad response (implemented, no reason given). A (nothing found → `[]` or something else) — not decided yet.
- **Concepts explained:** A hook is a function that uses React hooks; a fetch function with no React is a plain function in `api/`. Where `try/catch` belongs. `AbortError` is not a real error. TASK Features 3/6/8 on errors, cleanup and mocking. The custom-hook-vs-inline decision comes back when the fetch effect is written.
- **TODO:** Accept `signal` from the caller, typed return value, nothing-found case, `URLSearchParams`, then the same changes for `fetchWeatherData` (including the `temperature_unit` mapping).

## 2026-12-13 — `fetchGeocodingData`: typed response, "nothing found" case

- **Did:** Added `GeocodingResponse { results?: Geocoding[]; generationtime_ms }`. The JSON is typed with `const data: GeocodingResponse`, the function returns `Promise<Geocoding[]>` and gives back `data.results || []`. Both API functions take `signal: AbortSignal` from the caller and throw on `!response.ok`. Types, lint and format pass.
- **Options considered:** A) when nothing is found: return `[]` or throw.
- **Decision & justification:** Declined by student — chose `[]` for "nothing found" (it is a result, not an error) but gave no reason. Justification still owed.
- **Concepts explained:** Typing `any` from `response.json()` by annotating the variable; this is a promise to TypeScript, not a runtime check (a boundary). Optional properties (`?`) for fields that can be missing. An `AbortController` must be created where it is aborted (the effect); the API function only takes the `signal`.
- **TODO:** `URLSearchParams` + `count` for geocoding. Then `fetchWeatherData`: typed response, `Unit` → `temperature_unit` mapping (bug), `current=` instead of `current_weather`.

## 2026-12-13 — `fetchWeatherData` draft; temperature units deferred

- **Did:** Student added `src/types/OpenMeto.ts` (`OpenMeteoResponse`, copied from a real response with `current.temperature_2m` / `current.weather_code`) and rewrote `fetchWeatherData` with `URLSearchParams`, a typed return `Promise<OpenMeteoResponse>` and a typed `data`. Review: the request still sends `current_weather=true`, which returns a `current_weather` object, not the `current` object the type describes; `temperature_unit` still receives `'imperial'`/`'metric'` (API expects `celsius`/`fahrenheit`); file name typo (`OpenMeto`); format check fails (double quotes). Geocoding: `URLSearchParams` with `name` and an optional `count`.
- **Options considered:** Temperature units: (a) always fetch Celsius into `tempC`, convert for display; (b) fetch in the selected units and store the number in `tempC` despite the name; (c) fetch in the selected units and rename the field (departs from TASK's fixed shape). Criteria: TASK Feature 3 "in the selected units" vs Feature 4 `tempC` with a fixed shape, refetch needed when units change, readability, testability.
- **Decision & justification:** Deferred by student — revisit before the weather result is stored in a `SavedLocation`.
- **Concepts explained:** `||` vs `??` (the 0 °C pitfall); checking optional numbers with `!== undefined`.
- **TODO:** Make the request parameters match the response type. Fix the `temperature_unit` value (wrong under every option). Rename the file. `pnpm format:fix`.

## 2026-12-13 — `fetchWeatherData`: request matches the response type

- **Did:** Removed `current_weather=true` and `temperature_unit`. `fetchWeatherData` now takes a `current: string` parameter and sends it as `current=…`. Renamed the type file to `types/Weather.ts` (`interface Weather`). Without `temperature_unit` the API returns Celsius (its default), so the request is valid while the units decision stays deferred. Types, lint and format pass.
- **Options considered:** —
- **Decision & justification:** No new decision. The units decision is still deferred.
- **Concepts explained:** —
- **TODO:** `current` comes from the caller, but the `Weather` type assumes `temperature_2m` and `weather_code`, so a different string makes the type wrong again. The name `Weather` (raw API response) will clash with `SavedLocation.weather` (`{ tempC, code, fetchedAt }`). Unused fields in the type.

## 2026-12-13 — Weather request fields: who decides `current`

- **Did:** `WeatherData` is now `{ latitude, longitude, current: 'temperature_2m,weather_code' }`, a single literal type. The request asks for both fields the `WeatherResponse` type promises, so `weather_code` is no longer `undefined`. Types, lint and format pass. API layer finished for now.
- **Options considered:** (a) keep the field list as a constant in `api/openMeteo.ts` next to `WEATHER_API_URL`, so the caller passes only coordinates; (b) keep `current` in the request object, locked by a literal type, so the caller passes it every time. Criteria: who knows which fields `WeatherResponse` promises, how many places change when a field is added, whether `App` needs this information. Explained with a non-task (books API) example; an `as const` array is the wrong tool here (it models "one of", the API needs "all, comma-joined").
- **Decision & justification:** Declined by student — chose (b) (literal type in `WeatherData`) but gave no reason. Justification still owed.
- **Concepts explained:** `(typeof ARR)[number]` gives a union ("one of"), not "all of them"; a request and its response type must describe the same thing.
- **TODO:** Git: `Weather.ts` and `WeatherData.ts` are untracked, and `openMeteo.ts`/`Geocoding.ts` changed after staging. `SearchBar.test.tsx` has no `expect`. Next: Feature 3 (submit → loading → weather/error) and the custom-hook-vs-inline decision.

## 2026-12-13 — End of session: status of open decisions

- **Did:** Student committed the work so far (`e5f6170`: SearchBar, units, API layer, types). Reconciled the task's decision points against this log.
- **Options considered:** —
- **Decision & justification:** Status of each open point:
  - `useState` vs `useReducer` for saved locations: Unresolved (not student's call) — not reached this session.
  - Custom hook vs inline for fetch logic: Unresolved (not student's call) — not reached this session (next step, Feature 3).
  - Test strategy: Deferred by student (see "Test strategy for SearchBar").
  - Temperature units (`tempC` vs selected units): Deferred by student.
  - Where `ErrorBoundary` sits: Unresolved (not student's call) — asked once; the conversation moved on and it was not asked again.
  - Selected place when the input text changes after picking a suggestion: Unresolved (not student's call) — asked; not followed up.
  - Justifications still owed (Declined by student): autocomplete (C), `App` state placement, units conversion (C+A, then the validating function), units array/type/check placement ("logical" — reason too general), submit flow 1(a)/2(a), geocoding `[]`, one API file, `current` literal type (b).
- **Concepts explained:** —
- **TODO:** Next session: Feature 3 (submit → loading → weather/error) starting with the custom-hook-vs-inline decision. `SearchBar.test.tsx` still has no assertions. Commit this log entry.
