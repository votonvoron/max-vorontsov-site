"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

import Button from "./ui/Button";
import { Tabs, TabsList, TabsTrigger } from "./ui/Tabs";
import { Switch } from "./ui/switch";
import { useLocale } from "@/lib/locale";
import { cn } from "@/lib/utils";
import {
  convertFromEUR,
  currencyForLocale,
  formatMoney,
} from "@/lib/currency";

export type ServiceCategoryKey = "auto" | "interior" | "graphic";

export type AplTileVariant =
  | "apl-tile--basic"
  | "apl-tile--balanced"
  | "apl-tile--pro";

export type AplCarPos = "basic" | "balanced" | "pro";

/** Конфиг отображения машины в категории Авто-дизайн: только rotate и сдвиги, размер общий */
export interface AutoCarDisplayConfig {
  carRotate: number;
  carTranslateX: number;
  carTranslateY: number;
}

const AUTO_CAR_DISPLAY: Record<AplCarPos, AutoCarDisplayConfig> = {
  basic: { carRotate: -90, carTranslateX: 0, carTranslateY: 0 },
  balanced: { carRotate: -90, carTranslateX: 0, carTranslateY: 0 },
  pro: { carRotate: -90, carTranslateX: 0, carTranslateY: 0 },
};

export interface Plan {
  title: string;
  description: string;
  basePriceEUR: number;
  timelineDays: { min: number; max?: number };
  features: string[];
  ctaText: string;
  ctaHref: string;
  detailHref?: string; // for "Детальніше" link
  isFeatured?: boolean;
  tileClass: AplTileVariant;
  carSrc: string;
  carPos: AplCarPos;
}

export interface Category {
  key: ServiceCategoryKey;
  label: string;
  plans: Plan[];
}

interface PricingTableProps {
  categories?: Category[];
}

// Individual Digit Animation Component
const AnimatedDigit: React.FC<{ digit: string; index: number }> = ({
  digit,
  index,
}) => {
  return (
    <div className="relative overflow-hidden inline-block min-w-[1ch] text-center">
      <AnimatePresence mode="wait">
        <motion.span
          key={digit}
          initial={{ y: 18, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -18, opacity: 0 }}
          transition={{
            duration: 0.28,
            delay: index * 0.04,
            ease: [0.4, 0, 0.2, 1],
          }}
          className="block"
        >
          {digit}
        </motion.span>
      </AnimatePresence>
    </div>
  );
};

// Scrolling Number Component with individual digit animations
const ScrollingNumber: React.FC<{ value: number }> = ({ value }) => {
  const numberString = Math.max(0, Math.round(value)).toString();
  return (
    <div className="flex items-center">
      {numberString.split("").map((digit, index) => (
        <AnimatedDigit
          key={`${numberString}-${index}`}
          digit={digit}
          index={index}
        />
      ))}
    </div>
  );
};

const DEFAULT_CATEGORIES: Category[] = [
  {
    key: "auto",
    label: "Авто-дизайн",
    plans: [
      {
        title: "Базовий",
        description: "Швидкий старт для невеликих задач з авто-дизайну.",
        basePriceEUR: 250,
        timelineDays: { min: 7, max: 10 },
        features: [],
        ctaText: "Обрати Базовий",
        ctaHref: "#contact",
        detailHref: "#contact",
        tileClass: "apl-tile--basic",
        carSrc: "/img/1644510464_2-abrakadabra-fun-p-mashina-bez-fona-vid-sverkhu-2.png",
        carPos: "basic",
      },
      {
        title: "Збалансований",
        description:
          "Оптимальний баланс вартості та результату для бізнесу й регулярних задач.",
        basePriceEUR: 450,
        timelineDays: { min: 10, max: 14 },
        features: [],
        ctaText: "Обрати Збалансований",
        ctaHref: "#contact",
        detailHref: "#contact",
        isFeatured: true,
        tileClass: "apl-tile--balanced",
        carSrc: "/img/image.png",
        carPos: "balanced",
      },
      {
        title: "Просунутий",
        description:
          "Максимум глибини, деталізація, розширений хенд-офф та супровід.",
        basePriceEUR: 750,
        timelineDays: { min: 14, max: 21 },
        features: [],
        ctaText: "Обрати Pro",
        ctaHref: "#contact",
        detailHref: "#contact",
        tileClass: "apl-tile--pro",
        carSrc: "/img/png-klev-club-qi4k-p-avtomobil-sverkhu-png-5.png",
        carPos: "pro",
      },
    ],
  },
  {
    key: "interior",
    label: "Інтерʼєр",
    plans: [
      {
        title: "Базовий",
        description: "Планувальне рішення і базова концепція для старту.",
        basePriceEUR: 350,
        timelineDays: { min: 7, max: 10 },
        features: [],
        ctaText: "Обрати Базовий",
        ctaHref: "#contact",
        detailHref: "#contact",
        tileClass: "apl-tile--basic",
        carSrc: "/img/1644510464_2-abrakadabra-fun-p-mashina-bez-fona-vid-sverkhu-2.png",
        carPos: "basic",
      },
      {
        title: "Збалансований",
        description:
          "Повноцінна концепція і зрозумілий набір рішень під реалізацію.",
        basePriceEUR: 650,
        timelineDays: { min: 10, max: 14 },
        features: [],
        ctaText: "Обрати Збалансований",
        ctaHref: "#contact",
        detailHref: "#contact",
        isFeatured: true,
        tileClass: "apl-tile--balanced",
        carSrc: "/img/image.png",
        carPos: "balanced",
      },
      {
        title: "Просунутий",
        description:
          "Максимум опрацювання: візуалізація, специфікація та супровід.",
        basePriceEUR: 1100,
        timelineDays: { min: 14, max: 21 },
        features: [],
        ctaText: "Обрати Pro",
        ctaHref: "#contact",
        detailHref: "#contact",
        tileClass: "apl-tile--pro",
        carSrc: "/img/png-klev-club-qi4k-p-avtomobil-sverkhu-png-5.png",
        carPos: "pro",
      },
    ],
  },
  {
    key: "graphic",
    label: "Графіка",
    plans: [
      {
        title: "Базовий",
        description: "Швидко й акуратно: базовий пакет графіки/носіїв.",
        basePriceEUR: 200,
        timelineDays: { min: 7, max: 10 },
        features: [],
        ctaText: "Обрати Базовий",
        ctaHref: "#contact",
        detailHref: "#contact",
        tileClass: "apl-tile--basic",
        carSrc: "/img/1644510464_2-abrakadabra-fun-p-mashina-bez-fona-vid-sverkhu-2.png",
        carPos: "basic",
      },
      {
        title: "Збалансований",
        description:
          "Найкраща цінність для бізнесу: фірмовий стиль, шаблони, носії.",
        basePriceEUR: 450,
        timelineDays: { min: 10, max: 14 },
        features: [],
        ctaText: "Обрати Збалансований",
        ctaHref: "#contact",
        detailHref: "#contact",
        isFeatured: true,
        tileClass: "apl-tile--balanced",
        carSrc: "/img/image.png",
        carPos: "balanced",
      },
      {
        title: "Просунутий",
        description:
          "Максимум системності: розширений бренд-пакет і хенд-офф.",
        basePriceEUR: 900,
        timelineDays: { min: 14, max: 21 },
        features: [],
        ctaText: "Обрати Pro",
        ctaHref: "#contact",
        detailHref: "#contact",
        tileClass: "apl-tile--pro",
        carSrc: "/img/png-klev-club-qi4k-p-avtomobil-sverkhu-png-5.png",
        carPos: "pro",
      },
    ],
  },
];

const PricingTable: React.FC<PricingTableProps> = ({ categories }) => {
  const cats = categories?.length ? categories : DEFAULT_CATEGORIES;
  const { locale } = useLocale();
  const { symbol } = currencyForLocale(locale);

  // Для UA будем стараться использовать свежий курс Minfin межбанка
  const [uahPerEur, setUahPerEur] = useState<number | null>(null);

  useEffect(() => {
    if (locale !== "uk") return;

    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/rates");
        if (!res.ok) return;
        const data = (await res.json()) as { uahPerEur?: number };
        if (!cancelled && typeof data.uahPerEur === "number") {
          setUahPerEur(data.uahPerEur);
        }
      } catch {
        // молча fallback на константы
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [locale]);

  const [activeCategory, setActiveCategory] = useState<ServiceCategoryKey>(
    cats[0].key
  );
  const [urgentByPlan, setUrgentByPlan] = useState<Record<string, boolean>>({});

  const current = useMemo(
    () => cats.find((c) => c.key === activeCategory) ?? cats[0],
    [cats, activeCategory]
  );

  const URGENT_MULTIPLIER = 4;
  const MIN_URGENT_DAYS = 2;

  const calcPrice = (plan: Plan) => {
    const planKey = plan.title;
    const urgent = !!urgentByPlan[planKey];
    const amountEUR = urgent ? plan.basePriceEUR * URGENT_MULTIPLIER : plan.basePriceEUR;

    if (locale === "uk" && uahPerEur) {
      return Math.round(amountEUR * uahPerEur);
    }
    return Math.round(convertFromEUR(amountEUR, locale));
  };

  const calcDays = (days: number, urgent: boolean) =>
    urgent ? Math.max(MIN_URGENT_DAYS, Math.ceil(days / URGENT_MULTIPLIER)) : days;

  const formatTimeline = (t: { min: number; max?: number }, urgent: boolean) => {
    const min = calcDays(t.min, urgent);
    const max = typeof t.max === "number" ? calcDays(t.max, urgent) : undefined;
    return max ? `${min}–${max} днів` : `${min} днів`;
  };

  const patternByCategory: Record<ServiceCategoryKey, string> = {
    auto: "WRAP Design",
    interior: "Interior Design",
    graphic: "Graphic Design",
  };

  const [expandedPlan, setExpandedPlan] = useState<string | null>(null);

  return (
    <div className="pakety-inner w-full max-w-7xl mx-auto px-6 space-y-8">
      <Tabs
        value={activeCategory}
        onValueChange={(v) => setActiveCategory(v as ServiceCategoryKey)}
      >
        <TabsList className="a-tabs-list">
          {cats.map((c) => (
            <TabsTrigger
              key={c.key}
              value={c.key}
              className="a-tabs-trigger"
            >
              {c.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      <div className={cn("apl-grid", activeCategory === "auto" && "apl-category-auto")}>
        {current.plans.map((plan) => {
          const planKey = plan.title;
          const carSrc =
            activeCategory === "auto"
              ? plan.carPos === "basic"
                ? "/img/1644510464_2-abrakadabra-fun-p-mashina-bez-fona-vid-sverkhu-2.png"
                : plan.carPos === "balanced"
                  ? "/img/image.png"
                  : "/img/png-klev-club-qi4k-p-avtomobil-sverkhu-png-5.png"
              : plan.carSrc;
          const urgent = !!urgentByPlan[planKey];
          const patternText = patternByCategory[activeCategory] ?? "WRAP Design";
          const isExpanded = expandedPlan === planKey;
          return (
            <div key={plan.title} className="apl-card plan-card">
              <div className={cn("apl-tile plan-card-media", plan.tileClass)}>
                <div className="apl-media">
                  <div className="apl-media-bg" />
                  <div className="apl-type" aria-hidden="true">
                    <div className="apl-type-band band-a">{patternText}</div>
                    <div className="apl-type-band band-b">{patternText}</div>
                    <div className="apl-type-band band-c">{patternText}</div>
                    <div className="apl-type-noise">
                      {patternText}
                    </div>
                  </div>
                  {activeCategory === "auto" ? (
                    <>
                      <div className="paket-car-stage">
                        <div className="paket-car-wrap">
                          <img
                            src={carSrc}
                            alt=""
                            className="paket-car-img"
                            style={{
                              transform: `rotate(${AUTO_CAR_DISPLAY[plan.carPos].carRotate}deg) translateX(${AUTO_CAR_DISPLAY[plan.carPos].carTranslateX}px) translateY(${AUTO_CAR_DISPLAY[plan.carPos].carTranslateY}px)`,
                            }}
                            draggable={false}
                          />
                        </div>
                      </div>
                      <div className="apl-car-shadow" />
                    </>
                  ) : (
                    <>
                      <div className="apl-car-wrap">
                        <Image
                          src={carSrc}
                          alt=""
                          fill
                          sizes="(max-width: 400px) 100vw, (max-width: 768px) 50vw, 33vw"
                          className={cn("apl-car", plan.carPos)}
                          unoptimized
                        />
                      </div>
                      <div className="apl-car-shadow" />
                    </>
                  )}
                </div>
              </div>
              <div className="apl-body plan-card-content">
                <div className="plan-card-badge-slot">
                  {plan.carPos === "balanced" && (
                    <span className="apl-badge plan-card-badge">Кращий варіант</span>
                  )}
                </div>
                <h3 className="apl-title plan-card-title">{plan.title}</h3>
                <p className="apl-desc plan-card-desc">{plan.description}</p>
                <div className="apl-price plan-card-price">
                  {symbol}
                  <ScrollingNumber value={calcPrice(plan)} />
                </div>
                <div className="apl-meta plan-card-meta">
                  {formatMoney(calcPrice(plan), locale)}
                  {locale === "uk" && " · Курс: міжбанк (Minfin)"}
                </div>
                <div className="apl-meta plan-card-meta mt-1">
                  Термін: {formatTimeline(plan.timelineDays, urgent)}
                </div>
                {plan.features && plan.features.length > 0 && (
                  <div className={cn("apl-more", isExpanded && "is-open")}>
                    <div className="apl-more-inner">
                      <ul className="apl-more-list">
                        {plan.features.map((feat, idx) => (
                          <li key={idx} className="apl-more-item">
                            <span className="apl-more-bullet" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
              <div className="apl-actions">
                <Button
                  asChild
                  variant="primary"
                  size="lg"
                  className="apl-btn btn-primary"
                >
                  <a href={plan.ctaHref}>Обрати</a>
                </Button>
                <div className="apl-actions-right">
                  <a
                    href={plan.ctaHref}
                    className="apl-link"
                    onClick={(e) => {
                      e.preventDefault();
                      setExpandedPlan((prev) =>
                        prev === planKey ? null : planKey
                      );
                    }}
                  >
                    {isExpanded ? "Згорнути ›" : "Детальніше ›"}
                  </a>
                  <Switch
                    checked={urgent}
                    onCheckedChange={(v) =>
                      setUrgentByPlan((s) => ({ ...s, [planKey]: v }))
                    }
                  >
                    Терміново
                  </Switch>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default PricingTable;

