"use client";

import React from "react";
import { LogoCarousel } from "@/components/LogoCarousel";
import { clientLogos, CLIENTS_EXTRA } from "@/data/clientLogos";

export default function ClientsSection() {
  return (
    <section id="clients" className="section bg-alt">
      <div className="container stack-6">
        <div className="a-clients-head">
          <h2 className="h2">Клієнти</h2>
          <p className="lead max-w-reading mt-1 a-clients-subtitle">
            Бренди та команди, з якими я працював (Україна, до 2022).
          </p>
        </div>

        <div className="a-clients a-clients-carousel-wrap">
          <div className="a-clients-inner">
            <LogoCarousel logos={clientLogos} />
          </div>
        </div>

        {CLIENTS_EXTRA.length > 0 && (
          <p className="a-clients-extra">
            Персональні проєкти / участь у конкурсі:{" "}
            {CLIENTS_EXTRA.map((e, i) => (
              <span key={e.name}>
                {i > 0 && " · "}
                <strong>{e.name}</strong> — {e.work}
              </span>
            ))}
          </p>
        )}

        <p className="a-clients-disclaimer">
          Логотипи є власністю відповідних правовласників і наведені виключно
          для демонстрації проєктного досвіду. За запитом можу прибрати.
        </p>
      </div>
    </section>
  );
}
