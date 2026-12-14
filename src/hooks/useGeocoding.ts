import { useEffect, useState } from 'react';
import { fetchGeocodingData } from '../api/openMeteo';
import type { Geocoding } from '../types/Geocoding';

export const useGeocoding = (city: string) => {
  const [geocodingData, setGeocodingData] = useState<Geocoding | null>(null);
  const [geocodingError, setGeocodingError] = useState<string | null>(null);
  const [geocodingLoading, setGeocodingLoading] = useState(false);

  useEffect(() => {
    const abortController = new AbortController();

    if (!city) return;

    const geocoding = async () => {
      setGeocodingLoading(true);
      setGeocodingError(null);
      setGeocodingData(null);
      try {
        const data = await fetchGeocodingData(city, abortController.signal);
        if (data.length === 0) {
          setGeocodingError('No results found for the specified city.');
          return;
        }
        setGeocodingData(data[0]);
      } catch (error) {
        const isAbortError = error instanceof DOMException && error.name === 'AbortError';
        if (isAbortError) return;

        if (error instanceof Error) {
          setGeocodingError(error.message);
        } else {
          setGeocodingError('An unknown error occurred.');
        }
      } finally {
        if (!abortController.signal.aborted) {
          setGeocodingLoading(false);
        }
      }
    };

    geocoding();

    return () => abortController.abort();
  }, [city]);

  return { geocodingError, geocodingLoading, geocodingData };
};
