"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { Switch } from "./ui/switch";
import Button from "./ui/Button";
import {
  SERVICES_CONFIG,
  DEFAULT_EXCHANGE_RATE_UAH,
  getCategoryById,
  type ServiceCategoryConfig,
  type ServiceOption,
} from "@/data/servicesConfig";
import {
  calculateResult,
  calculateResultEffective,
  isOptionAvailable,
  applyExcludesOnSelect,
  type EffectiveConfig,
} from "@/lib/configuratorCalc";
import type { ServiceFormatConfig } from "@/data/servicesConfig";

/**
 * Фон media-блока карток: blue-halftone кодом (диагональ світліше зверху-зліва → темніше знизу-справа).
 * Без зображень: linear + radial-підсвітки + опційна легка варіація по категоріях.
 */
const CARD_VISUAL_BASE =
  "linear-gradient(135deg, #71C1F6 0%, #4AA8D8 18%, #0B8AD4 42%, #025FAE 68%, #010D6F 100%), " +
  "radial-gradient(120% 90% at 18% 10%, rgba(113,193,246,.28) 0%, rgba(113,193,246,0) 55%), " +
  "radial-gradient(90% 80% at 62% 28%, rgba(74,168,216,.18) 0%, rgba(74,168,216,0) 60%), " +
  "radial-gradient(70% 70% at 92% 85%, rgba(1,13,111,.35) 0%, rgba(1,13,111,0) 58%)";

/** Легкі варіації radial-акцентів по категоріях (interior: холодний синьо-сіро-зелений, graphic: синьо-ціан). */
const CARD_VISUAL_STYLE: Record<string, string> = {
  auto: CARD_VISUAL_BASE,
  web: CARD_VISUAL_BASE,
  print: CARD_VISUAL_BASE,
  interior:
    "linear-gradient(135deg, #71C1F6 0%, #4AA8D8 18%, #0B8AD4 42%, #025FAE 68%, #010D6F 100%), " +
    "radial-gradient(120% 90% at 18% 10%, rgba(113,193,246,.24) 0%, rgba(113,193,246,0) 55%), " +
    "radial-gradient(90% 80% at 62% 28%, rgba(70,165,175,.16) 0%, rgba(70,165,175,0) 60%), " +
    "radial-gradient(70% 70% at 92% 85%, rgba(1,13,111,.32) 0%, rgba(1,13,111,0) 58%)",
  graphic:
    "linear-gradient(135deg, #71C1F6 0%, #4AA8D8 18%, #0B8AD4 42%, #025FAE 68%, #010D6F 100%), " +
    "radial-gradient(120% 90% at 18% 10%, rgba(100,200,235,.22) 0%, rgba(100,200,235,0) 55%), " +
    "radial-gradient(90% 80% at 62% 28%, rgba(74,168,216,.18) 0%, rgba(74,168,216,0) 60%), " +
    "radial-gradient(70% 70% at 92% 85%, rgba(30,50,120,.3) 0%, rgba(30,50,120,0) 58%)",
};

/**
 * Опційні PNG для верхнього блоку картки. Шляхи від public/.
 * Додайте файли в public/img/pakety/ (auto.png, interior.png, graphic.png, print.png, web.png).
 */
const CARD_MEDIA_IMAGE: Record<string, { src: string; scale?: number }> = {
  auto: { src: "/img/pakety/auto.png", scale: 0.92 },
  interior: { src: "/img/pakety/interior.png", scale: 0.9 },
  graphic: { src: "/img/pakety/graphic.png", scale: 0.9 },
  print: { src: "/img/pakety/print.png", scale: 0.9 },
  web: { src: "/img/pakety/web.png", scale: 0.9 },
};

type CategoryState = {
  selected: Set<string>;
  urgent: boolean;
  formatId?: string;
  pageCount?: number;
  siteTypeId?: string;
};

function useConfiguratorState() {
  const [stateByCategory, setStateByCategory] = useState<
    Record<string, CategoryState>
  >({});

  const getState = useCallback((categoryId: string): CategoryState => {
    return (
      stateByCategory[categoryId] ?? {
        selected: new Set<string>(),
        urgent: false,
      }
    );
  }, [stateByCategory]);

  const setFormat = useCallback(
    (categoryId: string, formatId: string, format?: ServiceFormatConfig) => {
      setStateByCategory((prev) => {
        const prevState = prev[categoryId] ?? { selected: new Set<string>(), urgent: false };
        const pageCount = format?.defaultPages ?? format?.minPages ?? 2;
        return {
          ...prev,
          [categoryId]: {
            ...prevState,
            formatId,
            selected: new Set<string>(),
            pageCount: format?.basePagesIncluded != null ? pageCount : undefined,
            siteTypeId: undefined,
          },
        };
      });
    },
    []
  );

  const setPageCount = useCallback((categoryId: string, pageCount: number) => {
    setStateByCategory((prev) => ({
      ...prev,
      [categoryId]: { ...(prev[categoryId] ?? { selected: new Set(), urgent: false }), pageCount },
    }));
  }, []);

  const setSiteType = useCallback((categoryId: string, siteTypeId: string) => {
    setStateByCategory((prev) => ({
      ...prev,
      [categoryId]: { ...(prev[categoryId] ?? { selected: new Set(), urgent: false }), siteTypeId },
    }));
  }, []);

  const setSelected = useCallback(
    (categoryId: string, selected: Set<string>) => {
      setStateByCategory((prev) => ({
        ...prev,
        [categoryId]: { ...getState(categoryId), selected },
      }));
    },
    [getState]
  );

  const setUrgent = useCallback(
    (categoryId: string, urgent: boolean) => {
      setStateByCategory((prev) => ({
        ...prev,
        [categoryId]: { ...getState(categoryId), urgent },
      }));
    },
    [getState]
  );

  const toggleOption = useCallback(
    (category: ServiceCategoryConfig, optionId: string, options: ServiceOption[]) => {
      const current = getState(category.id).selected;
      let next = new Set(current);
      if (next.has(optionId)) {
        next.delete(optionId);
      } else {
        next = applyExcludesOnSelect(optionId, next, options);
        next.add(optionId);
      }
      setSelected(category.id, next);
    },
    [getState, setSelected]
  );

  const applyPreset = useCallback(
    (categoryId: string, optionIds: string[]) => {
      setSelected(categoryId, new Set(optionIds));
    },
    [setSelected]
  );

  return { getState, setFormat, setPageCount, setSiteType, toggleOption, setUrgent, applyPreset };
}

/** Перші 3–5 опцій для quick card (лише назви, без +€/+дні) */
function getKeyOptions(
  category: ServiceCategoryConfig,
  format: ServiceFormatConfig | undefined
): ServiceOption[] {
  const options = format ? format.options : category.options;
  const keyIds = category.keyOptionIds;
  if (keyIds?.length) {
    const list = keyIds.map((id) => options.find((o) => o.id === id)).filter(Boolean) as ServiceOption[];
    return list.slice(0, 5);
  }
  return options.slice(0, 5);
}

function OptionRow({
  option,
  checked,
  disabled,
  disabledReason,
  onToggle,
  compact,
  minimal,
}: {
  option: ServiceOption;
  checked: boolean;
  disabled: boolean;
  disabledReason?: string;
  onToggle: () => void;
  compact?: boolean;
  /** У quick card: тільки checkbox + назва, без +€ та +дні */
  minimal?: boolean;
}) {
  const timeStr =
    option.time.min > 0 || option.time.max > 0
      ? option.time.min === option.time.max
        ? `+${option.time.min} дн.`
        : `+${option.time.min}–${option.time.max} дн.`
      : null;

  if (compact) {
    return (
      <label
        className={cn(
          "service-option-row cursor-pointer",
          checked && "is-selected",
          disabled && "is-disabled cursor-not-allowed opacity-60"
        )}
      >
        <input
          type="checkbox"
          checked={checked}
          disabled={disabled}
          onChange={() => !disabled && onToggle()}
          className="shrink-0 rounded border-white/30 bg-transparent text-[#0071e3] focus:ring-[#0071e3]"
        />
        <span className="option-label text-[#f3f4f6]" title={option.label}>{option.label}</span>
        {!minimal && (
          <span className="option-meta">
            <span className="text-[#60a5fa]">+{option.price} €</span>
            {timeStr && <span className="text-[#94a3b8]">{timeStr}</span>}
          </span>
        )}
      </label>
    );
  }

  return (
    <label
      className={cn(
        "configurator-option flex items-start gap-3 rounded-xl border p-3 text-left transition-colors cursor-pointer",
        checked && "border-[#0071e3] bg-[rgba(0,113,227,0.08)]",
        !checked && !disabled && "border-white/10 hover:border-white/20 hover:bg-white/5",
        disabled && "opacity-60 cursor-not-allowed border-white/5"
      )}
    >
      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={() => !disabled && onToggle()}
        className="configurator-checkbox mt-1 rounded border-white/30 bg-transparent text-[#0071e3] focus:ring-[#0071e3]"
      />
      <div className="min-w-0 flex-1">
        <span className="font-medium text-[#f3f4f6]">{option.label}</span>
        {option.description && (
          <p className="mt-0.5 text-sm text-[#9ca3af]">{option.description}</p>
        )}
        {disabled && disabledReason && (
          <p className="mt-1 text-xs text-amber-400/90">{disabledReason}</p>
        )}
      </div>
      <div className="flex shrink-0 items-center gap-2 text-sm">
        <span className="text-[#60a5fa]">+{option.price} €</span>
        {timeStr && <span className="text-[#94a3b8]">{timeStr}</span>}
      </div>
    </label>
  );
}

// ---- Service Card (для модалки повного конфігуратора) ----
function ServiceCard({
  category,
  state,
  format,
  effectivePageCount,
  keyOptions,
  result,
  onToggleOption,
  onUrgentChange,
  onOpenFullOptions,
  exchangeRateUAH,
}: {
  category: ServiceCategoryConfig;
  state: CategoryState;
  format: ServiceFormatConfig | undefined;
  effectivePageCount: number | undefined;
  keyOptions: ServiceOption[];
  result: { priceEUR: number; timeLabel: string };
  onToggleOption: (optionId: string, options: ServiceOption[]) => void;
  onUrgentChange: (v: boolean) => void;
  onOpenFullOptions: () => void;
  exchangeRateUAH: number;
}) {
  const options = format ? format.options : category.options;
  const selectedIds = state.selected;
  const cardTitle = category.cardTitle ?? category.title;
  const cardDescription = category.shortDescription ?? category.description;
  const visualStyle = CARD_VISUAL_STYLE[category.id] ?? CARD_VISUAL_STYLE.web;
  const mediaImage = CARD_MEDIA_IMAGE[category.id];
  const baseFeatures = (format?.baseFeatures ?? category.baseFeatures) ?? [];
  const baseFeaturesShort = baseFeatures.slice(0, 4);

  return (
    <article className="service-card flex h-full flex-col overflow-hidden">
      <div
        className="service-card-visual relative shrink-0 overflow-hidden"
        style={{ background: visualStyle }}
      >
        {/* Halftone dot pattern overlay (дуже легкий, поверх градієнта) */}
        <div className="service-card-visual-halftone" aria-hidden />
        {/* PNG-ілюстрація поверх фону (єдиний масштаб, object-contain, по центру) */}
        {mediaImage && (
          <div className="service-card-media-img-wrap absolute inset-0 flex items-center justify-center p-4">
            <div
              className="service-card-media-img-inner relative w-full h-full flex items-center justify-center"
              style={{ transform: `scale(${mediaImage.scale ?? 1})` }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={mediaImage.src}
                alt=""
                className="service-card-media-img object-contain max-w-full max-h-full w-auto h-auto"
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
            </div>
          </div>
        )}
      </div>

      <div className="service-card-body flex min-h-0 flex-1 flex-col">
        {category.badge && (
          <span className="mb-2 inline-block w-fit rounded-full bg-[#0071e3]/15 px-2.5 py-0.5 text-xs font-medium text-[#60a5fa]">
            {category.badge}
          </span>
        )}
        <h3 className="service-card-title text-[20px] sm:text-[22px] font-semibold leading-[1.2] tracking-[-0.01em] text-white">
          {cardTitle}
        </h3>
        <p className="service-card-desc line-clamp-2 text-[16px] leading-[1.5] text-[#94a3b8]">
          {cardDescription}
        </p>
        <div className="service-card-price-row flex flex-wrap items-baseline gap-2">
          <span className="text-[22px] sm:text-[24px] font-semibold leading-tight text-white">
            € {result.priceEUR}
          </span>
        </div>
        <p className="service-card-term text-[14px] leading-[1.4] text-[#64748b]">
          Термін: {result.timeLabel}
        </p>

        {baseFeaturesShort.length > 0 && (
          <div className="service-card-base-wrap">
            <p className="service-card-base-label text-[12px] font-semibold uppercase tracking-wider text-[#94a3b8] mb-2">
              У базі
            </p>
            <ul className="service-card-base-list list-none p-0 m-0 text-[13px] leading-[1.45] text-[#94a3b8] space-y-1">
              {baseFeaturesShort.map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-[#60a5fa] mt-0.5 shrink-0" aria-hidden>·</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="service-card-options-wrap">
          {keyOptions.map((opt) => {
            const { available } = isOptionAvailable(opt, selectedIds, options);
            return (
              <OptionRow
                key={opt.id}
                option={opt}
                checked={selectedIds.has(opt.id)}
                disabled={!available}
                onToggle={() => onToggleOption(opt.id, options)}
                compact
                minimal
              />
            );
          })}
        </div>

        <div className="service-card-urgency flex items-center justify-between gap-3">
          <span className="text-[14px] font-medium text-[#cbd5e1]">Терміново</span>
          <Switch checked={state.urgent} onCheckedChange={onUrgentChange} />
        </div>

        <div className="service-card-cta-wrap mt-auto flex flex-col gap-3">
          <Button
            asChild
            variant="primary"
            size="lg"
            className="w-full min-h-[48px] rounded-[999px] text-[15px] font-semibold shadow-[0_2px_8px_rgba(0,113,227,0.25)] hover:brightness-110 active:brightness-95"
          >
            <a href="#contact">Обрати</a>
          </Button>
          <button
            type="button"
            onClick={onOpenFullOptions}
            title="Відкрити розширену налаштування послуги"
            className="service-card-detail-link text-[14px] font-medium text-[#60a5fa] hover:underline text-left"
          >
            Налаштувати →
          </button>
        </div>
      </div>
    </article>
  );
}

// ---- Full options modal ----
function FullOptionsModal({
  category,
  state,
  format,
  effectivePageCount,
  onClose,
  onToggleOption,
  onUrgentChange,
  onPresetSelect,
  onFormatChange,
  onPageCountChange,
  onSiteTypeChange,
  exchangeRateUAH,
}: {
  category: ServiceCategoryConfig;
  state: CategoryState;
  format: ServiceFormatConfig | undefined;
  effectivePageCount: number | undefined;
  onClose: () => void;
  onToggleOption: (optionId: string, options: ServiceOption[]) => void;
  onUrgentChange: (v: boolean) => void;
  onPresetSelect: (presetId: string) => void;
  onFormatChange?: (formatId: string, f: ServiceFormatConfig) => void;
  onPageCountChange?: (count: number) => void;
  onSiteTypeChange?: (id: string) => void;
  exchangeRateUAH: number;
}) {
  const options = format ? format.options : category.options;
  const urgency = format ? format.urgency : category.urgency;
  const result = useMemo(() => {
    if (format) {
      const effective: EffectiveConfig = { type: "format", categoryId: category.id, format };
      return calculateResultEffective(effective, state.selected, state.urgent, effectivePageCount);
    }
    return calculateResult(category, state.selected, state.urgent);
  }, [category, format, state.selected, state.urgent, effectivePageCount]);

  const optionsByGroup = useMemo(() => {
    const map = new Map<string, ServiceOption[]>();
    options.forEach((o) => {
      const list = map.get(o.group) ?? [];
      list.push(o);
      map.set(o.group, list);
    });
    return map;
  }, [options]);
  const groups = useMemo(() => [...new Set(options.map((o) => o.group))], [options]);
  const presets = format ? format.presets : category.presets;
  const hasFormats = category.formats && category.formats.length > 0;
  const basePrice = format ? format.basePrice : category.basePrice;
  const baseFeaturesFull = (format?.baseFeatures ?? category.baseFeatures) ?? [];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="service-configurator-modal relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-3xl border border-white/12 bg-[#111318] shadow-2xl">
        <div className="flex max-h-[90vh] flex-col md:flex-row">
          <div className="modal-left flex-1 overflow-y-auto p-5">
            <div className="flex items-center justify-between">
              <div>
                <h2 id="modal-title" className="text-xl font-semibold text-white">
                  {format ? format.title : category.title}
                </h2>
                <p className="mt-0.5 text-sm text-[#94a3b8]">
                  {category.shortDescription ?? category.description}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full p-2 text-[#94a3b8] hover:bg-white/10 hover:text-white"
                aria-label="Закрити"
              >
                ✕
              </button>
            </div>

            {baseFeaturesFull.length > 0 && (
              <div className="mt-4 rounded-xl border border-white/12 bg-white/5 p-4">
                <h3 className="text-sm font-semibold text-[#e5e7eb] mb-2">
                  Що входить у базу за €{basePrice}
                </h3>
                <ul className="list-none p-0 m-0 text-sm text-[#94a3b8] space-y-1.5">
                  {baseFeaturesFull.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-[#60a5fa] shrink-0 mt-0.5" aria-hidden>·</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {hasFormats && format && (
              <div className="mt-4 flex rounded-xl border border-white/12 bg-white/5 p-1">
                {category.formats!.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => onFormatChange?.(f.id, f)}
                    className={cn(
                      "flex-1 rounded-lg py-2 text-sm font-medium transition-colors",
                      f.id === format.id ? "bg-[#0071e3] text-white" : "text-[#94a3b8] hover:bg-white/10"
                    )}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            )}

            {format?.basePagesIncluded != null && (
              <div className="mt-4 rounded-xl border border-white/12 bg-white/5 p-3">
                <label className="text-sm font-medium text-[#cbd5e1]">Кількість сторінок</label>
                <div className="mt-2 flex items-center gap-2">
                  <input
                    type="number"
                    min={format.minPages ?? 2}
                    max={format.maxPages ?? 25}
                    value={effectivePageCount ?? 5}
                    onChange={(e) => {
                      const v = parseInt(e.target.value, 10);
                      if (!isNaN(v)) onPageCountChange?.(Math.max(format.minPages ?? 2, Math.min(format.maxPages ?? 25, v)));
                    }}
                    className="w-16 rounded-lg border border-white/20 bg-white/5 px-2 py-1.5 text-center text-white"
                  />
                  <span className="text-xs text-[#94a3b8]">У базу входить {format.basePagesIncluded} сторінки</span>
                </div>
                {format.siteTypes?.length ? (
                  <select
                    value={state.siteTypeId ?? ""}
                    onChange={(e) => onSiteTypeChange?.(e.target.value)}
                    className="mt-2 w-full rounded-lg border border-white/20 bg-white/5 px-3 py-2 text-sm text-white"
                  >
                    <option value="">Тип сайту</option>
                    {format.siteTypes.map((t) => (
                      <option key={t.id} value={t.id}>{t.label}</option>
                    ))}
                  </select>
                ) : null}
              </div>
            )}

            {presets && presets.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {presets.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => onPresetSelect(p.id)}
                    className="rounded-full border border-white/20 bg-white/5 px-3 py-1.5 text-sm text-[#e5e7eb] hover:bg-white/10"
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            )}

            <div className="mt-4 space-y-4">
              {groups.map((group) => (
                <div key={group}>
                  <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#94a3b8]">{group}</h4>
                  <div className="space-y-2">
                    {optionsByGroup.get(group)!.map((opt) => {
                      const { available, reason } = isOptionAvailable(opt, state.selected, options);
                      return (
                        <OptionRow
                          key={opt.id}
                          option={opt}
                          checked={state.selected.has(opt.id)}
                          disabled={!available}
                          disabledReason={reason}
                          onToggle={() => onToggleOption(opt.id, options)}
                        />
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="modal-right flex shrink-0 flex-col border-t border-white/10 bg-[#0d1117]/95 p-5 md:w-80 md:border-l md:border-t-0">
            <p className="text-xs font-medium uppercase text-[#94a3b8]">Підсумок</p>
            <p className="text-2xl font-bold text-white">€ {result.priceEUR}</p>
            <p className="text-sm text-[#94a3b8]">Термін: {result.timeLabel}</p>
            <div className="mt-3 flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-3 py-2">
              <span className="text-sm text-[#cbd5e1]">Терміново</span>
              <Switch checked={state.urgent} onCheckedChange={onUrgentChange} />
            </div>
            <p className="mt-3 text-xs text-[#94a3b8]">
              Орієнтовна вартість. Точна ціна — після уточнення задачі.
            </p>
            <div className="mt-4 flex flex-col gap-2">
              <Button asChild variant="primary" size="lg" className="w-full">
                <a href="#contact" onClick={onClose}>Замовити</a>
              </Button>
              <button
                type="button"
                onClick={onClose}
                className="w-full min-h-[44px] rounded-[999px] border border-white/20 bg-transparent text-[14px] font-medium text-[#cbd5e1] hover:bg-white/10 transition-colors"
              >
                Застосувати
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const SECTION_ID_FOR_NAV = "pakety";

export default function ServiceConfigurator() {
  const stripRef = useRef<HTMLDivElement>(null);
  const [modalCategoryId, setModalCategoryId] = useState<string | null>(null);
  const [scrollState, setScrollState] = useState({ canScrollLeft: false, canScrollRight: true });
  const [sectionInView, setSectionInView] = useState(true);
  const { getState, setFormat, setPageCount, setSiteType, toggleOption, setUrgent, applyPreset } =
    useConfiguratorState();
  const exchangeRateUAH = DEFAULT_EXCHANGE_RATE_UAH;

  useEffect(() => {
    const section = document.getElementById(SECTION_ID_FOR_NAV);
    if (!section) return;
    const io = new IntersectionObserver(
      (entries) => {
        const [e] = entries;
        setSectionInView(e?.isIntersecting ?? false);
      },
      { root: null, rootMargin: "0px", threshold: 0.1 }
    );
    io.observe(section);
    return () => io.disconnect();
  }, []);

  const updateScrollState = useCallback(() => {
    const el = stripRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    const canScrollLeft = scrollLeft > 4;
    const canScrollRight = scrollLeft < scrollWidth - clientWidth - 4;
    setScrollState((prev) =>
      prev.canScrollLeft !== canScrollLeft || prev.canScrollRight !== canScrollRight
        ? { canScrollLeft, canScrollRight }
        : prev
    );
  }, []);

  const scrollBy = useCallback((dir: -1 | 1) => {
    const el = stripRef.current;
    if (!el) return;
    const card = el.querySelector(".service-strip-card") as HTMLElement | null;
    const gap = 24;
    const step = (card?.offsetWidth ?? 340) + gap;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  }, []);

  const scrollRafRef = useRef<number | null>(null);
  const handleScroll = useCallback(() => {
    if (scrollRafRef.current != null) return;
    scrollRafRef.current = requestAnimationFrame(() => {
      scrollRafRef.current = null;
      updateScrollState();
    });
  }, [updateScrollState]);

  useEffect(() => {
    updateScrollState();
    const el = stripRef.current;
    if (!el) return;
    const ro = new ResizeObserver(updateScrollState);
    ro.observe(el);
    return () => {
      ro.disconnect();
      if (scrollRafRef.current != null) cancelAnimationFrame(scrollRafRef.current);
    };
  }, [updateScrollState]);

  const handlePreset = useCallback(
    (categoryId: string, presetId: string) => {
      const category = getCategoryById(categoryId);
      if (!category) return;
      const state = getState(categoryId);
      const format = category.formats?.find((f) => f.id === state.formatId) ?? category.formats?.[0];
      const presets = format ? format.presets : category.presets;
      const preset = presets?.find((p) => p.id === presetId);
      if (preset) applyPreset(categoryId, preset.optionIds);
    },
    [getState, applyPreset]
  );

  return (
    <div className="service-strip-wrap pakety-inner w-full">
      <div
        className={cn(
          "service-strip-nav-viewport",
          !sectionInView && "service-strip-nav-viewport--hidden"
        )}
        aria-hidden={!sectionInView}
      >
        <div className="service-strip-nav">
          <button
            type="button"
            onClick={() => scrollBy(-1)}
            disabled={!scrollState.canScrollLeft}
            className="service-strip-arrow"
            aria-label="Попередня картка"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={() => scrollBy(1)}
            disabled={!scrollState.canScrollRight}
            className="service-strip-arrow"
            aria-label="Наступна картка"
          >
            ›
          </button>
        </div>
      </div>
      <div
        ref={stripRef}
        className="service-strip overflow-x-auto overflow-y-hidden scroll-smooth"
        onScroll={handleScroll}
      >
        {SERVICES_CONFIG.map((category) => {
          const state = getState(category.id);
          const hasFormats = category.formats && category.formats.length > 0;
          const format =
            hasFormats
              ? category.formats!.find((f) => f.id === state.formatId) ?? category.formats![0]
              : undefined;
          const effectivePageCount =
            format?.basePagesIncluded != null
              ? state.pageCount ?? format.defaultPages ?? format.minPages ?? 2
              : undefined;
          const keyOptions = getKeyOptions(category, format);
          const result =
            format
              ? calculateResultEffective(
                  { type: "format", categoryId: category.id, format },
                  state.selected,
                  state.urgent,
                  effectivePageCount
                )
              : calculateResult(category, state.selected, state.urgent);

          return (
            <div key={category.id} className="service-strip-card">
              <ServiceCard
                category={category}
                state={state}
                format={format}
                effectivePageCount={effectivePageCount}
                keyOptions={keyOptions}
                result={result}
                onToggleOption={(id, opts) => toggleOption(category, id, opts)}
                onUrgentChange={(v) => setUrgent(category.id, v)}
                onOpenFullOptions={() => setModalCategoryId(category.id)}
                exchangeRateUAH={exchangeRateUAH}
              />
            </div>
          );
        })}
      </div>

      {modalCategoryId && (() => {
        const category = getCategoryById(modalCategoryId);
        if (!category) return null;
        const state = getState(modalCategoryId);
        const format = category.formats?.find((f) => f.id === state.formatId) ?? category.formats?.[0];
        const effectivePageCount =
          format?.basePagesIncluded != null
            ? state.pageCount ?? format?.defaultPages ?? format?.minPages ?? 2
            : undefined;
        return (
          <FullOptionsModal
            category={category}
            state={state}
            format={format}
            effectivePageCount={effectivePageCount}
            onClose={() => setModalCategoryId(null)}
            onToggleOption={(id, opts) => toggleOption(category, id, opts)}
            onUrgentChange={(v) => setUrgent(category.id, v)}
            onPresetSelect={(presetId) => handlePreset(category.id, presetId)}
            onFormatChange={
              category.formats
                ? (formatId, f) => setFormat(category.id, formatId, f)
                : undefined
            }
            onPageCountChange={
              format?.basePagesIncluded != null
                ? (c) => setPageCount(category.id, c)
                : undefined
            }
            onSiteTypeChange={
              format?.siteTypes?.length ? (id) => setSiteType(category.id, id) : undefined
            }
            exchangeRateUAH={exchangeRateUAH}
          />
        );
      })()}
    </div>
  );
}

