import { useState, type FormEvent } from 'react';
import { SearchBar } from './components/SearchBar';
import type { Unit } from './types/Units';
import { useGeocoding } from './hooks/useGeocoding';
import { useWeather } from './hooks/useWeather';
import { WeatherCard } from './components/WeatherCard';
/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Weather Dashboard here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */
export function App() {
  const [searchBarValue, setSearchBarValue] = useState('');
  const [city, setCity] = useState('');
  const [unitValue, setUnitValue] = useState<Unit>('imperial');
  const [unit, setUnit] = useState<Unit>('imperial');

  const { geocodingData, geocodingError, geocodingLoading } = useGeocoding(city);
  const { weatherData, weatherError, weatherLoading } = useWeather(
    geocodingData?.longitude,
    geocodingData?.latitude,
    unit,
  );

  const handleCityChange = (currentCity: string) => {
    setSearchBarValue(currentCity);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setCity(searchBarValue);
    setUnit(unitValue);
  };

  const handleUnitsChange = (selectedUnit: Unit) => {
    setUnitValue(selectedUnit);
  };
  return (
    <main>
      <SearchBar
        value={searchBarValue}
        unitValue={unitValue}
        onCityChange={handleCityChange}
        onUnitsChange={handleUnitsChange}
        onSubmit={handleSubmit}
      />

      {geocodingLoading || weatherLoading ? <output>Loading...</output> : null}
      {geocodingError && <p role="alert">Error: {geocodingError}</p>}
      {weatherError && <p role="alert">Error: {weatherError}</p>}

      {geocodingData && weatherData && (
        <WeatherCard
          city={geocodingData.name}
          temperature={weatherData.current.temperature_2m}
          temperatureUnit={weatherData.current_units.temperature_2m}
          weatherCode={weatherData.current.weather_code}
        />
      )}
    </main>
  );
}
