import type { Dispatch } from 'react';
import type { SavedLocation } from '../types/SavedLocation';
import type { SavedLocationsAction } from '../reducers/savedLocationsReducer';
import { WeatherSummary } from './WeatherSummary';

interface SavedLocationItemProps {
  location: SavedLocation;
  dispatch: Dispatch<SavedLocationsAction>;
}

export const SavedLocationItem = ({ location, dispatch }: SavedLocationItemProps) => {
  const { id, name, units, weather, status, error } = location;
  const isLoading = status === 'loading';
  return (
    <li className={`saved-item saved-item--${status}`} aria-busy={isLoading}>
      <div className="saved-item__header">
        <h3>{name}</h3>
        <span className="units-badge">{units === 'metric' ? '°C' : '°F'}</span>
      </div>

      {weather ? (
        <WeatherSummary weather={weather} units={units} />
      ) : (
        <p className="hint">No weather loaded yet.</p>
      )}

      {isLoading && (
        <output className="saved-item__status">
          <span className="spinner spinner--small" aria-hidden="true" /> Refreshing…
        </output>
      )}
      {status === 'error' && error && (
        <p className="saved-item__error" role="alert">
          {error}
        </p>
      )}

      <div className="saved-item__actions">
        <button
          type="button"
          className="btn"
          onClick={() => dispatch({ type: 'refetch', id })}
          disabled={isLoading}
          aria-label={`Refetch weather for ${name}`}
        >
          ↻ Refetch
        </button>
        <button
          type="button"
          className="btn btn-danger-outline"
          onClick={() => dispatch({ type: 'remove', id })}
          aria-label={`Remove ${name}`}
        >
          Remove
        </button>
      </div>
    </li>
  );
};
