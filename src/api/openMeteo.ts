import type { Geocoding, GeocodingResponse } from '../types/Geocoding';
import type { Unit } from '../types/Units';
import type { WeatherResponse } from '../types/Weather';
import type { WeatherData } from '../types/WeatherData';

type ApiUnit = 'fahrenheit' | 'celsius';

const GEO_CODING_API_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const WEATHER_API_URL = 'https://api.open-meteo.com/v1/forecast';
const UNITS_VALUES: Record<Unit, ApiUnit> = {
  imperial: 'fahrenheit',
  metric: 'celsius',
};

export const fetchGeocodingData = async (
  city: string,
  signal: AbortSignal,
  count?: number,
): Promise<Geocoding[]> => {
  const params = new URLSearchParams({ name: city });
  if (count !== undefined) {
    params.set('count', count.toString());
  }

  const response = await fetch(`${GEO_CODING_API_URL}?${params.toString()}`, {
    signal,
  });
  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
  const data: GeocodingResponse = await response.json();
  return data.results || [];
};

export const fetchWeatherData = async (
  weatherData: WeatherData,
  signal: AbortSignal,
): Promise<WeatherResponse> => {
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
  return data;
};
