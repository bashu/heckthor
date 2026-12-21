import { describe, expect, it } from "vitest";

import { formatRubles } from "../../src/lib/money";

// Intl uses a no-break space (U+00A0) between digit groups and before the sign.
const NBSP = "\u00a0";

describe("formatRubles", () => {
  it.each([
    [13178600, `131${NBSP}786${NBSP}₽`],
    [862100, `8${NBSP}621${NBSP}₽`],
    [19000, `190${NBSP}₽`],
    [0, `0${NBSP}₽`],
  ])("formats %i kopecks without kopecks part", (kopecks, expected) => {
    expect(formatRubles(kopecks)).toBe(expected);
  });

  it("shows non-zero kopecks", () => {
    expect(formatRubles(123405)).toBe(`1${NBSP}234,05${NBSP}₽`);
  });

  it.each([1.5, Number.NaN])("rejects non-integer amount %s", (kopecks) => {
    expect(() => formatRubles(kopecks)).toThrow(/whole number of kopecks/);
  });
});
