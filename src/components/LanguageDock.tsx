"use client";

import Image from "next/image";
import { useLocale } from "@/lib/locale";
import type { Locale } from "@/lib/locale";

const DOCK_ITEMS: Array<
  | { type: "logo" }
  | { type: "flag"; flag: string; label: string; locale: Locale }
> = [
  { type: "logo" },
  { type: "flag", flag: "/flags/en.svg", label: "English", locale: "en" },
  { type: "flag", flag: "/flags/ua.svg", label: "Українська", locale: "uk" },
  { type: "flag", flag: "/flags/fi.svg", label: "Suomi", locale: "fi" },
];

export default function LanguageDock() {
  const { locale, setLocale } = useLocale();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="nav-dock" role="group" aria-label="Мова та навігація">
      {DOCK_ITEMS.map((item) => (
        item.type === "logo" ? (
          <button
            key="logo"
            type="button"
            className="nav-dock-item nav-dock-logo"
            title="На початок"
            aria-label="На початок сторінки"
            onClick={scrollToTop}
          >
            W
          </button>
        ) : (
          <button
            key={item.locale}
            type="button"
            className={`nav-dock-item ${locale === item.locale ? "is-active" : ""}`}
            title={item.label}
            aria-label={item.label}
            aria-pressed={locale === item.locale}
            onClick={() => setLocale(item.locale)}
          >
            <span className="nav-dock-flag-wrap">
              <Image
                src={item.flag}
                alt=""
                width={24}
                height={16}
                className="nav-dock-flag"
              />
            </span>
          </button>
        )
      ))}
    </div>
  );
}
