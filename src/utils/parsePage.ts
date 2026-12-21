export const parsePage = (page: string | null): number => {
  const raw = Number(page);
  return Number.isInteger(raw) && raw > 0 ? raw : 1;
};
