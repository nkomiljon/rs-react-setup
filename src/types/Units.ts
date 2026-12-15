export const UNITS = ['imperial', 'metric'] as const;
export type Units = (typeof UNITS)[number];
