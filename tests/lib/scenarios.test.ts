import { describe, expect, it } from "vitest";

import {
  SCENARIOS,
  findScenario,
  getStageState,
  isActionRequired,
  isInvoiceIssued,
  resolveScenario,
} from "../../src/lib/scenarios";

describe("resolveScenario", () => {
  it.each(["", "?scenario=", "?scenario=bogus", "?other=paid"])("falls back to invoiced for %j", (search) => {
    expect(resolveScenario(search).id).toBe("invoiced");
  });

  it("reads a known scenario from the query", () => {
    const scenario = resolveScenario("?scenario=paid");

    expect(scenario).toMatchObject({ stage: "fulfilling", payment: "paid" });
  });
});

describe("default scenario", () => {
  it("is the invoice issued and awaiting payment", () => {
    expect(findScenario("invoiced")).toMatchObject({ stage: "offer_ready", payment: "awaiting", showMatches: true });
  });
});

describe("getStageState", () => {
  it("marks passed, current and upcoming stages", () => {
    expect(getStageState("matching", "offer_ready")).toBe("done");
    expect(getStageState("offer_ready", "offer_ready")).toBe("current");
    expect(getStageState("shipped", "offer_ready")).toBe("upcoming");
  });
});

describe("buyer action and invoice", () => {
  it.each([
    ["received", false, false],
    ["matching", false, false],
    ["invoiced", true, true],
    ["verifying", true, false],
    ["paid", true, false],
  ] as const)("%s: invoice issued %s, action required %s", (id, invoiceIssued, actionRequired) => {
    const scenario = findScenario(id);

    expect(isInvoiceIssued(scenario)).toBe(invoiceIssued);
    expect(isActionRequired(scenario)).toBe(actionRequired);
  });

  it("hides matches only before matching starts", () => {
    const hidden = SCENARIOS.filter((scenario) => !scenario.showMatches).map((scenario) => scenario.id);

    expect(hidden).toEqual(["received"]);
  });
});
