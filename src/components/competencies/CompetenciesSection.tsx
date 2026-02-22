"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Progress } from "@/components/ui/progress";
import { useTheme } from "@/lib/theme";
import { competenciesUA } from "@/content/competencies";
import type { CompetencyEntry } from "@/content/competencies";
import type { ReactNode } from "react";

/** Прив'язка картинок до карточок по індексу (0–5). light/dark, objectPosition, scale — для підложки. */
const competencyImages: Record<
  number,
  { light: string; dark: string; objectPosition?: string; scale?: number } | undefined
> = {
  0: {
    light: "/img/competencies/interior-light.png",
    dark: "/img/competencies/interior-dark.png",
    objectPosition: "center 42%",
    scale: 1.08,
  },
  1: {
    light: "/img/competencies/auto-wrap-light.png",
    dark: "/img/competencies/auto-wrap-dark.png",
    objectPosition: "center 40%",
    scale: 1.1,
  },
  2: {
    light: "/img/competencies/identity-light.png",
    dark: "/img/competencies/identity-dark.png",
    objectPosition: "center 46%",
    scale: 1.06,
  },
  3: {
    light: "/img/competencies/graphic-design-light.png",
    dark: "/img/competencies/graphic-design-dark.png",
    objectPosition: "center 44%",
    scale: 1.06,
  },
  4: {
    light: "/img/competencies/web-marketing-light.png",
    dark: "/img/competencies/web-marketing-dark.png",
    objectPosition: "center 46%",
    scale: 1.06,
  },
  5: {
    light: "/img/competencies/outdoor-ads-light.png",
    dark: "/img/competencies/outdoor-ads-dark.png",
    objectPosition: "center 48%",
    scale: 1.06,
  },
};

/* Тематичні іконки для компетенцій (як у секції «Про мене») */
function IconInterior() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <path d="M9 22V12h6v10" />
    </svg>
  );
}
function IconWrap() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M5 17h14v-5H5v5z" />
      <path d="M5 12l2-4h10l2 4" />
      <circle cx="7.5" cy="17" r="1.5" />
      <circle cx="16.5" cy="17" r="1.5" />
    </svg>
  );
}
function IconIdentity() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v2" />
      <path d="M12 16v2" />
      <path d="M6 12h2" />
      <path d="M16 12h2" />
      <path d="M8.5 8.5l1.4 1.4" />
      <path d="M14.1 14.1l1.4 1.4" />
      <path d="M8.5 15.5l1.4-1.4" />
      <path d="M14.1 9.9l1.4-1.4" />
    </svg>
  );
}
function IconGraphic() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M3 9h18" />
      <path d="M9 21V9" />
    </svg>
  );
}
function IconWeb() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  );
}
function IconMarketing() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="m22 2-7 20-4-9-9-4Z" />
      <path d="M22 2 11 13" />
    </svg>
  );
}

const ICONS: Record<number, ReactNode> = {
  0: <IconInterior />,
  1: <IconWrap />,
  2: <IconIdentity />,
  3: <IconGraphic />,
  4: <IconWeb />,
  5: <IconMarketing />,
};

function CompetencyTile({ item, index }: { item: CompetencyEntry; index: number }) {
  const { theme } = useTheme();
  const imageConfig = competencyImages[index];
  const imageSrc = imageConfig
    ? theme === "dark"
      ? imageConfig.dark
      : imageConfig.light
    : null;

  return (
    <motion.div
      className="a-comp-card"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      {imageSrc && (
        <div className="a-comp-card__bg" aria-hidden="true">
          <Image
            src={imageSrc}
            alt=""
            fill
            sizes="(max-width: 1023px) 100vw, 33vw"
            className="a-comp-card__bg-img"
            style={{
              objectFit: "cover",
              ...(imageConfig?.objectPosition && { objectPosition: imageConfig.objectPosition }),
              ...(imageConfig?.scale != null && { transform: `scale(${imageConfig.scale})` }),
            }}
            loading="lazy"
          />
        </div>
      )}

      <div className="a-comp-card__content">
        <div className="a-comp-head">
          <div className="a-comp-icon" aria-hidden>
            {ICONS[index]}
          </div>
          <h3 className="a-comp-title">{item.label}</h3>
        </div>
        <div className="a-comp-scale">
          <Progress
            value={item.percent}
            variant="primary"
            size="default"
            animated
            showValue={false}
          />
          <span className="a-comp-percent">{item.percent}%</span>
        </div>
      </div>
    </motion.div>
  );
}

export default function CompetenciesSection() {
  return (
    <section
      id="competencies"
      className="section bg min-h-[60vh] flex items-center"
    >
      <div className="container stack-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="h2"
        >
          Компетенції
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="lead max-w-reading"
        >
          Сфери, в яких я реально сильний. Кожен відсоток — це години роботи та
          готові проєкти.
        </motion.p>

        <div className="a-comp">
          <div className="a-comp-inner">
            <div className="a-comp-grid">
              {competenciesUA.slice(0, 6).map((item, i) => (
                <CompetencyTile key={item.label} item={item} index={i} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
