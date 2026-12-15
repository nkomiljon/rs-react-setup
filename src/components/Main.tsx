import { useState } from 'react';
import { useSavedLocations } from '../hooks/useSavedLocations';
import { useWeatherSearch } from '../hooks/useWeatherSearch';
import type { Units } from '../types/Units';
import { SavedLocationList } from './SavedLocationList';
import { SearchBar } from './SearchBar';
import { WeatherCard } from './WeatherCard';
import { sameCoordinates } from '../reducers/savedLocationsReducer';

export const Main = () => {
  const [request, setRequest] = useState<{
    id: number;
    query: string;
    unit: Units;
  } | null>(null);
  const [unitValue, setUnitValue] = useState<Units>('imperial');
  const search = useWeatherSearch(request);
  const [locations, dispatch] = useSavedLocations();

  const result = search.status === 'success' ? search.result : undefined;
  const isSaved = !!result && locations.some((loc) => sameCoordinates(loc, result));

  const handleSearch = (query: string) => {
    setRequest({ id: Date.now(), query, unit: unitValue });
  };

  const handleUnitsChange = (selectedUnit: Units) => {
    setUnitValue(selectedUnit);
  };

  const handleRetry = () => {
    if (request)
      setRequest({
        ...request,
        id: Date.now(),
      });
  };
  const handleSave = () => {
    if (!result) return;

    const { name, latitude, longitude, weather } = result;
    dispatch({
      type: 'add',
      location: {
        name,
        latitude,
        longitude,
        weather,
        units: unitValue,
      },
    });
  };

  return (
    <main>
      <SearchBar
        unitValue={unitValue}
        onUnitsChange={handleUnitsChange}
        onSearch={handleSearch}
        isLoading={search.status === 'loading'}
      />
      <WeatherCard
        search={search}
        units={unitValue}
        isSaved={isSaved}
        onSave={handleSave}
        onRetry={handleRetry}
      />
      <SavedLocationList locations={locations} dispatch={dispatch} />
    </main>
  );
};
