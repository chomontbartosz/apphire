import type { Candidate } from '../models/Candidate';

export const calculateOverallFit = (c: Candidate): number => {
  if (c.manualOverride !== null && c.manualOverride !== undefined) {
    return c.manualOverride;
  }

  const avg = (arr: number[]) =>
    arr.length === 0
      ? 0
      : arr.reduce((a, b) => a + b, 0) / arr.length;

  const must = avg(c.ratings.mustHave);
  const nice = avg(c.ratings.niceToHave);

  const weighted = must * 0.7 + nice * 0.3;

  return Math.round((weighted / 5) * 100);
};