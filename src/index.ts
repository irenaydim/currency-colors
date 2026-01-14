import data from "./data/currencies";
import type { CurrencyCode, CurrencyColor, CurrencyColorMap } from "./types";

const currencies = data as CurrencyColorMap;

export function getCurrencyColor(
  code: CurrencyCode
): CurrencyColor | undefined {
  return currencies[code];
}

export function getAllCurrencyColors(): CurrencyColorMap {
  return currencies;
}

export function hasCurrency(code: string): boolean {
  return code.toUpperCase() in currencies;
}
