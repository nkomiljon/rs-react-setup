import type { SavedLocation, Weather } from '../types/SavedLocation';
import type { Units } from '../types/Units';

export type SavedLocationsAction =
  | {
      type: 'add';
      location: {
        name: string;
        latitude: number;
        longitude: number;
        units: Units;
        weather?: Weather;
      };
      id?: string;
    }
  | { type: 'remove'; id: string }
  | { type: 'refetch'; id: string }
  | { type: 'fetchSuccess'; id: string; weather: Weather }
  | { type: 'fetchError'; id: string; error: string };

export function sameCoordinates(
  a: { latitude: number; longitude: number },
  b: { latitude: number; longitude: number },
) {
  return Math.abs(a.latitude - b.latitude) < 1e-4 && Math.abs(a.longitude - b.longitude) < 1e-4;
}

function update(
  state: SavedLocation[],
  id: string,
  fn: (loc: SavedLocation) => SavedLocation,
): SavedLocation[] {
  let changed = false;
  const next = state.map((loc) => {
    if (loc.id !== id) return loc;
    const updated = fn(loc);
    if (updated !== loc) changed = true;
    return updated;
  });
  return changed ? next : state;
}

export const savedLocationsReducer = (
  state: SavedLocation[],
  action: SavedLocationsAction,
): SavedLocation[] => {
  switch (action.type) {
    case 'add': {
      const { location } = action;
      if (state.some((loc) => sameCoordinates(loc, location))) return state;
      const id = action.id ?? crypto.randomUUID();
      return [
        ...state,
        {
          id,
          ...location,
          status: location.weather ? 'success' : 'idle',
        },
      ];
    }
    case 'remove':
      return state.filter((loc) => loc.id !== action.id);

    case 'refetch':
      return update(state, action.id, (loc) =>
        loc.status === 'loading' ? { ...loc, status: 'loading', error: undefined } : loc,
      );

    case 'fetchSuccess':
      return update(state, action.id, (loc) =>
        loc.status === 'loading'
          ? {
              ...loc,
              status: 'success',
              weather: action.weather,
              error: undefined,
            }
          : loc,
      );

    case 'fetchError':
      return update(state, action.id, (loc) =>
        loc.status === 'loading' ? { ...loc, status: 'error', error: action.error } : loc,
      );
  }
};
