import type { Status } from './Status';
import type { Units } from './Units';

export interface SavedLocation {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  units: Units;
  weather?: Weather;
  status: Status;
  error?: string;
}

export interface Weather {
  tempC: number;
  code: number;
  fetchedAt: number;
}
