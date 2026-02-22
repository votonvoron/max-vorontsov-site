/**
 * Дані компетенцій. Готова структура для i18n (UA/EN/FI).
 * Замінити масив competenciesUA на competenciesEN / competenciesFI при перемиканні мови.
 */
export interface CompetencyEntry {
  label: string;
  percent: number;
}

export const competenciesUA: CompetencyEntry[] = [
  { label: "Дизайн інтер'єрів", percent: 99 },
  { label: "Дизайн для оклейки авто", percent: 99 },
  { label: "Айдентика", percent: 90 },
  { label: "Графічний дизайн", percent: 87 },
  { label: "Створення сайтів і маркетинг", percent: 43 },
  { label: "Зовнішня реклама", percent: 64 },
];
