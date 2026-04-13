export const currencies = {
  USD: { symbol: "$", rate: 1 },
  EUR: { symbol: "€", rate: 0.92 },
  INR: { symbol: "₹", rate: 83 },
  GBP: { symbol: "£", rate: 0.78 },
} as const;

export type CurrencyCode = keyof typeof currencies;

export function formatPrice(usd: number, code: CurrencyCode = "USD") {
  const c = currencies[code];
  const value = usd * c.rate;
  return `${c.symbol} ${value.toLocaleString(undefined, { maximumFractionDigits: 0 })}`;
}
