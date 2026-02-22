"use client";

import { useEffect, useState } from "react";

const ITEMS = [
  { label: "Про мене", href: "#about" },
  { label: "Компетенції", href: "#competencies" },
  { label: "Клієнти", href: "#clients" },
  { label: "Проєкти", href: "#proekty" },
  { label: "Як я працюю", href: "#yak-pratsyuyu" },
  { label: "Пакети", href: "#pakety" },
  { label: "Відгуки", href: "#vidguky" },
  { label: "Контакти", href: "#contact" },
];

const SECTION_IDS = ITEMS.map((i) => i.href.slice(1));

const OFFSET = 100;

export default function TopNav() {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const observed = new Map<string, boolean>();

    const onIntersect: IntersectionObserverCallback = (entries) => {
      for (const e of entries) {
        const id = e.target.id;
        if (!id || !SECTION_IDS.includes(id)) continue;
        observed.set(id, e.isIntersecting);
      }
      const visible = SECTION_IDS.filter((id) => observed.get(id));
      if (visible.length === 0) {
        setActiveId(null);
        return;
      }
      const byTop = visible
        .map((id) => ({ id, top: document.getElementById(id)?.getBoundingClientRect().top ?? 0 }))
        .sort((a, b) => a.top - b.top);
      setActiveId(byTop[0].id);
    };

    const observer = new IntersectionObserver(onIntersect, {
      rootMargin: `-${OFFSET}px 0px -50% 0px`,
      threshold: 0,
    });

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => {
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el) observer.unobserve(el);
      }
    };
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const id = href.slice(1);
    const el = document.getElementById(id);
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <nav className="top-nav" aria-label="Головне меню">
      {ITEMS.map((item) => {
        const id = item.href.slice(1);
        const isActive = activeId === id;
        return (
          <a
            key={item.href}
            href={item.href}
            className={isActive ? "is-active" : ""}
            onClick={(e) => handleClick(e, item.href)}
          >
            {item.label}
          </a>
        );
      })}
    </nav>
  );
}
