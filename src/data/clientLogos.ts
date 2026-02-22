/**
 * Client logos for LogoCarousel. Paths point to public/logo/*.svg
 */
export interface ClientLogoItem {
  id: string;
  name: string;
  src: string;
}

export const clientLogos: ClientLogoItem[] = [
  { id: "ats", name: "ATS", src: "/logo/ats.svg" },
  { id: "biol", name: "BIOL", src: "/logo/biol.svg" },
  { id: "forsar", name: "Forsar", src: "/logo/forsar.svg" },
  { id: "iclub", name: "iClub", src: "/logo/iclub.svg" },
  { id: "oil-transit", name: "Oil Transit", src: "/logo/oil-transit.svg" },
  { id: "water-for-life", name: "Water for Life", src: "/logo/water-for-life.svg" },
  { id: "77-rally-team", name: "77 Rally Team", src: "/logo/77-rally-team.svg" },
  { id: "tuman-lounge", name: "Tuman Lounge", src: "/logo/tuman-lounge.svg" },
  { id: "ring-group", name: "Ring Group", src: "/logo/ring-group.svg" },
  { id: "agroimpuls", name: "Agroimpuls", src: "/logo/agroimpuls.svg" },
  { id: "poruch", name: "Poruch", src: "/logo/poruch.svg" },
  { id: "zd", name: "ZD", src: "/logo/zd.svg" },
  { id: "melitopol", name: "Melitopol", src: "/logo/melitopol.svg" },
];

/** Персональні проєкти / конкурс — без логотипів */
export const CLIENTS_EXTRA: { name: string; work: string }[] = [
  { name: "Максим Коваль", work: "Дизайн авто · оклейка (wrap)" },
  { name: "Сергій Кривцов", work: "Дизайн авто · оклейка (wrap)" },
  { name: "Департамент поліції України", work: "Конкурс — концепт-дизайн службових авто (ліврея)" },
];
