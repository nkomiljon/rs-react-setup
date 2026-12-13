import { useState, type FormEvent } from 'react';
import { SearchBar } from './components/SearchBar';
import type { Unit } from './types/Units';
/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Weather Dashboard here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */
export function App() {
  const [city, setCity] = useState('');
  const [units, setUnits] = useState<Unit>('imperial');

  const handleCityChange = (currentCity: string) => {
    setCity(currentCity);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  const handleUnitsChange = (unit: Unit) => {
    setUnits(unit);
  };
  return (
    <main>
      <SearchBar
        value={city}
        unitValue={units}
        onCityChange={handleCityChange}
        onUnitsChange={handleUnitsChange}
        onSubmit={handleSubmit}
      />
    </main>
  );
}
