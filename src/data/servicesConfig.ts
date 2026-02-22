/**
 * Конфигуратор послуг: категорії, опції, ціни та терміни.
 * Всі цифри редагуються тут, без хардкоду в компонентах.
 */

export interface TimeRange {
  min: number;
  max: number;
}

export interface ServiceOption {
  id: string;
  label: string;
  description?: string;
  price: number;
  time: TimeRange;
  group: string;
  /** Опція доступна тільки якщо увімкнені всі з списку */
  dependsOn?: string[];
  /** Взаємовиключні: якщо ця увімкнена, інші вимикаються */
  excludes?: string[];
  /** Потрібна хоча б одна з опцій */
  requiresAny?: string[];
  /** При складних опціях не знижувати термін нижче minUrgentDays */
  complexityFlag?: boolean;
}

export interface ServicePreset {
  id: string;
  label: string;
  optionIds: string[];
}

export interface UrgencySettings {
  priceMultiplier: number;
  timeFactor: number;
  /** Мінімум днів при «Терміново» для категорії */
  minUrgentDaysDefault: number;
  /** Якщо є опція з complexityFlag — мінімум днів */
  minUrgentDaysWithComplexity?: number;
}

/** Формат у категорії з вибором формату (напр. Лендинг / Багатосторінковий) */
export interface ServiceFormatConfig {
  id: string;
  label: string;
  /** Назва базової послуги */
  title: string;
  baseFeatures?: string[];
  basePrice: number;
  baseTime: TimeRange;
  urgency: UrgencySettings;
  options: ServiceOption[];
  presets?: ServicePreset[];
  /** Багатосторінковий: у базу входить N сторінок */
  basePagesIncluded?: number;
  /** Ціна за додаткову сторінку (€) */
  pagePrice?: number;
  /** Термін за додаткову сторінку */
  pageTimeAdd?: TimeRange;
  defaultPages?: number;
  minPages?: number;
  maxPages?: number;
  /** Типи сайту (для UI, поки без коефіцієнта) */
  siteTypes?: { id: string; label: string }[];
}

export interface ServiceCategoryConfig {
  id: string;
  title: string;
  description: string;
  /** Коротка назва для quick card (1–2 рядки, однаковий стиль); якщо немає — title */
  cardTitle?: string;
  /** Короткий опис для картки (1–2 рядки); якщо немає — використовується description */
  shortDescription?: string;
  /** Бейдж на картці, напр. "Популярно", "Бізнес" */
  badge?: string;
  /** ID опцій для відображення на картці (перші 4–6); якщо немає — беруться перші 6 з options */
  keyOptionIds?: string[];
  /** Що входить у базу (список пунктів) — для категорій без formats */
  baseFeatures?: string[];
  basePrice: number;
  baseTime: TimeRange;
  urgency: UrgencySettings;
  options: ServiceOption[];
  presets?: ServicePreset[];
  /** Якщо задано — категорія має вибір формату (radio); basePrice/baseTime/options беруться з формату */
  formats?: ServiceFormatConfig[];
}

/** Фіксований курс для відображення орієнтовної суми в UAH (можна замінити на API) */
export const DEFAULT_EXCHANGE_RATE_UAH = 43.5;

export const SERVICES_CONFIG: ServiceCategoryConfig[] = [
  {
    id: "auto",
    title: "Врап-дизайн авто",
    cardTitle: "Врап-дизайн авто",
    description:
      "Дизайн оклейки авто під ваш бренд, кузов і задачу. Оберіть потрібні опції — система покаже орієнтовну ціну та термін.",
    shortDescription: "Дизайн оклейки під ваш бренд і кузов.",
    baseFeatures: [
      "1 концепція дизайну",
      "Базові види (ліва / права / перед / зад) у презентаційному вигляді",
      "1 раунд правок",
      "Підготовка прев'ю для погодження",
    ],
    basePrice: 290,
    baseTime: { min: 3, max: 5 },
    urgency: {
      priceMultiplier: 1.25,
      timeFactor: 0.7,
      minUrgentDaysDefault: 2,
      minUrgentDaysWithComplexity: 4,
    },
    options: [
      {
        id: "auto-extra-concept",
        label: "Додаткова концепція",
        price: 120,
        time: { min: 1, max: 2 },
        group: "Основне",
      },
      {
        id: "auto-extra-round",
        label: "Додатковий раунд правок",
        price: 60,
        time: { min: 1, max: 1 },
        group: "Основне",
      },
      {
        id: "auto-render",
        label: "Рендер / візуалізація (реалістичний preview)",
        price: 150,
        time: { min: 1, max: 2 },
        group: "Основне",
      },
      {
        id: "auto-print-mockup",
        label: "Макет для друку (print-ready)",
        price: 180,
        time: { min: 1, max: 2 },
        group: "Підготовка / Виробництво",
      },
      {
        id: "auto-cut-setup",
        label: "Розкрій по деталях кузова / підготовка по шаблону",
        price: 220,
        time: { min: 2, max: 4 },
        group: "Підготовка / Виробництво",
        dependsOn: ["auto-print-mockup"],
        complexityFlag: true,
      },
      {
        id: "auto-prepress-files",
        label: "Підготовка файлів під друкарню/плотер",
        price: 90,
        time: { min: 1, max: 1 },
        group: "Підготовка / Виробництво",
        dependsOn: ["auto-print-mockup"],
      },
      {
        id: "auto-adapt-second-car",
        label: "Адаптація під 2-й автомобіль (та ж стилістика)",
        price: 180,
        time: { min: 1, max: 2 },
        group: "Додатково",
      },
      {
        id: "auto-adapt-fleet",
        label: "Адаптація для флоту / серії (за 1 дод. одиницю)",
        price: 120,
        time: { min: 1, max: 1 },
        group: "Додатково",
      },
      {
        id: "auto-production-support",
        label: "Комунікація з друкарнею / виробництвом (супровід)",
        price: 70,
        time: { min: 0, max: 1 },
        group: "Додатково",
      },
      {
        id: "auto-source-files",
        label: "Вихідні файли (editable/source package)",
        price: 80,
        time: { min: 0, max: 0 },
        group: "Файли",
      },
    ],
    presets: [
      { id: "auto-quick", label: "Швидкий старт", optionIds: [] },
      {
        id: "auto-optimal",
        label: "Оптимальний",
        optionIds: ["auto-print-mockup", "auto-extra-round"],
      },
      {
        id: "auto-full",
        label: "Повний пакет",
        optionIds: [
          "auto-extra-concept",
          "auto-render",
          "auto-print-mockup",
          "auto-cut-setup",
          "auto-prepress-files",
          "auto-production-support",
          "auto-source-files",
        ],
      },
    ],
  },
  {
    id: "interior",
    title: "Дизайн інтер'єру",
    cardTitle: "Дизайн інтер'єру",
    description:
      "Підберіть рівень деталізації: від консультації та концепту до повного пакета з 3D, кресленнями і специфікацією.",
    shortDescription: "Від концепту до візуалізації та креслень.",
    baseFeatures: [
      "Бриф / коротка консультація",
      "Концепт-напрямок (стиль, настрій, референси)",
      "Базова планувальна ідея (1 варіант)",
      "1 раунд правок",
    ],
    basePrice: 350,
    baseTime: { min: 4, max: 7 },
    urgency: {
      priceMultiplier: 1.3,
      timeFactor: 0.75,
      minUrgentDaysDefault: 3,
      minUrgentDaysWithComplexity: 7,
    },
    options: [
      {
        id: "int-planning-2d",
        label: "Детальна планування (2D)",
        price: 180,
        time: { min: 2, max: 3 },
        group: "Концепт",
      },
      {
        id: "int-3d-basic",
        label: "3D-візуалізація (базова)",
        price: 250,
        time: { min: 2, max: 4 },
        group: "Концепт",
        excludes: ["int-3d-photo"],
      },
      {
        id: "int-3d-photo",
        label: "3D-візуалізація (фотореалістична)",
        price: 420,
        time: { min: 4, max: 7 },
        group: "Концепт",
        excludes: ["int-3d-basic"],
        complexityFlag: true,
      },
      {
        id: "int-extra-views",
        label: "Додаткові ракурси (за 1 ракурс)",
        price: 80,
        time: { min: 1, max: 1 },
        group: "Концепт",
        requiresAny: ["int-3d-basic", "int-3d-photo"],
      },
      {
        id: "int-materials",
        label: "Підбір матеріалів та кольорів",
        price: 120,
        time: { min: 1, max: 2 },
        group: "Концепт",
      },
      {
        id: "int-furniture-list",
        label: "Комплектація / список меблів та позицій",
        price: 180,
        time: { min: 2, max: 3 },
        group: "Підготовка",
      },
      {
        id: "int-tech-drawings",
        label: "Технічні креслення для реалізації",
        price: 350,
        time: { min: 4, max: 8 },
        group: "Підготовка",
        complexityFlag: true,
      },
      {
        id: "int-spec",
        label: "Специфікація / відомість позицій",
        price: 140,
        time: { min: 2, max: 3 },
        group: "Підготовка",
      },
      {
        id: "int-support",
        label: "Авторський супровід / консультаційний супровід (remote)",
        price: 120,
        time: { min: 0, max: 1 },
        group: "Додатково",
      },
      {
        id: "int-extra-round",
        label: "Додатковий раунд правок",
        price: 70,
        time: { min: 1, max: 1 },
        group: "Додатково",
      },
    ],
    presets: [
      { id: "int-quick", label: "Швидкий старт", optionIds: [] },
      {
        id: "int-optimal",
        label: "Оптимальний",
        optionIds: ["int-3d-basic", "int-materials", "int-extra-round"],
      },
      {
        id: "int-full",
        label: "Повний пакет",
        optionIds: [
          "int-planning-2d",
          "int-3d-photo",
          "int-materials",
          "int-furniture-list",
          "int-tech-drawings",
          "int-spec",
          "int-extra-round",
        ],
      },
    ],
  },
  {
    id: "graphic",
    title: "Логотип / айдентика",
    cardTitle: "Логотип / айдентика",
    description:
      "Від логотипа до розширеного бренд-набору: оберіть потрібні елементи, файли та рівень опрацювання.",
    shortDescription: "Логотип, кольори, шрифти та базова айдентика.",
    baseFeatures: [
      "Бриф / коротке інтерв'ю",
      "2 концепції логотипа",
      "2 раунди правок",
      "Фінальний логотип (PNG/JPG/SVG/PDF)",
      "Базові кольори (primary / secondary)",
      "Мінімальний набір для соцмереж (avatar + cover/preview)",
    ],
    basePrice: 220,
    baseTime: { min: 5, max: 10 },
    urgency: {
      priceMultiplier: 1.25,
      timeFactor: 0.75,
      minUrgentDaysDefault: 3,
      minUrgentDaysWithComplexity: 6,
    },
    options: [
      {
        id: "gr-extra-concepts",
        label: "+2 додаткові концепції",
        price: 120,
        time: { min: 2, max: 3 },
        group: "Основне",
      },
      {
        id: "gr-extra-round",
        label: "Додатковий раунд правок",
        price: 50,
        time: { min: 1, max: 1 },
        group: "Основне",
      },
      {
        id: "gr-source-pack",
        label: "Повний пакет вихідних файлів (AI/EPS + organised source)",
        price: 90,
        time: { min: 0, max: 1 },
        group: "Файли",
      },
      {
        id: "gr-palette",
        label: "Розширена палітра + правила використання",
        price: 80,
        time: { min: 1, max: 1 },
        group: "Основне",
      },
      {
        id: "gr-typography",
        label: "Підбір шрифтів + typographic hierarchy",
        price: 90,
        time: { min: 1, max: 1 },
        group: "Основне",
      },
      {
        id: "gr-pattern",
        label: "Brand pattern / фірмовий патерн",
        price: 120,
        time: { min: 1, max: 2 },
        group: "Додатково",
      },
      {
        id: "gr-mockups",
        label: "Мокапи (3 шт.)",
        price: 90,
        time: { min: 1, max: 2 },
        group: "Додатково",
      },
      {
        id: "gr-guide-mini",
        label: "Міні-гайдлайн (PDF, 6–10 стор.)",
        price: 180,
        time: { min: 2, max: 4 },
        group: "Додатково",
        excludes: ["gr-guide-full"],
      },
      {
        id: "gr-guide-full",
        label: "Розширений бренд-гайд (10–20+ стор.)",
        price: 350,
        time: { min: 4, max: 8 },
        group: "Додатково",
        excludes: ["gr-guide-mini"],
        complexityFlag: true,
      },
      {
        id: "gr-stationery",
        label: "Візитка / бланк / підпис email (basic stationery pack)",
        price: 120,
        time: { min: 1, max: 2 },
        group: "Додатково",
      },
      {
        id: "gr-social-pack",
        label: "Соцмережі пакет (templates/post covers)",
        price: 140,
        time: { min: 2, max: 3 },
        group: "Додатково",
      },
    ],
    presets: [
      { id: "gr-quick", label: "Швидкий старт", optionIds: [] },
      {
        id: "gr-optimal",
        label: "Оптимальний",
        optionIds: ["gr-source-pack", "gr-palette", "gr-extra-round"],
      },
      {
        id: "gr-full",
        label: "Повний пакет",
        optionIds: [
          "gr-extra-concepts",
          "gr-source-pack",
          "gr-palette",
          "gr-typography",
          "gr-pattern",
          "gr-mockups",
          "gr-guide-full",
          "gr-stationery",
          "gr-social-pack",
        ],
      },
    ],
  },
  {
    id: "print",
    title: "Поліграфія / вивіски",
    cardTitle: "Поліграфія / вивіски",
    description:
      "Калькулятор показує орієнтовну вартість дизайну та підготовки. Виготовлення / монтаж уточнюються після розмірів і техзавдання.",
    shortDescription: "Макети для друку, вивісок і виробництва.",
    baseFeatures: [
      "Бриф",
      "1 дизайн-концепт макета",
      "1 раунд правок",
      "Прев'ю для погодження",
    ],
    basePrice: 140,
    baseTime: { min: 2, max: 4 },
    urgency: {
      priceMultiplier: 1.25,
      timeFactor: 0.75,
      minUrgentDaysDefault: 1,
      minUrgentDaysWithComplexity: 3,
    },
    options: [
      {
        id: "pr-extra-concept",
        label: "Додатковий концепт",
        price: 70,
        time: { min: 1, max: 1 },
        group: "Основне",
      },
      {
        id: "pr-extra-round",
        label: "Додатковий раунд правок",
        price: 35,
        time: { min: 0, max: 1 },
        group: "Основне",
      },
      {
        id: "pr-prepress",
        label: "Prepress / підготовка до друку",
        price: 60,
        time: { min: 0, max: 1 },
        group: "Підготовка",
      },
      {
        id: "pr-adapt-3",
        label: "Адаптація під кілька форматів (до 3 форматів)",
        price: 80,
        time: { min: 1, max: 2 },
        group: "Підготовка",
      },
      {
        id: "pr-adapt-10",
        label: "Адаптація під серію форматів (4–10 форматів)",
        price: 160,
        time: { min: 2, max: 4 },
        group: "Підготовка",
      },
      {
        id: "pr-lightbox",
        label: "Підготовка макета для світлової вивіски (лицева панель / підсвітка)",
        price: 120,
        time: { min: 1, max: 2 },
        group: "Підготовка",
      },
      {
        id: "pr-tech-schema",
        label: "Технічна схема/розмітка для виробництва (без інженерного проекту)",
        price: 140,
        time: { min: 2, max: 3 },
        group: "Підготовка",
        complexityFlag: true,
      },
      {
        id: "pr-facade-mockup",
        label: "Візуалізація вивіски на фасаді / mockup",
        price: 100,
        time: { min: 1, max: 2 },
        group: "Додатково",
      },
      {
        id: "pr-materials",
        label: "Підбір матеріалів (акрил, ПВХ, композит, плівка) + рекомендації",
        price: 80,
        time: { min: 1, max: 1 },
        group: "Додатково",
      },
      {
        id: "pr-production-com",
        label: "Комунікація з виробництвом / друкарнею",
        price: 70,
        time: { min: 0, max: 1 },
        group: "Додатково",
      },
      {
        id: "pr-install-notes",
        label: "Монтажна специфікація / basic install notes",
        price: 90,
        time: { min: 1, max: 2 },
        group: "Додатково",
      },
    ],
    presets: [
      { id: "pr-quick", label: "Швидкий старт", optionIds: [] },
      {
        id: "pr-optimal",
        label: "Оптимальний",
        optionIds: ["pr-prepress", "pr-adapt-3", "pr-extra-round"],
      },
      {
        id: "pr-full",
        label: "Повний пакет",
        optionIds: [
          "pr-extra-concept",
          "pr-prepress",
          "pr-adapt-10",
          "pr-lightbox",
          "pr-tech-schema",
          "pr-facade-mockup",
          "pr-materials",
          "pr-production-com",
          "pr-install-notes",
        ],
      },
    ],
  },
  // Веб-дизайн / Маркетинг — два формати (лендинг / багатосторінковий)
  {
    id: "web",
    title: "Веб-дизайн / Маркетинг",
    cardTitle: "Веб-дизайн / маркетинг",
    description:
      "Зберіть потрібний формат: лендинг або багатосторінковий сайт, додайте контент, креативи для реклами та маркетингові опції. Ціна і термін оновлюються автоматично.",
    shortDescription: "Лендинги, сайти та креативи для реклами.",
    badge: "Digital",
    basePrice: 0,
    baseTime: { min: 0, max: 0 },
    urgency: { priceMultiplier: 1.25, timeFactor: 0.75, minUrgentDaysDefault: 3 },
    options: [],
    formats: [
      // ---------- ЛЕНДИНГ ----------
      {
        id: "landing",
        label: "Лендинг",
        title: "Лендинг (1 сторінка)",
        baseFeatures: [
          "Бриф / структура сторінки",
          "1 дизайн-концепт (desktop + mobile)",
          "До 8 блоків (базовий склад)",
          "1 раунд правок",
          "Figma-макет / або погоджений дизайн-пакет",
          "Базова CTA-структура (для заявки / продажу)",
        ],
        basePrice: 390,
        baseTime: { min: 5, max: 9 },
        urgency: {
          priceMultiplier: 1.25,
          timeFactor: 0.75,
          minUrgentDaysDefault: 3,
          minUrgentDaysWithComplexity: 6,
        },
        options: [
          { id: "wl-block", label: "Додатковий блок (за 1 блок)", price: 35, time: { min: 0, max: 1 }, group: "Контент" },
          { id: "wl-round", label: "Додатковий раунд правок", price: 70, time: { min: 1, max: 1 }, group: "Контент" },
          { id: "wl-copy", label: "Копірайтинг / тексти для лендингу (на основі брифу)", price: 180, time: { min: 2, max: 4 }, group: "Контент" },
          { id: "wl-seo-struct", label: "SEO-структура сторінки (H1-H3, meta, базова semantic structure)", price: 90, time: { min: 1, max: 1 }, group: "Контент" },
          { id: "wl-lang-adapt", label: "Адаптація під 2 мови (UI + структура, без повного перекладу)", price: 120, time: { min: 1, max: 2 }, group: "Контент" },
          { id: "wl-lang-full", label: "Повний переклад + адаптація контенту (за 1 мову)", price: 140, time: { min: 1, max: 3 }, group: "Контент" },
          { id: "wl-markup", label: "Верстка лендингу (responsive frontend)", price: 350, time: { min: 4, max: 8 }, group: "Реалізація", complexityFlag: true },
          { id: "wl-form", label: "Підключення форми заявки / email / месенджер CTA", price: 70, time: { min: 1, max: 1 }, group: "Реалізація", dependsOn: ["wl-markup"] },
          { id: "wl-anim", label: "Базова анімація/інтеракції", price: 120, time: { min: 1, max: 3 }, group: "Реалізація", dependsOn: ["wl-markup"] },
          { id: "wl-analytics", label: "Підключення аналітики (GA4 / Meta Pixel / basic events)", price: 90, time: { min: 1, max: 1 }, group: "Реалізація" },
          { id: "wl-seo-prep", label: "Базова SEO-підготовка перед запуском", price: 110, time: { min: 1, max: 2 }, group: "Реалізація" },
          { id: "wl-launch", label: "Публікація / запуск (домен, хостинг, basic deploy support)", price: 80, time: { min: 1, max: 1 }, group: "Реалізація", dependsOn: ["wl-markup"] },
          { id: "wl-creatives-3", label: "Креативи для реклами (3 шт: FB/IG)", price: 90, time: { min: 1, max: 2 }, group: "Маркетинг", excludes: ["wl-creatives-5"] },
          { id: "wl-creatives-5", label: "Креативи для реклами (5 шт: FB/IG)", price: 140, time: { min: 2, max: 3 }, group: "Маркетинг", excludes: ["wl-creatives-3"] },
          { id: "wl-social", label: "Пакет для соцмереж (аватар + обкладинка + 3 шаблони постів)", price: 120, time: { min: 1, max: 2 }, group: "Маркетинг" },
        ],
        presets: [
          { id: "wl-quick", label: "Швидкий старт", optionIds: ["wl-markup", "wl-form"] },
          { id: "wl-ad", label: "Рекламний", optionIds: ["wl-copy", "wl-markup", "wl-analytics", "wl-creatives-3"] },
          { id: "wl-premium", label: "Преміум", optionIds: ["wl-copy", "wl-lang-adapt", "wl-markup", "wl-anim", "wl-analytics", "wl-seo-prep", "wl-creatives-5", "wl-launch"] },
        ],
      },
      // ---------- БАГАТОСТОРІНКОВИЙ ----------
      {
        id: "multipage",
        label: "Багатосторінковий сайт",
        title: "Багатосторінковий сайт (site builder)",
        baseFeatures: [
          "Бриф + карта сайту (базова)",
          "Дизайн головної сторінки + 1 внутрішньої сторінки (desktop/mobile)",
          "Базова UI-система (кнопки, форми, відступи, типографіка)",
          "1 раунд правок",
        ],
        basePrice: 650,
        baseTime: { min: 8, max: 14 },
        urgency: {
          priceMultiplier: 1.25,
          timeFactor: 0.78,
          minUrgentDaysDefault: 6,
          minUrgentDaysWithComplexity: 10,
        },
        basePagesIncluded: 2,
        pagePrice: 80,
        pageTimeAdd: { min: 1, max: 2 },
        defaultPages: 5,
        minPages: 2,
        maxPages: 25,
        siteTypes: [
          { id: "corp", label: "Корпоративний" },
          { id: "portfolio", label: "Портфоліо" },
          { id: "service", label: "Послуги / сервіс" },
          { id: "catalog", label: "Каталог (без e-commerce)" },
        ],
        options: [
          { id: "wm-round", label: "Додатковий раунд правок", price: 90, time: { min: 1, max: 2 }, group: "Контент" },
          { id: "wm-copy-5", label: "Копірайтинг для сайту (до 5 сторінок)", price: 280, time: { min: 3, max: 6 }, group: "Контент" },
          { id: "wm-copy-page", label: "Копірайтинг (додатково за сторінку)", price: 60, time: { min: 1, max: 1 }, group: "Контент" },
          { id: "wm-lang-adapt", label: "Адаптація під 2 мови (структура + UI)", price: 180, time: { min: 2, max: 4 }, group: "Контент" },
          { id: "wm-lang-full", label: "Повний переклад + адаптація контенту (за 1 мову)", price: 220, time: { min: 3, max: 6 }, group: "Контент" },
          { id: "wm-markup", label: "Верстка / збірка сайту (responsive frontend / builder implementation)", price: 550, time: { min: 6, max: 12 }, group: "Реалізація", complexityFlag: true },
          { id: "wm-cms", label: "CMS / editable sections (basic)", price: 220, time: { min: 2, max: 4 }, group: "Реалізація", dependsOn: ["wm-markup"] },
          { id: "wm-forms", label: "Форми / заявки / квіз (basic lead form)", price: 120, time: { min: 1, max: 3 }, group: "Реалізація", dependsOn: ["wm-markup"] },
          { id: "wm-anim", label: "Базова анімація/інтеракції", price: 180, time: { min: 2, max: 4 }, group: "Реалізація", dependsOn: ["wm-markup"] },
          { id: "wm-seo", label: "SEO-база (meta, headings, sitemap, robots, basic on-page setup)", price: 160, time: { min: 2, max: 3 }, group: "Реалізація" },
          { id: "wm-analytics", label: "Аналітика (GA4 + Meta Pixel + events basic)", price: 120, time: { min: 1, max: 2 }, group: "Реалізація" },
          { id: "wm-launch", label: "Публікація / запуск", price: 100, time: { min: 1, max: 2 }, group: "Реалізація", dependsOn: ["wm-markup"] },
          { id: "wm-creatives-3", label: "Креативи для реклами (3 шт FB/IG)", price: 90, time: { min: 1, max: 2 }, group: "Маркетинг", excludes: ["wm-creatives-5"] },
          { id: "wm-creatives-5", label: "Креативи для реклами (5 шт FB/IG)", price: 140, time: { min: 2, max: 3 }, group: "Маркетинг", excludes: ["wm-creatives-3"] },
          { id: "wm-social", label: "Пакет соцмереж (аватар + обкладинка + шаблони)", price: 150, time: { min: 2, max: 3 }, group: "Маркетинг" },
          { id: "wm-support", label: "Місячний супровід (контент/правки/підтримка, basic)", price: 220, time: { min: 0, max: 0 }, group: "Додатково" },
          { id: "wm-landing-pack", label: "Лендінг-пакет для реклами (додаткова рекламна сторінка)", price: 220, time: { min: 2, max: 4 }, group: "Додатково" },
        ],
        presets: [
          { id: "wm-biz", label: "Бізнес-старт", optionIds: ["wm-markup", "wm-forms", "wm-launch"] },
          { id: "wm-corp", label: "Корпоративний", optionIds: ["wm-copy-5", "wm-markup", "wm-seo", "wm-analytics", "wm-launch"] },
          { id: "wm-marketing", label: "Маркетинг+", optionIds: ["wm-markup", "wm-seo", "wm-analytics", "wm-creatives-5", "wm-social", "wm-landing-pack"] },
        ],
      },
    ],
  },
];

export function getCategoryById(id: string): ServiceCategoryConfig | undefined {
  return SERVICES_CONFIG.find((c) => c.id === id);
}
