import type { GeocodingResponse } from '../types/Geocoding';
import type { Place } from '../types/Pleace';
import type { Weather } from '../types/SavedLocation';
import type { Units } from '../types/Units';
import type { WeatherResponse } from '../types/Weather';
import type { WeatherData } from '../types/WeatherData';

type ApiUnit = 'fahrenheit' | 'celsius';

export class UserFacingError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'UserFacingError';
  }
}

const GEO_CODING_API_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const WEATHER_API_URL = 'https://api.open-meteo.com/v1/forecast';
const UNITS_VALUES: Record<Units, ApiUnit> = {
  imperial: 'fahrenheit',
  metric: 'celsius',
};

export const fetchGeocodingData = async (
  city: string,
  signal: AbortSignal,
  count?: number,
): Promise<Place> => {
  const params = new URLSearchParams({ name: city });
  if (count !== undefined) {
    params.set('count', count.toString());
  }

  const response = await fetch(`${GEO_CODING_API_URL}?${params.toString()}`, {
    signal,
  });
  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
  const geocodingData: GeocodingResponse = await response.json();
  const data = geocodingData.results?.[0];

  if (!data) {
    throw new UserFacingError(
      `No city named "${city}" was found. Check the spelling and try again.`,
    );
  }

  return {
    name: data.name,
    latitude: data?.latitude,
    longitude: data?.longitude,
  };
};

export const fetchWeatherData = async (
  weatherData: WeatherData,
  signal: AbortSignal,
): Promise<Weather> => {
  const params = new URLSearchParams({
    longitude: weatherData.longitude.toString(),
    latitude: weatherData.latitude.toString(),
    current: 'temperature_2m,weather_code',
    temperature_unit: UNITS_VALUES[weatherData.unit],
  });

  const response = await fetch(`${WEATHER_API_URL}?${params.toString()}`, {
    signal,
  });

  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
  const data: WeatherResponse = await response.json();
  return {
    tempC: data.current.temperature_2m,
    code: data.current.weather_code,
    fetchedAt: Date.now(),
  };
};

export const isAbortError = (err: unknown): boolean =>
  err instanceof DOMException && err.name === 'AbortError';

export const toErrorMessage = (err: unknown): string => {
  if (err instanceof UserFacingError) return err.message;
  return 'Something went wrong while loading the weather. Please try again.';
};
