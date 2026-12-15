import type { SearchState } from '../hooks/useWeatherSearch';
import type { Units } from '../types/Units';
import { WeatherSummary } from './WeatherSummary';

interface WeatherCardProps {
  search: SearchState;
  units: Units;
  isSaved: boolean;
  onSave: () => void;
  onRetry: () => void;
}

export const WeatherCard = ({ search, units, isSaved, onSave, onRetry }: WeatherCardProps) => {
  const { status, result, error } = search;

  if (status === 'idle') {
    return <p className="hint">Search for a city to see its current weather.</p>;
  }

  if (status === 'loading') {
    return (
      <output className="card status-card" aria-live="polite">
        <span className="spinner" aria-hidden="true" /> Loading weather…
      </output>
    );
  }

  if (status === 'error') {
    return (
      <div className="card status-card status-card--error" role="alert">
        <p>{error}</p>
        <button type="button" className="btn" onClick={onRetry}>
          Try again
        </button>
      </div>
    );
  }

  if (!result) return null;

  return (
    <article className="card result-card" aria-label={`Weather in ${result.name}`}>
      <h2>{result.name}</h2>
      <WeatherSummary weather={result.weather} units={units} size="large" />
      <button type="button" className="btn btn-primary" onClick={onSave} disabled={isSaved}>
        {isSaved ? '✓ Saved' : '+ Save location'}
      </button>
    </article>
  );
};
