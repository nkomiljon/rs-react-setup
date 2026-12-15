import { useEffect, useState } from 'react';
import { fetchWeatherData } from '../api/openMeteo';
import type { Units } from '../types/Units';
import type { Weather } from '../types/SavedLocation';

export const useWeather = (
  longitude: number | undefined,
  latitude: number | undefined,
  unit: Units,
) => {
  const [weatherData, setWeatherData] = useState<Weather | null>(null);
  const [weatherError, setWeatherError] = useState<string | null>(null);
  const [weatherLoading, setWeatherLoading] = useState(false);

  useEffect(() => {
    const abortController = new AbortController();

    if (longitude === undefined || latitude === undefined) return;

    const weather = async () => {
      setWeatherLoading(true);
      setWeatherError(null);
      setWeatherData(null);
      try {
        const data = await fetchWeatherData({ longitude, latitude, unit }, abortController.signal);
        setWeatherData(data);
      } catch (error) {
        const isAbortError = error instanceof DOMException && error.name === 'AbortError';
        if (isAbortError) return;

        if (error instanceof Error) {
          setWeatherError(error.message);
        } else {
          setWeatherError('An unknown error occurred.');
        }
      } finally {
        if (!abortController.signal.aborted) {
          setWeatherLoading(false);
        }
      }
    };
    weather();

    return () => abortController.abort();
  }, [longitude, latitude, unit]);

  return { weatherData, weatherError, weatherLoading };
};
