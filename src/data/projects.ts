/**
 * Дані проєктів. 16 карточек, картинки з /public/img/ по кругу.
 * Исключены: maxvoron_clean, portrait, splash_hero_tone.
 */
const EXCLUDED = ["maxvoron_clean.png", "portrait.png", "splash_hero_tone.webp"];

const ALL_IMG_FILES = [
  "01a1a357f7bd3308fce1a500b4808817.jpg",
  "16256-114201-f75167777_4K.avif",
  "2dd80e3beb7280698aa0dbc92e5914d4.jpg",
  "IMAGE 2025-10-22 21:07:09.jpg",
  "IMAGE 2025-10-27 20:08:23.jpg",
  "b3f4ec9257d163eeb08a377ff901a38c.jpg",
  "b6ebf590-c853-11eb-86c2-4fa45399ae39-1.ATHH-2-suites with northern lights.avif",
  "c8553a75357c12631ab50ace9d8ec734.jpg",
  "crashed_ice.jpeg",
  "cv cacual.png",
  "daa7c06286ccf803d3c848ae6697dabc.jpg",
  "f69fa0744e3828da3fb822594b2d45c9.jpg",
  "goggles.jpg",
  "interior.png",
  "lamborghini.jpeg",
  "safari.jpg",
  "ski.jpg",
  "tepa fix.jpg",
  "tepa fix2.jpg",
  "unnamed.jpg",
  "wraptika_logo.png",
].filter((f) => !EXCLUDED.some((ex) => f.toLowerCase().includes(ex.toLowerCase())));

const IMG_PATHS = ALL_IMG_FILES.map((f) => `/img/${encodeURIComponent(f)}`);

const DESCRIPTIONS = [
  "Брендинг / візуалізація / wrap-дизайн",
  "Графічний дизайн та макети",
  "Айдентика / логотип",
  "3D візуалізація інтер'єру",
  "Wrap-дизайн та оклейка авто",
  "Друкована продукція",
  "Рекламні матеріали",
  "Брендинг та візуалізація",
  "Візуалізація міського розвитку",
  "Дизайн інтер'єру",
  "Архітектурна візуалізація",
  "Корпоративний стиль",
  "Упаковка та презентація",
  "Рендеринг та візуалізація",
  "Брендинг / wrap / реклама",
  "Дизайн для виробництва",
];

export interface Project {
  id: string;
  title: string;
  desc: string;
  cover: string;
  images: string[];
}

export const projects: Project[] = Array.from({ length: 16 }, (_, idx) => {
  const cover = IMG_PATHS[idx % IMG_PATHS.length];
  const startIdx = IMG_PATHS.indexOf(cover);
  const images: string[] = [];
  for (let i = 0; i < 6; i++) {
    images.push(IMG_PATHS[(startIdx + i) % IMG_PATHS.length]);
  }
  return {
    id: `projekt-${String(idx + 1).padStart(2, "0")}`,
    title: `Проєкт ${String(idx + 1).padStart(2, "0")}`,
    desc: DESCRIPTIONS[idx % DESCRIPTIONS.length],
    cover,
    images,
  };
});

export function getRotatedImages(project: Project): string[] {
  return project.images;
}
