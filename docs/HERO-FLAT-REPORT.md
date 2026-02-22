# Отчёт: Hero приведён к плоскому стилю (flat)

## 1. Изменённые файлы

| Файл | Действие |
|------|----------|
| `src/components/HeroSection.tsx` | Разметка: добавлены классы `hero-text-stack`, `hero-cta-row`, `hero-supporting`; CTA вынесены в один ряд; убран grid, ограничивавший ширину supporting text |
| `src/app/hero-flat.css` | **Новый файл** — все стили flat-hero (ритм, типографика, ширина, кнопки) |
| `src/app/layout.tsx` | Добавлен импорт `./hero-flat.css` после `ref-gradient-bg.css` |

## 2. Добавленные / задействованные классы и контейнеры

- **`hero-text-stack`** — обёртка вертикального стека (eyebrow → h1 → lead → CTA row → supporting). Задаёт отступы между блоками.
- **`hero-cta-row`** — контейнер двух кнопок в одну строку: `display: flex`, `flex-wrap: wrap`, `gap: 12px`, `width: fit-content`.
- **`hero-supporting`** — абзац под CTA («Шукаю однодумців…») с отдельной шириной и стилями, не привязанный к ширине кнопок.

Переопределения в `hero-flat.css` для:
- `.hero-simple .hero-content`
- `.hero-simple .hero-inner`
- `.hero-text-stack` и дочерних элементов
- `.hero-kicker`, `.hero-title`, `.hero-lead`, `.hero-supporting`
- `.hero-cta-row` и `.hero-simple .hero-cta-row .btn`

## 3. Итоговые значения

| Параметр | Значение |
|----------|----------|
| **max-width текстового контента (hero-content)** | `760px` |
| **max-width lead** | `760px` |
| **max-width supporting** | `640px` |
| **gap CTA row** | `12px` (desktop/tablet), `10px` (mobile при колонке) |
| **Высота кнопок** | `56px` (desktop/tablet), `52px` (mobile) |
| **Радиус кнопок** | `16px` |
| **eyebrow → h1** | `16px` |
| **h1 → lead** | `24px` |
| **lead → CTA row** | `32px` |
| **CTA row → supporting** | `24px` |
| **Padding hero (desktop)** | top/bottom: `clamp(48px, 6vw, 96px)`, left/right: `clamp(20px, 4vw, 48px)` |

## 4. Типографика

- **Eyebrow:** `clamp(12px, 1.2vw, 14px)`, `letter-spacing: 0.2em`, uppercase, `rgba(255,255,255,0.5)`.
- **H1:** `clamp(48px, 6vw, 88px)`, `line-height: 1.02`, `letter-spacing: -0.03em`, `font-weight: 700`, `max-width: 12ch`.
- **Lead:** `clamp(18px, 2vw, 24px)`, `line-height: 1.55`, `max-width: 760px`.
- **Supporting:** `clamp(16px, 1.8vw, 20px)`, `line-height: 1.55`, `max-width: 640px`.

## 5. Брейкпоинты для CTA

- **Desktop (≥768px):** кнопки в одну строку (`flex-direction: row`), `gap: 12px`, высота `56px`.
- **Mobile (<768px):** кнопки в колонку (`flex-direction: column`), `align-items: stretch`, `width: 100%`, `max-width: 360px`, `gap: 10px`, высота `52px`.

## 6. Плоский стиль кнопок

- Убраны тяжёлые тени: `box-shadow: none` в обычном и hover.
- Primary: сплошной фон `var(--accent)`, hover — `var(--accent-hover)`.
- Ghost: фон `rgba(255,255,255,0.06)`, граница `1px solid rgba(255,255,255,0.22)`, hover — лёгкое усиление фона и границы.
- Transition только по `background-color`, `border-color`, `color`, `transform`.
- `:active` без заметного смещения (или минимально), без тяжёлого shadow.

## 7. Скрины

Рекомендуется вручную проверить и при необходимости снять скриншоты:

- **Desktop (≥1280px):** две кнопки в ряд, широкая колонка текста, supporting text не «столбиком».
- **Tablet (768–1279px):** кнопки в ряд (если помещаются), уменьшенные H1 и lead.
- **Mobile (<768px):** кнопки в колонку, компактный H1 и lead, supporting text читаемо.

---

Итог: hero приведён к плоскому стилю без смены структуры секций; вертикальный ритм, ширина колонки, CTA в ряд и отдельный блок supporting text соответствуют ТЗ.
