import type { Weather } from './SavedLocation';

export interface SearchResult {
  name: string;
  latitude: number;
  longitude: number;
  weather: Weather;
}
