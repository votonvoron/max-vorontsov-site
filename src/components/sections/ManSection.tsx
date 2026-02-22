"use client";

import React from "react";

const ITEMS: { title: string; desc: string; icon: React.ReactNode }[] = [
  {
    title: "Досвід",
    desc: "3000+ годин у дизайні, 139+ реалізованих проєктів. Готово до виробництва.",
    icon: <IconChart />,
  },
  {
    title: "Автодизайн / Wrap",
    desc: "Повна обгортка авто, візуалізація, макети. Від ідеї до кількості.",
    icon: <IconCar />,
  },
  {
    title: "Інтер'єр",
    desc: "Планування, 3D, дизайн під ключ. Житло та комерція.",
    icon: <IconHome />,
  },
  {
    title: "Брендинг та графіка",
    desc: "Логотипи, фірстиль, поліграфія. Впізнаваність і якість.",
    icon: <IconPalette />,
  },
  {
    title: "Вивіски та поліграфія",
    desc: "Макети під виробництво, вивіски, широкий формат.",
    icon: <IconSign />,
  },
  {
    title: "Мислення засновника",
    desc: "Від ідеї до реалізації. Контроль якості та термінів.",
    icon: <IconRocket />,
  },
  {
    title: "Швидкість і термін",
    desc: "Дотримання дедлайнів. Прозора комунікація на кожному етапі.",
    icon: <IconClock />,
  },
  {
    title: "Клієнтоорієнтованість",
    desc: "Консультація, підтримка після передачі. Довгострокова співпраця.",
    icon: <IconHeart />,
  },
];

function IconChart() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M3 3v18h18" />
      <path d="M7 14l4-4 4 4 5-5" />
    </svg>
  );
}
function IconCar() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M5 17h14v-5H5v5z" />
      <path d="M5 12l2-4h10l2 4" />
      <circle cx="7.5" cy="17" r="1.5" />
      <circle cx="16.5" cy="17" r="1.5" />
    </svg>
  );
}
function IconHome() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <path d="M9 22V12h6v10" />
    </svg>
  );
}
function IconPalette() {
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
function IconSign() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M12 3v18" />
      <path d="M4 7h16" />
      <path d="M6 11h12" />
      <path d="M8 15h8" />
    </svg>
  );
}
function IconRocket() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
      <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
      <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
      <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
    </svg>
  );
}
function IconClock() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </svg>
  );
}
function IconHeart() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  );
}

export default function ManSection() {
  return (
    <section id="about" className="section bg-alt">
      <div className="container stack-6">
        <h2 className="h2">Про мене</h2>
        <p className="lead max-w-reading">
          Маніфест і факти: що я роблю, як думаю і чому варто співпрацювати.
        </p>
        <div className="a-man">
          <div className="a-man-inner">
            <div className="a-man-grid">
              {ITEMS.map((item, i) => (
                <div key={i} className="a-man-card">
                  <div className="a-man-icon" aria-hidden>
                    {item.icon}
                  </div>
                  <h3 className="a-man-title">{item.title}</h3>
                  <p className="a-man-desc">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
