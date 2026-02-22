# Post-cleanup check (без зміни дизайну)

## 1. Перевірка проекту

| Перевірка | Результат |
|-----------|-----------|
| **TypeScript** (`npx tsc --noEmit`) | ✓ Без помилок |
| **Build** (`npm run build`) | ✓ Збірка пройшла успішно (Next.js 16.1.6, Turbopack) |
| **Посилання на видалені шляхи** | ✓ У `src` немає згадок видалених файлів/шляхів |

Пошук у `src` за зразками: `clients.ua`, `/clients/`, `/pakety/car-`, `icon_cursor`, `icon_openai`, `vercel.svg`, `next.svg`, `file.svg`, `window.svg`, `globe.svg`, `Hero/LampEffect`, `Hero/LanguageDock`, імпорт `Hero` — **збігів не знайдено**. Бітих імпортів після cleanup немає.

---

## 2. Топ-20 найважчих файлів у `public/img` (за розміром)

Корінь `public/img/` і підкаталог `public/img/pakety/`, відсортовано за розміром (спадання):

| № | Файл | Розмір |
|---|------|--------|
| 1 | img/interior.png | ~2.08 MB |
| 2 | img/portrait.png | ~1.98 MB |
| 3 | img/pakety/interior.png | ~1.85 MB |
| 4 | img/pakety/web.png | ~1.82 MB |
| 5 | img/cv cacual.png | ~1.82 MB |
| 6 | img/pakety/graphic.png | ~1.79 MB |
| 7 | img/pakety/print.png | ~1.68 MB |
| 8 | img/safari.jpg | ~1.42 MB |
| 9 | img/pakety/auto.png | ~1.40 MB |
| 10 | img/1644510464_2-abrakadabra-fun-p-mashina-bez-fona-vid-sverkhu-2.png | ~1.27 MB |
| 11 | img/tepa fix2.jpg | ~1.13 MB |
| 12 | img/wraptika_logo.png | ~1.02 MB |
| 13 | img/tepa fix.jpg | ~1.00 MB |
| 14 | img/maxvoron_clean.png | ~696 KB |
| 15 | img/2dd80e3beb7280698aa0dbc92e5914d4.jpg | ~684 KB |
| 16 | img/b6ebf590-c853-11eb-86c2-4fa45399ae39-1.ATHH-2-suites with northern lights.avif | ~217 KB |
| 17 | img/ski.jpg | ~216 KB |
| 18 | img/splash_hero_tone.webp | ~187 KB |
| 19 | img/image.png | ~160 KB |
| 20 | img/png-klev-club-qi4k-p-avtomobil-sverkhu-png-5.png | ~139 KB |

Секція «Пакети та послуги» використовує тільки **img/pakety/** (auto.png, interior.png, graphic.png, print.png, web.png).

---

## 3. Використання на першому екрані та у перших 2–3 секціях

- **Перший екран (Hero):** з `public/img` використовується лише **`/img/maxvoron_clean.png`** (~696 KB) у `HeroSection` (Next/Image, priority).
- **Перші 2–3 секції сторінки:** порядок — HeroSection → ManSection → CompetenciesSection. Зображень з `public/img` тут лише одне — **maxvoron_clean.png** на першому екрані. ManSection і CompetenciesSection зображень з `/img` не підвантажують.

Підсумок: на перший екран і в перші 2–3 секції потрапляє один важкий файл — **maxvoron_clean.png** (~696 KB); решта тяжких файлів (interior, portrait, pakety/*, safari тощо) йдуть у нижні секції (Проєкти, Пакети, PricingTable) або в даних проєктів.

---

## 4. .gitignore

**Що вже було (залишено без змін):**  
`/node_modules`, `/.next/`, `/out/`, `/build`, `.DS_Store`, `*.pem`, `npm-debug.log*`, `yarn-debug.log*`, `yarn-error.log*`, `.env*`, `.vercel`, `*.tsbuildinfo`, `next-env.d.ts`, `/coverage`, `.pnp`, `.yarn/*` тощо.

**Додано:**
- **`.turbo`** — кеш Turborepo/Turbopack.
- **`/export`**, **`/tmp`**, **`.cache`** — тимчасові експорти та кеші (опційно, щоб не комітити випадкові артефакти).

Робочі файли та ассети з репозиторію не видалялись, змінені лише правила ігнору.

---

**Підсумок:** типчекі та збірка проходять, бітих імпортів і посилань на видалені шляхи немає. Топ важких файлів у `public/img` і їх використання на першому екрані/секціях описані вище. .gitignore доповнено виключеннями для кешів і тимчасових каталогів.
