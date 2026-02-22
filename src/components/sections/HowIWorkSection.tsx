"use client";

import React from "react";

const STEPS: {
  num: string;
  title: string;
  desc: string;
  icon: React.ReactNode;
}[] = [
  {
    num: "01",
    title: "Знайомство та ціль",
    desc: "Коротко уточнюю задачу, контекст і критерії успіху. Фіксуємо очікування та формат результату.",
    icon: <IconMessageCircle />,
  },
  {
    num: "02",
    title: "Бриф і матеріали",
    desc: "Збираю референси, контент, технічні вимоги. Якщо потрібно — допомагаю сформувати ТЗ.",
    icon: <IconClipboardText />,
  },
  {
    num: "03",
    title: "Концепція",
    desc: "Пропоную 1–2 напрямки рішення: композиція, стиль, тон бренду. Узгоджуємо вектор.",
    icon: <IconBulb />,
  },
  {
    num: "04",
    title: "Дизайн та ітерації",
    desc: "Роблю макети, швидко правлю по фідбеку. Працюю короткими циклами, щоб не втрачати темп.",
    icon: <IconBrush />,
  },
  {
    num: "05",
    title: "Підготовка до виробництва/запуску",
    desc: "Готую файли, специфікації, адаптації під носії. Перевіряю якість і відповідність техвимогам.",
    icon: <IconRocket />,
  },
  {
    num: "06",
    title: "Передача та підтримка",
    desc: "Передаю фінальні файли, інструкції і, за потреби, супроводжую запуск або інтеграцію.",
    icon: <IconLifebuoy />,
  },
];

function IconMessageCircle() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}
function IconClipboardText() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
      <path d="M9 12h6" />
      <path d="M9 16h6" />
      <path d="M9 8h6" />
    </svg>
  );
}
function IconBulb() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M9 18h6" />
      <path d="M10 22h4" />
      <path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14" />
    </svg>
  );
}
function IconBrush() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="m9.06 11.9 8.07-8.06a2.85 2.85 0 1 1 4.03 4.03l-8.06 8.08" />
      <path d="M7.07 14.94c-1.66 0-3 1.35-3 3.02 0 1.33-2.5 1.52-2 2.02 1.08 1.1 2.49 2.02 4 2.02 2.2 0 4-1.8 4-4.04a3.01 3.01 0 0 0-3-3.02z" />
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
function IconLifebuoy() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="4" />
      <path d="M4.93 4.93l4.24 4.24" />
      <path d="M14.83 14.83l4.24 4.24" />
      <path d="M4.93 19.07l4.24-4.24" />
      <path d="M14.83 9.17l4.24-4.24" />
    </svg>
  );
}

export default function HowIWorkSection() {
  return (
    <section id="yak-pratsyuyu" className="section bg">
      <div className="container stack-6">
        <div className="a-work-head">
          <h2 className="h2">Як я працюю</h2>
          <p className="lead max-w-reading mt-1">
            Прозорий процес — від першого повідомлення до результату.
          </p>
        </div>
        <div className="a-work">
          <div className="a-work-inner">
            <div className="a-work-grid">
              {STEPS.map((step, i) => (
                <div key={i} className="a-work-card">
                  <span className="a-work-step" aria-hidden>
                    {step.num}
                  </span>
                  <div className="a-work-icon" aria-hidden>
                    {step.icon}
                  </div>
                  <h3 className="a-work-title">{step.title}</h3>
                  <p className="a-work-desc">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
