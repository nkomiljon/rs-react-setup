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

## 2026-12-14 — Weather fetch logic: inline in App or a custom hook

- **Did:** Decision only. Clarified what TASK.md requires: `useLocalStorage` is the one mandatory custom hook (Feature 5, tested in Feature 8); whether other logic becomes a hook is the task's decision point. Requests must run through `useEffect` (Feature 6), so submit has to change some state the effect depends on rather than call `fetch` directly.
- **Options considered:** A) `useEffect` + `loading`/`error`/`result` state directly in `App`; B) a custom hook (e.g. `useWeather`) returning `{ data, loading, error }`. Criteria: how big `App` gets (autocomplete needs the same pattern), repeated request/loading/error/abort logic, testing with `renderHook` vs through `App`, readability. Reading: react.dev — Reusing Logic with Custom Hooks; `docs/hooks.md` → Custom Hooks; react.dev — Fetching data with Effects.
- **Decision & justification:** A (inline in `App`) — "kod kattalashsa, keyin custom hook'ka ajrataman" (start inline, extract to a hook once the code grows).
- **Concepts explained:** Submit → state change → effect (dependency array) → fetch → cleanup `abort()`; why `city` cannot be the trigger (it changes on every keystroke).
- **TODO:** Which state submit changes to trigger the effect (asked, not answered yet). Revisit hook extraction when autocomplete is added.

## 2026-12-14 — Search trigger: a state that changes only on submit

- **Did:** Student renamed the input state to `searchBarValue` (changes on every keystroke). `city` is now set only in `handleSubmit` (`setCity(searchBarValue)`). A temporary `useEffect(..., [city])` with `console.log` confirms the effect runs on submit, not while typing. Lint `consistent-function-scoping` on `handleSubmit` is gone because it now reads state. Types, lint (warnings only) and format pass.
- **Options considered:** Trigger state: the submitted city as a string; a `{ city, unit }` snapshot object; a counter. Criteria: re-searching the same city, whether changing units without submitting should refetch, the exhaustive-deps rule, clarity. The student found these hard to compare, so the step was simplified to an experiment (effect on `[city]` logs on every keystroke).
- **Decision & justification:** Submitted city stored as a string — student found it through the experiment, no separate reason stated.
- **Concepts explained:** An effect runs when a value in its dependency array changes (`Object.is`: strings by value, objects by reference). Updating state from an event handler works the same as in `handleCityChange`.
- **TODO:** Same city searched twice does not rerun the effect. How units join the trigger. Replace `console.log` with the geocoding → forecast fetch, loading/error state and abort cleanup. Rename the stale placeholder comment in `App.tsx`.

## 2026-12-14 — Units join the search trigger

- **Did:** Split units into `unitValue` (what the select shows, changes immediately) and `unit` (set only in `handleSubmit`). The effect now depends on `[city, unit]`, so changing the select without pressing Search no longer triggers it. Student found the bug themselves (units in the deps fired the effect on every select change). Types and format pass; lint warns `no-shadow` (`unit` parameter in `handleUnitsChange`).
- **Options considered:** 1) a separate "submitted units" state, like `city`; 2) one `{ city, unit }` object set on submit (a new object on each submit also re-runs the effect for the same city). Criteria: same pattern as `city`, whether re-searching the same city should refetch.
- **Decision & justification:** Declined by student — chose 1 (separate state) but gave no reason. Justification still owed.
- **Concepts explained:** A value in the dependency array that changes outside submit triggers the effect; it is the same problem as `searchBarValue` vs `city`.
- **TODO:** Fix `no-shadow`. The effect runs once on mount with an empty `city` (needs a guard before fetching). Replace `console.log` with the fetch, loading/error state and abort cleanup.

## 2026-12-14 — First fetch effect: geocoding on submit

- **Did:** The effect on `[city, unit]` creates an `AbortController`, returns early when `city` is empty, calls `fetchGeocodingData(city, signal)` from an inner `async` function and logs the result, and returns `() => abortController.abort()` as cleanup. Fixed two logic bugs: the guard `!city && !unit` never fired because `unit` is always set, and the cleanup had been returned from inside the async function, where React never sees it. Types and format pass; lint warns about an extra dependency (`unit` is not used in the effect yet).
- **Options considered:** —
- **Decision & justification:** No new decision (implements the "inline in App" choice).
- **Concepts explained:** Truth table for the `&&` guard. React only takes a cleanup that the effect itself returns. An async function cannot be passed to `useEffect` directly. Once abort works, `fetch` throws `AbortError`, so it needs a `catch`.
- **TODO:** `try/catch` with `AbortError` ignored, `loading`/`error` state, forecast call (which will use `unit`), showing the result.

## 2026-12-14 — Loading/error state and stale-request protection

- **Did:** Added `loading` and `geocodingError` state. The effect clears the old error at the start, sets the error in `catch` (`AbortError` skipped), and in `finally` turns `loading` off only when `!abortController.signal.aborted`, so a cancelled request can no longer switch off the loading state of the newer one. Both states are rendered (`Loading...`, `Error: …`). No TS or lint errors (warnings: `no-useless-return`, extra dependency `unit`, `App` over 50 lines). Format and tests pass.
- **Options considered:** —
- **Decision & justification:** No new decision.
- **Concepts explained:** `finally` always runs, even after `return` in `catch`. `abort()` (a command) vs `signal.aborted` (a question). Why `setError(null)` in `finally` erased every error. Conditional rendering with `&&`; `role="alert"` for errors.
- **TODO:** Forecast call after geocoding (uses `unit`, clears the extra-dependency warning); the "no city found" case; result state and display; a human-readable error message; `role="alert"`. Lint `max-lines-per-function` is the point to revisit the custom-hook extraction.

## 2026-12-14 — Explain-back: the `signal.aborted` check in `finally`

- **Did:** No code. Student explained the guard in their own words.
- **Options considered:** —
- **Decision & justification:** — (explain-back). Student: "request abort bo'lganda `catch`da `return` qilsa ham `finally` baribir ishlayveradi" (even if `catch` returns on abort, `finally` still runs). Mechanism correct; the effect on the user (the newer request's "Loading…" disappears too early) was not yet stated.
- **Concepts explained:** —
- **TODO:** Student to state what the user would see without the guard.

## 2026-12-14 — Explain-back completed: what the user would see

- **Did:** No code.
- **Options considered:** —
- **Decision & justification:** — (explain-back). Student: "Loading yo'qolib qoladi, lekin London hali yuklanmoqda" (without the guard, "Loading…" disappears while the London request is still running).
- **Concepts explained:** Race condition between an aborted request and the newer one.
- **TODO:** Forecast step: what the user sees when no city is found.

## 2026-12-14 — "City not found" in the UI

- **Did:** Decision only.
- **Options considered:** (a) show it as an error (e.g. "City «Qwxyz» not found"); (b) a separate "no results" state that is not an error; (c) show nothing. Criteria: whether the user understands their typo, consistency with the API layer returning `[]` as a result, whether new state is needed.
- **Decision & justification:** (a) — "foydalanuvchi xatosini tushunishi uchun" (so the user understands their mistake).
- **Concepts explained:** The same `[]` can be "a result" in the API layer and "an error" in the UI; each layer decides for itself.
- **TODO:** Implement it in the effect, then call the forecast with the first match and store the result.

## 2026-12-14 — Fetch logic moves to a custom hook (revisits the "inline in App" decision)

- **Did:** Decision only, before adding the forecast request. Lint `max-lines-per-function` reports `App` at 66 lines (limit 50).
- **Options considered:** Same as "Weather fetch logic: inline in App or a custom hook": A) keep it inline; B) a custom hook in `src/hooks/`. Criteria: `App` size, repeated fetch/loading/error/abort pattern (autocomplete will need it too), testing with `renderHook`, readability.
- **Decision & justification:** Switched from A to B — "App komponent kengayib ketyapti" (the App component is growing too large); this is the trigger the student set when choosing A.
- **Concepts explained:** Rules of Hooks (name starts with `use`, call only at the top level of a component or another hook).
- **TODO:** Design the hook's signature: its name, its inputs, and what it returns.

## 2026-12-14 — Hook name

- **Did:** Created `src/hooks/useWeather.ts` (removed `hooks/.gitkeep`) and copied the geocoding effect with its loading/error state into it. Not yet wired: the exported function is still named `useOpenMeteo`, it returns nothing, and `App` still has its own copy of the effect. Lint error in `App`: `jsx-a11y/prefer-tag-over-role` (`<p role="status">` → `<output>`).
- **Options considered:** `useWeather`, `useWeatherSearch`, `useCityWeather`, `useGeocoding`. Criteria: the name should say what the hook returns and what it responds to, not which provider it uses (the provider name stays in `api/openMeteo.ts`); the final purpose once the forecast is added; keeping it distinct from a future autocomplete hook.
- **Decision & justification:** `useWeather` — "weather ma'lumotlarni qaytarishi kerak" (it must return weather data).
- **Concepts explained:** `.ts` vs `.tsx` for hooks; `role="alert"` for errors vs `role="status"` for loading.
- **TODO:** Rename the export, return `{ loading, error }`, delete the effect and its state from `App`, call the hook in `App`, fix the `<output>` lint error.

## 2026-12-14 — `useWeather` wired into App

- **Did:** `App` now calls `useWeather(city, unit)` and renders `geocodingLoading` (`<output>`) and `geocodingError` (`role="alert"`); the old effect and its state were removed from `App`, so the `max-lines-per-function` warning is gone. The hook handles "nothing found" (sets an error and returns early, which fixed `data[0]` being `undefined`) and stores the first match in `geocodingData`. `units` was removed from the effect's deps. Remaining TS/lint errors: `geocodingData` is not used in `App`; the `units` parameter is not used in the hook.
- **Options considered:** —
- **Decision & justification:** No new decision.
- **Concepts explained:** Without `return`, code after an `if` keeps running. By default TypeScript types `data[0]` as the element type even for an empty array.
- **TODO:** Both errors depend on the forecast step and on the deferred temperature-units decision, which is now blocking.

## 2026-12-14 — Search flow: one hook with chained requests or two hooks

- **Did:** Decision only. Clarified that per-item refetch (TASK Features 4/6) needs only the forecast, since a saved location already has coordinates, and that `fetchWeatherData` is already a standalone API function. Hooks cannot be called inside `.map()` or conditions, so per-item refetch will need either one component per item or a reducer-managed list (the coming `useState`/`useReducer` decision).
- **Options considered:** 1) one hook, one effect: `await` geocoding then `await` forecast (one abort, one loading, one catch); 2) one hook, two chained effects; 3) two hooks (`useGeocoding` + a forecast hook) connected in `App`. Criteria: reuse for refetch, loading states the user needs, cancellation, chained effects being hard to follow, testability, which one the student can explain. Reading: react.dev — You Might Not Need an Effect (chains of computations); Lifecycle of Reactive Effects (one effect per process). The student was guided with yes/no questions (refetch needs no geocoding → forecast must be usable on its own).
- **Decision & justification:** 3 (two separate hooks) — "chalkashliklardan saqlaydi" (keeps things from getting tangled).
- **Concepts explained:** Several effects in one hook are allowed; chained effects are discouraged. Rules of Hooks forbid calling hooks in loops.
- **TODO:** Rename the current hook to match what it does (geocoding only). Decide the temperature units (needed for the forecast hook's signature). Write the forecast hook and connect both in `App`.

## 2026-12-14 — Geocoding hook renamed, forecast hook drafted

- **Did:** The geocoding hook is now `useGeocoding(city)`, and the unused `units` parameter was dropped because geocoding does not depend on units. A first draft of the forecast hook `useWeather(longitude, latitude, units)` was added and called from `App` with `geocodingData?.longitude ?? 0`. Open issues:
  - TS2739: `fetchWeatherData({})` is called without coordinates.
  - `weatherData` is not used in `App`.
  - `units` sits in the deps but is not used inside the effect (lint: extra dependency).
  - There is no guard against running without coordinates, so a request for (0, 0) goes out on mount.
  - The returned coordinates are compared to the requested ones with `!==`.
- **Options considered:** Naming criterion from the earlier entry: the name says what the hook does.
- **Decision & justification:** `useGeocoding` — the hook only turns a city name into coordinates.
- **Concepts explained:** A parameter that no code reads is a sign that the decision behind it has not been made.
- **TODO:** Temperature-units decision (now reached; see the next entry). Fix the open issues above.

## 2026-12-14 — Who owns the static `current` query parameter

- **Did:** Decision only. The fix comes next: drop `current` from the `WeatherData` input type, set it inside `fetchWeatherData`, and pass only the coordinates from `useWeather`.
- **Options considered:** 1) the hook passes `current` on every call; 2) the API function in `api/openMeteo.ts` sets it itself and the hook passes only coordinates. Criterion: does the hook need to know which fields the API requests, or is that the API layer's job? It was noted that the `current` type is a literal that allows only one value.
- **Decision & justification:** 2 — "current bu static qiymat, uni hookda berib yuborish kerak emas" (current is a static value, so the hook does not need to pass it).
- **Concepts explained:** A literal type allows exactly one value. Static values and dynamic values (the selected units) belong in different places.
- **TODO:** Temperature-units decision (a: fetch in Celsius and convert / b: fetch in the selected units) is still open.

## 2026-12-14 — Remove the coordinate-match check in `useWeather`

- **Did:** Decision only (the student will remove the check). A real request for London sent `51.50853, -0.12574` and got back `51.51147, -0.13078308`, because Open-Meteo snaps coordinates to its grid. The strict `!==` comparison would therefore show an error on almost every search.
- **Options considered:** Keep the check, or rely on the existing abort-on-cleanup. The student was walked through the "London then Paris" race with yes/no questions: does an aborted response ever reach `setWeatherData`?
- **Decision & justification:** Remove it — "abort bo'lsa catchga tushadi, tekshiruv kerak emas" (when aborted, it falls into catch, so the check is not needed).
- **Concepts explained:** The effect's cleanup runs before the next run; `abort()` makes the pending `fetch` reject with `AbortError`. An API can return normalized values, so outputs should not be compared to inputs with strict equality.
- **TODO:** Guard against the (0, 0) request when there are no coordinates yet. Fix the `wather` typo. Temperature-units decision (a/b) is still open.

## 2026-12-14 — How `useWeather` knows there are no coordinates yet

- **Did:** `useWeather` now takes `longitude: number | null, latitude: number | null` and returns early when either is `null`. Two follow-ups were found in review:
  - The guard sits inside `try`, after `setWeatherLoading(true)`.
  - `App` still passes `?? 0`, so `null` never reaches the hook.
- **Options considered:** 1) nullable parameters plus an early return; 2) an `enabled` flag; 3) a conditionally rendered child component that calls the hook. Criteria: `0` must stay a valid coordinate; reuse for saved-item refetch; consistency with `useGeocoding`; how easy it is to explain. Reading: `docs/hooks.md` → Basic Hooks (`useEffect`); react.dev → Rules of Hooks.
- **Decision & justification:** 1 — "useGeocoding bilan bir xil uslubda" (same style as useGeocoding).
- **Concepts explained:** Hooks cannot be called conditionally, but components can be rendered conditionally. `0` is a real coordinate, so it cannot mean "no value".
- **TODO:** Move the guard so it runs before any state updates. Pass `null` from `App` instead of `0`. Temperature-units decision (a/b) is still open.

## 2026-12-14 — `useWeather` guard fixed

- **Did:** `App` passes `geocodingData?.longitude` / `?.latitude` directly, and the hook takes `number | undefined`, so the request for (0, 0) is gone. The `undefined` guard moved to the top of the effect, before the async function, the same way as in `useGeocoding`, so no state changes when there are no coordinates. The formatter was run.
- **Options considered:** —
- **Decision & justification:** No new decision. The student used `undefined` instead of `null` because optional chaining already produces `undefined`.
- **Concepts explained:** `?.` returns `undefined`, and `?? 0` hides that. An early return before the async function avoids needless state updates.
- **TODO:** Temperature-units decision (a/b) is now blocking, because `unit` in `App` is unused. Display `weatherData`.

## 2026-12-14 — Temperature units: fetch in the selected units

- **Did:** Decision only. Together with the student, the forecast endpoint was called with three values of `temperature_unit`: `imperial` returns 400 ("invalid String value imperial"), `fahrenheit` returns 35.2 °F, `celsius` returns 1.8 °C. The student read the response: the value is in `current.temperature_2m`, its unit in `current_units`, and the data updates every 15 minutes (`interval: 900`).
- **Options considered:** (a) always request Celsius and convert to °F for display; (b) send the selected unit in the request (`imperial` → `fahrenheit`, `metric` → `celsius`) and refetch when it changes. Criteria: TASK Feature 3 "in the selected units"; Feature 4 `SavedLocation.weather.tempC` and the per-location `units`; whether changing units should trigger a request. Reading: `docs/TASK.md` Features 2–4.
- **Decision & justification:** (b) — "UIda qaysi option select bo'lgan bo'lsa, o'shanda qiymat kerak" (the value is needed in whichever unit is selected in the UI).
- **Concepts explained:** UI values (`imperial`/`metric`) and API values (`fahrenheit`/`celsius`) are different vocabularies, so a mapping is needed. Reading a response means reading the value together with its unit. °F to °C conversion.
- **TODO:**
  - Add `units` back to `useWeather` and its deps, and to `fetchWeatherData`.
  - Decide where the `Unit` → API mapping lives.
  - Open for Feature 4: with (b), `tempC` will hold °F for imperial locations; decide how to reconcile this with the fixed `SavedLocation` shape.

## 2026-12-14 — Unit-to-API mapping in the API layer

- **Did:** `api/openMeteo.ts` has a plain object `UNITS_VALUES` (`imperial → fahrenheit`, `metric → celsius`) used for `temperature_unit`. `WeatherData` now carries `unit: Unit`, so `current` is no longer in the type. `useWeather(longitude, latitude, unit)` passes it and has `unit` in its deps. `App` passes the submitted `unit`, so the "unused `unit`" error is gone. Checks: format clean; the only error left is `weatherData` unused in `App` (display step).
- **Options considered:** Where the mapping lives: `api/openMeteo.ts`, `utils/`, or the hook. Criterion: which layer should know the API's vocabulary (compare with the earlier `current` decision). How to type it: a `Record<Unit, …>` was mentioned as an option.
- **Decision & justification:** `api/openMeteo.ts` with a plain object. Declined by student — chose the location but gave no reason when asked. Justification still owed.
- **Concepts explained:** `Record<K, V>` as a typed dictionary. Widening: without annotations the object's values are typed as `string`.
- **TODO:**
  - Optional hardening of the mapping's types.
  - Display `weatherData` in `App`.
  - `tempC` vs °F is still open for Feature 4.

## 2026-12-14 — Typing the unit mapping

- **Did:** Added `type ApiUnit = 'fahrenheit' | 'celsius'` in `types/Units.ts`. `UNITS_VALUES` is annotated as `Record<Unit, ApiUnit>`, so a misspelled value or a missing key is now a compile error. Format is clean; the only error left is `weatherData` unused in `App`.
- **Options considered:** 1) `as const` alone; 2) an annotation `Record<Unit, ApiUnit>`; 3) `satisfies Record<Unit, ApiUnit>`. Criteria: does it catch a typo like `'farenheit'`; does it catch a missing key when `UNITS` grows; readability. Reading: TS Handbook → Utility Types (`Record`); TS 4.9 → `satisfies`. Coach's correction: `as const` narrows values but does not validate them, so a target type is needed.
- **Decision & justification:** 2 (annotation). Declined by student — no reason given yet. Justification still owed.
- **Concepts explained:** Narrowing (`as const`) is not the same as validating against a type. `Record<K, V>` enforces every key and every value type.
- **TODO:**
  - `ApiUnit` lives in `types/Units.ts`, next to the UI type; check this against the earlier "API vocabulary belongs to the API layer" reasoning.
  - Display `weatherData`.

## 2026-12-14 — Typing the unit mapping: justification and `ApiUnit` location

- **Did:** Moved `ApiUnit` from `types/Units.ts` into `api/openMeteo.ts` as a module-local type (not exported). `pnpm format` fails on that line because it uses double quotes.
- **Options considered:** Keep `ApiUnit` in `types/` or keep it in the API module (see the previous entry's TODO).
- **Decision & justification:** Annotation `Record<Unit, ApiUnit>` (resolves the reason still owed in the previous entry) — "type larni tekshirish uchun" (to check the types). `ApiUnit` moved into `openMeteo.ts`, because only the API layer uses it.
- **Concepts explained:** A type that is used in only one module can stay local and unexported.
- **TODO:** Run `pnpm format:fix`. Display `weatherData`. The reason for the "mapping lives in `api/`" choice is still owed.

## 2026-12-14 — WeatherCard plan

- **Did:** Planning only. Reviewed what TASK says about the result (lines 9, 63, 71–72, 76, 90, 127): show current weather in a results area, and the result must be saveable later. TASK does not fix the exact fields.
- **Options considered:** Fields to show; props shape (the whole `WeatherResponse` vs separate values); when the card shows (loading / error / nothing searched yet).
- **Decision & justification:** Show the city name, temperature, unit symbol (°F/°C) and weather code. `WeatherCard` takes separate props (`city`, `temperature`, unit symbol, `code`). Show loading text while loading and "no data" text when there is nothing to show. Declined by student — no reason given for separate props vs the whole response object. Justification still owed.
- **Concepts explained:** —
- **TODO:**
  - Map each prop to its source field.
  - Decide what shows on error.
  - Decide what shows when a new search fails or is loading while old `weatherData` is still in state.
  - Prop naming convention (camelCase).

## 2026-12-14 — WeatherCard component

- **Did:** Added `components/WeatherCard.tsx`, a stateless component with props `city`, `temperature`, `temperatureUnit` and `weatherCode` (camelCase now). It renders the city as `<h2>`, the temperature with its unit, and the raw weather code. It is not rendered in `App` yet. Prop sources agreed with the student:
  - `geocodingData.name`
  - `weatherData.current.temperature_2m`
  - `weatherData.current_units.temperature_2m`, so no second mapping is needed because the API returns the symbol
  - `weatherData.current.weather_code`

  Format check fails on 2 files.

- **Options considered:** Stale data when a new search fails or loads: A) the hook clears `weatherData`; B) `App` hides the card; C) keep the old card. Criteria: a card must not contradict the error; whether the hook or the UI owns the fix; the future Save button; reuse of `useWeather` for refetch.
- **Decision & justification:** C ruled out by the student ("bunday shahar topilmadi degan xabar chiqishi kerak" — a "city not found" message should appear, not the old card). A vs B: Unresolved — asked, no answer yet.
- **Concepts explained:** Nested JSON paths (`current` vs `current_units`); IntelliSense on the `WeatherResponse` type.
- **TODO:** Decide A vs B (this blocks rendering the card in `App`). Run `pnpm format:fix`.

## 2026-12-14 — Stale weather data: the hook clears it

- **Did:** Decision only. This resolves the A vs B question left Unresolved in the previous entry.
- **Options considered:** A) `useWeather` clears `weatherData` on a new search or when there are no coordinates; B) `App` hides the card while loading or on error. (C was ruled out earlier.) Criteria: a card must not contradict the error; whether the hook or the UI owns the fix; the future Save button; reuse of `useWeather` for refetch.
- **Decision & justification:** A — "refetchda ham eski ma'lumot qolmasin" (so stale data is not left behind on refetch either).
- **Concepts explained:** Fixing the state at its source vs. hiding it at every place it is rendered.
- **TODO:** Find every code path in `useWeather` where `weatherData` must become `null`. Check whether `useGeocoding` has the same stale-data problem. Then render `WeatherCard` in `App`.

## 2026-12-14 — `useWeather` clears stale data on a new request

- **Did:** Added `setWeatherData(null)` inside the async function, next to `setWeatherError(null)`, so a new request (new city or new units) clears the old result. First attempts put a `setState` in the effect body before the early return; lint (`react(set-state-in-effect)`) rejects that. The coach had suggested that placement and corrected it. Checks: tsc clean, lint clean (warnings only), format clean, tests green. `App` renders `WeatherCard` with `city={geocodingData?.name}`, and `city` was made optional (`city?`) to silence TS.
- **Options considered:** —
- **Decision & justification:** No new decision (implements A from the earlier entry).
- **Concepts explained:** A synchronous `setState` in the effect body causes cascading renders. A `setState` inside the async work is allowed. Lint suggests deriving the value during render instead.
- **TODO:** Handle the no-coordinates path ("Asdfgh" → geocoding `null` → the effect returns early, so `weatherData` keeps the old city) by deriving during render. Make `city` required again.

## 2026-12-14 — Hiding stale weather when there are no coordinates

- **Did:** Decision only. Next: render `WeatherCard` only when both `geocodingData` and `weatherData` exist, and make `city` a required prop again.
- **Options considered:** 1) the hook derives `weatherData` as `null` in its return when the coordinates are `undefined`; 2) the `App` render condition requires both `geocodingData` and `weatherData`. Criteria: lint forbids a synchronous `setState` in the effect body, so the value is derived during render; whether TS can then narrow `geocodingData.name` to `string`.
- **Decision & justification:** 2 — "city? ham kerak bo'lmaydi" (the optional `city?` is no longer needed).
- **Concepts explained:** Deriving during render instead of syncing state in an effect. `&&` narrowing lets TS treat `geocodingData` as non-null inside the condition.
- **TODO:** Implement it. Then address the `max-lines-per-function` warning on `App`, and commit.

## 2026-12-14 — Card rendering and `useGeocoding` stale data

- **Did:**
  - `App` renders `WeatherCard` only when both `geocodingData` and `weatherData` exist, and passes `geocodingData.name` (no `?.`).
  - `WeatherCard` has a required `city: string` again.
  - `useGeocoding` now calls `setGeocodingData(null)` at the start of each request, so a failed search (for example a network error) no longer leaves the previous city's coordinates behind.

  Checks: tsc clean, lint has warnings only, format clean, tests green.

- **Options considered:** —
- **Decision & justification:** No new decision (implements the earlier "derive in render" and "hook clears stale data" choices).
- **Concepts explained:** TS narrowing through `&&` in JSX. The same stale-data rule applies to every fetching hook.
- **TODO:**
  - Manual browser check (London → Asdfgh → switch units).
  - `setGeocodingData(null)` in the empty-results branch is now redundant.
  - Lint warnings: `no-useless-return` and `max-lines-per-function` on `App`.
  - Commit.

## 2026-12-14 — Search flow verified in the browser

- **Did:** The student ran `pnpm dev` and checked three scenarios:
  - London (imperial) → 34.5 °F;
  - "Asdfgh" → only the "not found" error, with no card;
  - London (metric) → 1.4 °C.

  34.5 °F ≈ 1.4 °C, which confirms the same reading in both units. This completes Feature 3: fetch on submit in the selected units, loading, readable error, result display.

- **Options considered:** —
- **Decision & justification:** No new decision.
- **Concepts explained:** Manual verification with concrete inputs and expected outputs.
- **TODO:** Commit the work. Lint warnings: `no-useless-return` and `max-lines-per-function` on `App`. Human-readable HTTP error messages. Next feature: saved locations (`useState` vs `useReducer` decision).

## 2026-12-14 — Concept check: where `setState` belongs

- **Did:** Concept discussion, no code change. The coach corrected an earlier claim: an async function runs synchronously until its first `await`, so `setWeatherData(null)` inside it is not actually "later". The `set-state-in-effect` lint rule is a heuristic that flags `setState` written directly in the effect body.
- **Options considered:** `setState` in an event handler vs in the effect body vs in the async work started by the effect.
- **Decision & justification:** Explained back by the student: "Event handlerda, chunki o'zgarishni click o'zi keltirib chiqaradi" (in the event handler, because the click itself causes the change).
- **Concepts explained:** Cascading renders (render → effect `setState` → render again); derive during render; event handlers as the first choice for updates caused by the user; why clearing stays inside the hook here (the state lives in the hook, and refetch has no click of its own).
- **TODO:** Commit.

## 2026-12-14 — `no-useless-return` in the hooks' catch blocks

- **Did:** In both hooks the abort check is now a separate guard: `const isAbortError = …; if (isAbortError) return;`, followed by the `Error` / unknown branches. The `return` now skips real code, so the warning is gone. Checks: tsc clean, lint has only `max-lines-per-function` on `App`, format clean, tests green.
- **Options considered:** 1) remove the `return` and leave an empty block; 2) invert the condition; 3) an early-return guard followed by the other cases. Criterion: readability; apply the same choice in both hooks.
- **Decision & justification:** 3, with a named `isAbortError` variable. No reason given beyond the coach's "which is clearest to you" prompt. Declined by student — justification still owed.
- **Concepts explained:** A `return` at the end of the last executed branch does nothing; `finally` runs regardless.
- **TODO:** The `isAbortError` check is duplicated in both hooks (a possible small util later). `max-lines-per-function` on `App`. Commit.
