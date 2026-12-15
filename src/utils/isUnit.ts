import { UNITS, type Units } from '../types/Units';

export const isUnit = (value: string): value is Units => {
  return (UNITS as readonly string[]).includes(value);
};
