import { useCallback, useEffect, useState } from 'react';

type SetValue<T> = (value: T | ((prevValue: T) => T)) => void;

const readValue = <T>(key: string, initialValue: T) => {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return initialValue;

    const parsed = JSON.parse(raw);
    return parsed as T;
  } catch {
    return initialValue;
  }
};
const isUpdater = <T>(value: T | ((prevValue: T) => T)): value is (prevValue: T) => T =>
  typeof value === 'function';

export const useLocalStorage = <T>(key: string, initialValue: T): [T, SetValue<T>] => {
  const [state, setState] = useState<{ key: string; value: T }>(() => ({
    key,
    value: readValue(key, initialValue),
  }));

  let value = state.value;
  if (state.key !== key) {
    value = readValue(key, initialValue);
    setState({ key, value });
  }

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      throw new Error(`Failed to read config file "${key}"`, { cause: error });
    }
  }, [key, value]);

  const setValue: SetValue<T> = useCallback(
    (next) =>
      setState((prev) => ({
        key: prev.key,
        value: isUpdater(next) ? next(prev.value) : next,
      })),
    [],
  );

  return [value, setValue];
};
