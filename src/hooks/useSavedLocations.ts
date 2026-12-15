import { useEffect, useReducer } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { savedLocationsReducer } from '../reducers/savedLocationsReducer';
import type { SavedLocation } from '../types/SavedLocation';

export const SAVED_LOCATIONS_KEY = 'saved-locations';
export const useSavedLocations = () => {
  const [persisted, setPersisted] = useLocalStorage<SavedLocation[]>(SAVED_LOCATIONS_KEY, []);
  const [locations, dispatch] = useReducer(savedLocationsReducer, persisted);

  useEffect(() => {
    setPersisted(locations);
  }, [locations, setPersisted]);

  return [locations, dispatch] as const;
};
