/**
 * DEV performance mode: облегчённый режим в разработке (без изменения prod).
 * Включено когда NODE_ENV === 'development'.
 * Опционально: NEXT_PUBLIC_DEV_PERF_MODE=0 отключает облегчение даже в dev.
 */
export const isDevPerf =
  typeof process !== "undefined" &&
  process.env.NODE_ENV === "development" &&
  process.env.NEXT_PUBLIC_DEV_PERF_MODE !== "0";
