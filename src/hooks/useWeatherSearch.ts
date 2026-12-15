import { useEffect, useState } from 'react';
import type { SearchResult } from '../types/SearchResult';
import type { Status } from '../types/Status';
import {
  fetchGeocodingData,
  fetchWeatherData,
  isAbortError,
  toErrorMessage,
} from '../api/openMeteo';
import type { Units } from '../types/Units';

export interface SearchRequest {
  id: number;
  query: string;
  unit: Units;
}

export interface SearchState {
  status: Status;
  result?: SearchResult;
  error?: string;
}

export const useWeatherSearch = (request: SearchRequest | null) => {
  const [state, setState] = useState<SearchState>({ status: 'idle' });
  const requestId = request?.id;
  const query = request?.query;
  const unit = request?.unit;

  useEffect(() => {
    if (requestId === undefined || query === undefined || unit === undefined) return;
    const controller = new AbortController();
    const { signal } = controller;

    (async () => {
      setState((prev) => ({ status: 'loading', result: prev.result }));
      try {
        const place = await fetchGeocodingData(query, signal);
        const weather = await fetchWeatherData(
          {
            latitude: place.latitude,
            longitude: place.longitude,
            unit: unit,
          },
          signal,
        );
        if (!signal.aborted) setState({ status: 'success', result: { ...place, weather } });
      } catch (err) {
        if (signal.aborted || isAbortError(err)) return;
        setState({ status: 'error', error: toErrorMessage(err) });
      }
    })();

    return () => controller.abort();
  }, [requestId, query, unit]);

  return state;
};
