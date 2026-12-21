const KOPECKS_PER_RUBLE = 100;

const wholeRubles = new Intl.NumberFormat("ru-RU", {
  style: "currency",
  currency: "RUB",
  maximumFractionDigits: 0,
});

const rublesWithKopecks = new Intl.NumberFormat("ru-RU", {
  style: "currency",
  currency: "RUB",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/**
 * Formats an amount in kopecks as rubles, for example 13178600 → "131 786 ₽".
 * Kopecks are shown only when they are not zero.
 */
export function formatRubles(kopecks: number): string {
  if (!Number.isSafeInteger(kopecks)) {
    throw new TypeError(`Amount must be a whole number of kopecks, got ${kopecks}`);
  }

  if (kopecks % KOPECKS_PER_RUBLE === 0) {
    return wholeRubles.format(kopecks / KOPECKS_PER_RUBLE);
  }

  return rublesWithKopecks.format(kopecks / KOPECKS_PER_RUBLE);
}
