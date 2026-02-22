"use client";

import React, { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export interface Logo {
  id: string | number;
  name: string;
  src: string;
}

/** Режим відображення логотипів: gradient в масці, однотонний синій або оригінал */
export const CLIENT_LOGO_RENDER_MODE: "gradient-mask" | "solid-blue" | "original" = "gradient-mask";

const shuffleArray = <T,>(array: T[]): T[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

/** Выбрать 4 уникальных логотипа для одного экрана (без дублей) */
function pickFourUnique(logos: Logo[]): Logo[] {
  if (logos.length <= 4) return shuffleArray(logos);
  const shuffled = shuffleArray(logos);
  return shuffled.slice(0, 4);
}

function LogoSlot({ logo }: { logo: Logo }) {
  const [error, setError] = useState(false);

  if (error) {
    return (
      <span className="logo-carousel-fallback" title={logo.name}>
        {logo.name}
      </span>
    );
  }

  if (CLIENT_LOGO_RENDER_MODE === "original") {
    return (
      <img
        src={logo.src}
        alt={logo.name}
        className="logo-carousel-img"
        onError={() => setError(true)}
      />
    );
  }

  const maskStyle: React.CSSProperties = {
    WebkitMaskImage: `url(${logo.src})`,
    maskImage: `url(${logo.src})`,
    WebkitMaskSize: "contain",
    maskSize: "contain",
    WebkitMaskPosition: "center",
    maskPosition: "center",
    WebkitMaskRepeat: "no-repeat",
    maskRepeat: "no-repeat",
  };

  const isSolid = CLIENT_LOGO_RENDER_MODE === "solid-blue";
  const maskClassName = isSolid
    ? "client-logo-brand-mask client-logo-brand-mask--solid"
    : "client-logo-brand-mask";

  return (
    <>
      <div
        className={maskClassName}
        style={maskStyle}
        role="img"
        aria-label={logo.name}
      />
      <img
        src={logo.src}
        alt=""
        aria-hidden
        className="logo-carousel-img-hidden"
        onError={() => setError(true)}
      />
    </>
  );
}

const CYCLE_INTERVAL_MS = 3500;
const transitionSoft = { type: "tween" as const, duration: 0.4, ease: "easeOut" as const };

interface LogoCarouselProps {
  logos: Logo[];
}

export function LogoCarousel({ logos }: LogoCarouselProps) {
  const [currentFour, setCurrentFour] = useState<Logo[]>(() =>
    logos.length ? pickFourUnique(logos) : []
  );

  const nextSet = useCallback(() => {
    if (logos.length === 0) return;
    setCurrentFour(pickFourUnique(logos));
  }, [logos]);

  useEffect(() => {
    nextSet();
  }, [nextSet]);

  useEffect(() => {
    const id = setInterval(nextSet, CYCLE_INTERVAL_MS);
    return () => clearInterval(id);
  }, [nextSet]);

  if (logos.length === 0) return null;

  return (
    <div className="logo-carousel">
      <AnimatePresence mode="wait">
        {currentFour.length > 0 && (
          <motion.div
            key={currentFour.map((l) => l.id).join("-")}
            className="logo-carousel-grid"
            initial={{ opacity: 0, filter: "blur(6px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, filter: "blur(4px)" }}
            transition={transitionSoft}
          >
            {currentFour.map((logo) => (
              <motion.div
                key={logo.id}
                className="logo-carousel-cell"
                initial={{ opacity: 0, filter: "blur(4px)" }}
                animate={{ opacity: 1, filter: "blur(0px)" }}
                transition={{ ...transitionSoft, delay: 0.05 }}
              >
                <LogoSlot logo={logo} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
