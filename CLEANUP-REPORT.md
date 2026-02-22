# Звіт про очищення проекту (невикористані файли)

## Що видалено і чому

### 1. Public — стандартні іконки Next.js/Vercel (не використовуються в коді)
- **public/vercel.svg** — дефолтний лого Vercel, у проєкті не підключений.
- **public/next.svg** — дефолтний лого Next.js, не підключений.
- **public/file.svg**, **public/window.svg**, **public/globe.svg** — іконки не згадуються в `src`.

### 2. Public/icons — невикористані іконки
- **public/icons/icon_cursor.svg** — у `content/projects.ts` і галереї використовуються лише: icon_wraptika, icon_figma, icon_voron, icon_corel, icon_3dsmax, icon_vray, icon_archicad.
- **public/icons/icon_openai.svg** — аналогічно, у коді не використовується.

### 3. Public/pakety/ (каталог у корені public)
У коді використовується лише **public/img/pakety/** (auto.png, interior.png, graphic.png, print.png, web.png) для карток у ServiceConfigurator.  
Каталог **public/pakety/** (car-basic.png, car-balanced.png, car-pro.png тощо) ніде не підключений. Видалено всі файли з нього:
- balanced.png, basic.png, pro.png  
- car-balanced.png, car-basic.png, car-pro.png  

Порожню папку `public/pakety/` видалено.

### 4. Public/clients/ та src/data/clients.ua.json
- Секція «Клієнти» бере дані з **@/data/clientLogos** і показує логотипи з **public/logo/*.svg**.  
- Файл **src/data/clients.ua.json** у поточному коді не імпортується (раніше використовувався старим варіантом секції).  
- Усі файли в **public/clients/** (PNG/WebP логотипи та _placeholder.svg) посилались лише з цього JSON. Оскільки JSON не використовується, видалено:
  - **src/data/clients.ua.json**
  - усі файли в **public/clients/** (77-rally-team.png, biol.png, ring-group.png, ats@*, forsar@*, iclub@*, oil-transit@*, _placeholder.svg).

Порожню папку `public/clients/` видалено.

### 5. Компоненти Hero — дублікати / невикористані
Головна сторінка використовує **HeroSection**, а не старий компонент Hero. У папці **src/components/Hero/** залишено лише **TopNav.tsx** (його імпортує HeroSection). Видалено:
- **src/components/Hero/Hero.tsx** — ніде не імпортується (на сторінці тільки HeroSection).
- **src/components/Hero/LampEffect.tsx** — експорт є, але компонент ніде не імпортується.
- **src/components/Hero/LanguageDock.tsx** — дублікат; у HeroSection використовується **@/components/LanguageDock** (кореневий), не Hero/LanguageDock.

---

## Що не чіпали (залишено навмисно)

- **public/img/** — усі зображення залишено: вони підключені в `data/projects.ts`, HeroSection (maxvoron_clean.png), PricingTable, ServiceConfigurator (img/pakety/*).
- **public/logo/** — усі SVG логотипи клієнтів використовуються в `clientLogos.ts` і відгуках.
- **public/flags/** — ua.svg, en.svg, fi.svg використовуються в LanguageDock.
- **MasonryGallery.tsx** і **content/projects.ts** (mediaItems) — зараз на головній використовується ProjectsGrid + data/projects, але MasonryGallery/mediaItems можуть знадобитись для інших сторінок або майбутнього функціоналу; не видалялись.
- **Секції-заглушки** (YakPracyuyuSection, VidgukySection, ProMeneSection, KontaktSection, KliyentySection) — не видалялись, можуть використовуватись при зміні структури сторінки.
- **CV-Maxim-November-icons.pdf** — посилається з HeroSection (кнопка «Завантажити резюме»).
- Папка **.next** — кеш збірки; при потребі її можна очистити вручну (`rm -rf .next`), перезапуск dev перезбере її.

---

## Підсумок

- Видалено: 7 файлів у корені/іконках public, 6 файлів у public/pakety/, 28 файлів у public/clients/, 1 JSON у src/data, 3 компоненти в src/components/Hero/.
- Сайт продовжує працювати: логотипи клієнтів з `/logo/*.svg`, картки пакетів з `/img/pakety/`, перший екран — HeroSection з TopNav і LanguageDock з кореня.
- Порожні каталоги `public/pakety/` та `public/clients/` видалено.
