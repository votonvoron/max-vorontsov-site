import type { Locale } from "./locale";

export const RATES = {
  // Ручные дефолтные курсы (fallback, если Minfin недоступен)
  eurToUah: 50.9,
  eurToUsd: 1.2,
} as const;

export function currencyForLocale(locale: Locale): {
  code: "UAH" | "EUR" | "USD";
  symbol: "₴" | "€" | "$";
} {
  switch (locale) {
    case "uk":
      return { code: "UAH", symbol: "₴" };
    case "fi":
      return { code: "EUR", symbol: "€" };
    case "en":
      return { code: "USD", symbol: "$" };
    default:
      return { code: "EUR", symbol: "€" };
  }
}

export function convertFromEUR(
  amountEUR: number,
  locale: Locale,
  rates: { eurToUah: number; eurToUsd: number } = RATES
): number {
  switch (locale) {
    case "uk":
      return amountEUR * rates.eurToUah;
    case "fi":
      return amountEUR;
    case "en":
      return amountEUR * rates.eurToUsd;
    default:
      return amountEUR;
  }
}

const INTL_LOCALE: Record<Locale, string> = {
  uk: "uk-UA",
  fi: "fi-FI",
  en: "en-US",
};

export function formatMoney(value: number, locale: Locale): string {
  const { code } = currencyForLocale(locale);
  const intlLocale = INTL_LOCALE[locale];
  return new Intl.NumberFormat(intlLocale, {
    style: "currency",
    currency: code,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}
