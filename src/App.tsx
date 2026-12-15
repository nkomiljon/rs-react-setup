import { CrashTestButton } from './components/CrashTestButton';
import { Main } from './components/Main';
/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Weather Dashboard here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */
export function App() {
  return (
    <div>
      <header className="app-header">
        <h1>🌦️ Weather</h1>
        <p>Search a city, check the weather, save it for later.</p>
      </header>
      <Main />
      <footer>
        <CrashTestButton />
      </footer>
    </div>
  );
}
