export function pickAmbientHighlight(
  previousIndex: number | null,
  excludedIndex: number | null,
  randomValue = Math.random(),
) {
  const candidates = Array.from(
    { length: 64 },
    (_, index) => index,
  ).filter((index) => index !== previousIndex && index !== excludedIndex);
  return candidates[Math.min(candidates.length - 1, Math.floor(randomValue * candidates.length))];
}
