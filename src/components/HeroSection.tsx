"use client";

import Image from "next/image";
import TopNav from "./Hero/TopNav";
import LanguageDock from "./LanguageDock";
import ThemeSwitch from "./ThemeSwitch";
import Button from "./ui/Button";

export default function HeroSection() {
  return (
    <section
      className="hero-dark hero-simple relative overflow-hidden"
      style={{ width: "100vw", height: "100vh", minHeight: "100vh" }}
    >
      {/* Cinematic grain gradient (ref) */}
      <div className="ref-gradient-bg" aria-hidden>
        <div className="grain" />
        <div className="vignette" />
      </div>
      {/* Портрет hero */}
      <div
        className="absolute z-10 pointer-events-none"
        style={{
          right: 0,
          bottom: 0,
          width: "clamp(280px, 40vw, 520px)",
          height: "auto",
        }}
      >
        <div className="relative w-full" style={{ aspectRatio: "3/4" }}>
          <Image
            src="/img/maxvoron_clean_v2.png"
            alt="Максим Воронцов"
            fill
            sizes="clamp(280px, 40vw, 520px)"
            className="object-contain object-right-bottom"
            style={{ objectPosition: "right bottom" }}
            priority
          />
        </div>
      </div>

      <TopNav />
      <div className="nav-left-zone" aria-label="Управління темою та мовою">
        <div className="nav-dock-column">
          <ThemeSwitch />
          <LanguageDock />
        </div>
      </div>

      {/* Контент hero — flat layout */}
      <div className="absolute inset-0 z-20">
        <div className="hero-inner">
          <div className="hero-content hero-text-stack">
            <div className="hero-kicker-wrap">
              <div className="hero-kicker">ДИЗАЙН · БРЕНДИНГ · WRAP</div>
            </div>
            <h1 className="hero-title">
              <span className="block">Maxim</span>
              <span className="block">Vorontsov</span>
            </h1>
            <p className="hero-lead">
              Дизайнер з 2005 року. Роблю брендинг, графічний дизайн і дизайн оклейки — від концепції до файлів, готових до виробництва. 3000+ проектів, зокрема 139 візуалізацій міського розвитку та айдентика для національних ініціатив.
            </p>
            <div className="hero-cta-row">
              <Button asChild variant="primary" size="lg">
                <a href="#proekty">Дивитись кейси</a>
              </Button>
              <Button asChild variant="ghost" size="lg">
                <a href="/CV-Maxim-November-icons.pdf" download="CV-Maxim-Vorontsov.pdf">
                  Завантажити резюме
                </a>
              </Button>
            </div>
            <p className="hero-supporting">
              Шукаю однодумців — відкритий до партнерств і співпраці (виробництво/друк, монтаж, авто-сфера, туризм і локальний бізнеси).
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
