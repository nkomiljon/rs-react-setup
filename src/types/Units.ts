export const UNITS = ['imperial', 'metric'] as const;
export type Unit = (typeof UNITS)[number];
