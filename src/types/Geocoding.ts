export interface Geocoding {
  name: string;
  country: string;
  latitude: number;
  longitude: number;
}

export interface GeocodingResponse {
  results?: Geocoding[];
  generationtime_ms: number;
}
