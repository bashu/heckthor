import rawOrder from "../data/order.json";

export interface Payer {
  name: string;
  inn: string;
  kpp: string;
  address: string;
  email: string;
  note: string;
}

export interface Invoice {
  number: string;
  filename: string;
  url: string;
  note: string;
}

interface ItemBase {
  id: number;
  clientName: string;
  quantity: number;
  unit: string;
}

export interface MatchedItem extends ItemBase {
  status: "matched";
  supplierName: string;
  supplierSku: string;
  unitPriceKopecks: number;
  lineTotalKopecks: number;
  shippingEta: string | null;
}

export interface PendingItem extends ItemBase {
  status: "pending";
}

export type OrderItem = MatchedItem | PendingItem;

export interface Order {
  number: string;
  payer: Payer;
  invoice: Invoice;
  items: OrderItem[];
}

/** Raised when order data breaks an invariant the page relies on. */
export class OrderDataError extends Error {
  override name = "OrderDataError";
}

function readString(source: Record<string, unknown>, key: string, context: string): string {
  const value = source[key];

  if (typeof value !== "string" || value.trim() === "") {
    throw new OrderDataError(`${context}: "${key}" must be a non-empty string`);
  }

  return value;
}

function readWholeNumber(source: Record<string, unknown>, key: string, context: string): number {
  const value = source[key];

  if (!Number.isSafeInteger(value) || (value as number) < 0) {
    throw new OrderDataError(`${context}: "${key}" must be a non-negative whole number`);
  }

  return value as number;
}

function readObject(value: unknown, context: string): Record<string, unknown> {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    throw new OrderDataError(`${context} must be an object`);
  }

  return value as Record<string, unknown>;
}

function parseItem(value: unknown, index: number): OrderItem {
  const context = `Item #${index + 1}`;
  const source = readObject(value, context);
  const base: ItemBase = {
    id: readWholeNumber(source, "id", context),
    clientName: readString(source, "clientName", context),
    quantity: readWholeNumber(source, "quantity", context),
    unit: readString(source, "unit", context),
  };

  if (source.status === "pending") {
    return { ...base, status: "pending" };
  }

  if (source.status !== "matched") {
    throw new OrderDataError(`${context}: unknown status "${String(source.status)}"`);
  }

  const unitPriceKopecks = readWholeNumber(source, "unitPriceKopecks", context);
  const lineTotalKopecks = readWholeNumber(source, "lineTotalKopecks", context);

  if (base.quantity * unitPriceKopecks !== lineTotalKopecks) {
    throw new OrderDataError(`${context}: line total does not equal quantity × unit price`);
  }

  const shippingEta = source.shippingEta;

  return {
    ...base,
    status: "matched",
    supplierName: readString(source, "supplierName", context),
    supplierSku: readString(source, "supplierSku", context),
    unitPriceKopecks,
    lineTotalKopecks,
    shippingEta: typeof shippingEta === "string" && shippingEta.trim() !== "" ? shippingEta : null,
  };
}

/** Returns only the lines that already have a supplier offer. */
export function selectMatchedItems(items: OrderItem[]): MatchedItem[] {
  return items.filter((item): item is MatchedItem => item.status === "matched");
}

/** Sums line totals of matched lines in whole kopecks. */
export function sumMatchedKopecks(items: OrderItem[]): number {
  return selectMatchedItems(items).reduce((total, item) => total + item.lineTotalKopecks, 0);
}

/**
 * Validates raw order data and returns a typed order.
 * Throws OrderDataError when amounts are not whole kopecks, a line total does not
 * match quantity × price, or the declared total differs from the sum of matched lines.
 */
export function parseOrder(value: unknown): Order {
  const source = readObject(value, "Order");
  const payer = readObject(source.payer, "Payer");
  const invoice = readObject(source.invoice, "Invoice");

  if (!Array.isArray(source.items) || source.items.length === 0) {
    throw new OrderDataError("Order: \"items\" must be a non-empty array");
  }

  const items = source.items.map(parseItem);
  const declaredTotal = readWholeNumber(source, "totalKopecks", "Order");

  if (sumMatchedKopecks(items) !== declaredTotal) {
    throw new OrderDataError("Order: declared total does not equal the sum of matched lines");
  }

  return {
    number: readString(source, "number", "Order"),
    payer: {
      name: readString(payer, "name", "Payer"),
      inn: readString(payer, "inn", "Payer"),
      kpp: readString(payer, "kpp", "Payer"),
      address: readString(payer, "address", "Payer"),
      email: readString(payer, "email", "Payer"),
      note: readString(payer, "note", "Payer"),
    },
    invoice: {
      number: readString(invoice, "number", "Invoice"),
      filename: readString(invoice, "filename", "Invoice"),
      url: readString(invoice, "url", "Invoice"),
      note: readString(invoice, "note", "Invoice"),
    },
    items,
  };
}

/** The training order shipped with the page, validated at load time. */
export const order: Order = parseOrder(rawOrder);
