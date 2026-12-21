export type StageId = "received" | "matching" | "offer_ready" | "fulfilling" | "shipped";

export type PaymentId = "not_invoiced" | "awaiting" | "verifying" | "paid";

export type StageState = "done" | "current" | "upcoming";

export type ScenarioId = "received" | "matching" | "invoiced" | "verifying" | "paid";

export interface Scenario {
  id: ScenarioId;
  /** Short name shown in the demo switcher. */
  label: string;
  stage: StageId;
  payment: PaymentId;
  /** Whether supplier offers and prices are already visible to the buyer. */
  showMatches: boolean;
}

/** Processing stages in order, with buyer-facing names. */
export const STAGES: readonly { id: StageId; label: string }[] = [
  { id: "received", label: "Заявка получена" },
  { id: "matching", label: "Подбор товаров" },
  { id: "offer_ready", label: "Предложение и счёт готовы" },
  { id: "fulfilling", label: "Комплектация и отгрузка" },
  { id: "shipped", label: "Отгружено" },
];

export const PAYMENT_LABELS: Readonly<Record<PaymentId, string>> = {
  not_invoiced: "Счёт ещё не выставлен",
  awaiting: "Ожидает оплаты",
  verifying: "Оплата проверяется",
  paid: "Оплачено",
};

export const SCENARIOS: readonly Scenario[] = [
  { id: "received", label: "Заявка получена", stage: "received", payment: "not_invoiced", showMatches: false },
  { id: "matching", label: "Идёт подбор", stage: "matching", payment: "not_invoiced", showMatches: true },
  { id: "invoiced", label: "Счёт выставлен", stage: "offer_ready", payment: "awaiting", showMatches: true },
  { id: "verifying", label: "Оплата проверяется", stage: "offer_ready", payment: "verifying", showMatches: true },
  { id: "paid", label: "Оплачено, отгрузка", stage: "fulfilling", payment: "paid", showMatches: true },
];

export const DEFAULT_SCENARIO_ID: ScenarioId = "invoiced";

export const SCENARIO_QUERY_KEY = "scenario";

/** Returns the scenario named in a URL query string, or the default one if it is missing or unknown. */
export function resolveScenario(search: string): Scenario {
  const requestedId = new URLSearchParams(search).get(SCENARIO_QUERY_KEY);
  const found = SCENARIOS.find((scenario) => scenario.id === requestedId);

  return found ?? findScenario(DEFAULT_SCENARIO_ID);
}

/** Returns the scenario with the given id. */
export function findScenario(id: ScenarioId): Scenario {
  const found = SCENARIOS.find((scenario) => scenario.id === id);

  if (!found) {
    throw new Error(`Unknown scenario: ${id}`);
  }

  return found;
}

/** Tells whether a stage is already passed, current or still ahead. */
export function getStageState(stage: StageId, current: StageId): StageState {
  const stageIndex = STAGES.findIndex((entry) => entry.id === stage);
  const currentIndex = STAGES.findIndex((entry) => entry.id === current);

  if (stageIndex < currentIndex) {
    return "done";
  }

  return stageIndex === currentIndex ? "current" : "upcoming";
}

/** Whether the invoice has been issued and can be downloaded. */
export function isInvoiceIssued(scenario: Scenario): boolean {
  return scenario.payment !== "not_invoiced";
}

/** Whether the buyer has to do something now: only paying an issued invoice. */
export function isActionRequired(scenario: Scenario): boolean {
  return scenario.payment === "awaiting";
}
