import { describe, expect, it } from "vitest";

import rawOrder from "../../src/data/order.json";
import { OrderDataError, order, parseOrder, selectMatchedItems, sumMatchedKopecks } from "../../src/lib/order";

function cloneOrder(): Record<string, any> {
  return structuredClone(rawOrder);
}

describe("training order", () => {
  it("has 9 of 10 lines matched with total 131 786 ₽", () => {
    expect(order.items).toHaveLength(10);
    expect(selectMatchedItems(order.items)).toHaveLength(9);
    expect(sumMatchedKopecks(order.items)).toBe(13178600);
  });

  it("keeps line 10 pending without prices", () => {
    expect(order.items[9]).toEqual({
      id: 10,
      clientName: "Тройник DN160/110 45°",
      quantity: 4,
      unit: "шт.",
      status: "pending",
    });
  });
});

describe("parseOrder", () => {
  it("rejects a line total that does not match quantity × price", () => {
    const corrupted = cloneOrder();
    corrupted.items[0].lineTotalKopecks += 1;

    expect(() => parseOrder(corrupted)).toThrow(OrderDataError);
    expect(() => parseOrder(corrupted)).toThrow(/Item #1: line total/);
  });

  it("rejects fractional kopecks", () => {
    const corrupted = cloneOrder();
    corrupted.items[1].unitPriceKopecks = 905.5;

    expect(() => parseOrder(corrupted)).toThrow(/Item #2: "unitPriceKopecks"/);
  });

  it("rejects a declared total that differs from matched lines", () => {
    const corrupted = cloneOrder();
    corrupted.totalKopecks = 13178500;

    expect(() => parseOrder(corrupted)).toThrow(/declared total/);
  });

  it("rejects an unknown line status", () => {
    const corrupted = cloneOrder();
    corrupted.items[9].status = "lost";

    expect(() => parseOrder(corrupted)).toThrow(/Item #10: unknown status "lost"/);
  });
});
