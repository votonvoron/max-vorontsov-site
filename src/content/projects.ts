/**
 * Дані проєктів для галереї (Pinterest-style masonry).
 * media: "image" | "video"
 * aspect: опційно — для варіації висоти карток (напр. "4/5", "1/1", "16/9")
 */
export interface MediaItem {
  id: string;
  media: "image" | "video";
  src: string;
  title: string;
  desc?: string;
  aspect?: string;
}

export const mediaItems: MediaItem[] = [
  {
    id: "1",
    media: "image",
    src: "/img/maxvoron_clean.png",
    title: "Проєкт 1",
    desc: "Короткий опис першого проєкту.",
    aspect: "3/4",
  },
  {
    id: "2",
    media: "image",
    src: "/icons/icon_wraptika.svg",
    title: "Проєкт 2",
    desc: "Брендинг та візуалізація.",
    aspect: "1/1",
  },
  {
    id: "3",
    media: "image",
    src: "/icons/icon_figma.svg",
    title: "Проєкт 3",
    desc: "Графічний дизайн та макети.",
    aspect: "4/5",
  },
  {
    id: "4",
    media: "image",
    src: "/icons/icon_voron.svg",
    title: "Проєкт 4",
    desc: "Wrap-дизайн та оклейка авто.",
    aspect: "16/9",
  },
  {
    id: "5",
    media: "image",
    src: "/icons/icon_corel.svg",
    title: "Проєкт 5",
    desc: "Друкована продукція.",
    aspect: "1/1",
  },
  {
    id: "6",
    media: "image",
    src: "/icons/icon_3dsmax.svg",
    title: "Проєкт 6",
    desc: "3D візуалізація інтер'єру.",
    aspect: "4/5",
  },
  {
    id: "7",
    media: "image",
    src: "/icons/icon_vray.svg",
    title: "Проєкт 7",
    desc: "Рендеринг та візуалізація.",
    aspect: "3/4",
  },
  {
    id: "8",
    media: "image",
    src: "/icons/icon_archicad.svg",
    title: "Проєкт 8",
    desc: "Архітектурна візуалізація.",
    aspect: "16/9",
  },
];
