/**
 * Розрахунок ціни та терміну конфігуратора послуг з конфигу.
 */

import type {
  ServiceCategoryConfig,
  ServiceFormatConfig,
  ServiceOption,
  TimeRange,
} from "@/data/servicesConfig";

export interface ConfiguratorResult {
  priceEUR: number;
  timeMin: number;
  timeMax: number;
  timeLabel: string;
}

function addTime(a: TimeRange, b: TimeRange): TimeRange {
  return { min: a.min + b.min, max: a.max + b.max };
}

/** Ефективний конфіг для розрахунку: або категорія (з опціями), або формат */
export type EffectiveConfig =
  | { type: "category"; config: ServiceCategoryConfig }
  | { type: "format"; categoryId: string; format: ServiceFormatConfig };

/**
 * Чи опція зараз доступна (не disabled) з урахуванням залежностей та вибраних опцій.
 */
export function isOptionAvailable(
  option: ServiceOption,
  selectedIds: Set<string>,
  allOptions: ServiceOption[]
): { available: boolean; reason?: string } {
  if (option.dependsOn?.length) {
    const missing = option.dependsOn.filter((id) => !selectedIds.has(id));
    if (missing.length) {
      const labels = missing
        .map((id) => allOptions.find((o) => o.id === id)?.label)
        .filter(Boolean);
      return {
        available: false,
        reason: labels.length
          ? `Доступно після: ${labels.join(", ")}`
          : "Потрібні інші опції",
      };
    }
  }
  if (option.requiresAny?.length) {
    const hasAny = option.requiresAny.some((id) => selectedIds.has(id));
    if (!hasAny) {
      const labels = option.requiresAny
        .map((id) => allOptions.find((o) => o.id === id)?.label)
        .filter(Boolean);
      return {
        available: false,
        reason: labels.length
          ? `Потрібна хоча б одна: ${labels.join(", ")}`
          : "Потрібна одна з опцій",
      };
    }
  }
  return { available: true };
}

/**
 * При виборі опції з excludes — зняти вибрані опції з excludes.
 */
export function applyExcludesOnSelect(
  optionId: string,
  selectedIds: Set<string>,
  allOptions: ServiceOption[]
): Set<string> {
  const option = allOptions.find((o) => o.id === optionId);
  if (!option?.excludes?.length) return selectedIds;
  const next = new Set(selectedIds);
  option.excludes.forEach((id) => next.delete(id));
  return next;
}

export function calculateResult(
  category: ServiceCategoryConfig,
  selectedOptionIds: Set<string>,
  urgent: boolean
): ConfiguratorResult {
  return calculateResultEffective(
    { type: "category", config: category },
    selectedOptionIds,
    urgent
  );
}

/**
 * Розрахунок з ефективним конфігом (категорія або формат) та опційною кількістю сторінок.
 */
export function calculateResultEffective(
  effective: EffectiveConfig,
  selectedOptionIds: Set<string>,
  urgent: boolean,
  pageCount?: number
): ConfiguratorResult {
  const isFormat = effective.type === "format";
  const basePrice = isFormat ? effective.format.basePrice : effective.config.basePrice;
  let baseTime: TimeRange = isFormat
    ? { ...effective.format.baseTime }
    : { ...effective.config.baseTime };
  const urgency = isFormat ? effective.format.urgency : effective.config.urgency;
  const options = isFormat ? effective.format.options : effective.config.options;

  const mult = urgent ? urgency.priceMultiplier : 1;
  const timeFactor = urgent ? urgency.timeFactor : 1;

  let price = basePrice;

  // Додаткові сторінки (багатосторінковий формат)
  if (isFormat && effective.format.basePagesIncluded != null && effective.format.pagePrice != null && pageCount != null) {
    const included = effective.format.basePagesIncluded;
    const extra = Math.max(0, pageCount - included);
    price += extra * effective.format.pagePrice;
    if (effective.format.pageTimeAdd) {
      baseTime = addTime(baseTime, {
        min: extra * effective.format.pageTimeAdd.min,
        max: extra * effective.format.pageTimeAdd.max,
      });
    }
  }

  let time: TimeRange = { ...baseTime };

  selectedOptionIds.forEach((id) => {
    const opt = options.find((o) => o.id === id);
    if (opt) {
      price += opt.price;
      time = addTime(time, opt.time);
    }
  });

  const priceEUR = Math.round(price * mult);

  let timeMin = Math.ceil(time.min * timeFactor);
  let timeMax = Math.ceil(time.max * timeFactor);

  if (urgent) {
    const hasComplexity = [...selectedOptionIds].some((id) => {
      const o = options.find((op) => op.id === id);
      return o?.complexityFlag;
    });
    const minDays = hasComplexity
      ? (urgency.minUrgentDaysWithComplexity ?? urgency.minUrgentDaysDefault)
      : urgency.minUrgentDaysDefault;
    timeMin = Math.max(timeMin, minDays);
    timeMax = Math.max(timeMax, timeMin);
  }

  const timeLabel =
    timeMin === timeMax ? `${timeMin} днів` : `${timeMin}–${timeMax} днів`;

  return { priceEUR, timeMin, timeMax, timeLabel };
}
