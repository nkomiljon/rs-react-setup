import { UNITS, type Unit } from '../types/Units';

export const isUnit = (value: string): value is Unit => {
  return (UNITS as readonly string[]).includes(value);
};
