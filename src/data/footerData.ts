/**
 * Дані для футера: навігація, послуги, контакти, соцмережі.
 * Посилання — якорі на секції та placeholder для зовнішніх.
 */

export const FOOTER_NAV = [
  { label: "Про мене", href: "#about" },
  { label: "Як я працюю", href: "#yak-pratsyuyu" },
  { label: "Компетенції", href: "#competencies" },
  { label: "Клієнти", href: "#clients" },
  { label: "Проєкти", href: "#proekty" },
  { label: "Пакети та послуги", href: "#pakety" },
  { label: "Відгуки", href: "#vidguky" },
  { label: "Контакти", href: "#contact" },
] as const;

export const FOOTER_SERVICES = [
  { label: "Врап-дизайн авто", href: "#pakety" },
  { label: "Дизайн інтер'єру", href: "#pakety" },
  { label: "Логотип / айдентика", href: "#pakety" },
  { label: "Поліграфія / вивіски", href: "#pakety" },
  { label: "Web / UI", href: "#pakety" },
  { label: "Консультація", href: "#contact" },
] as const;

export const FOOTER_QUICK_START = [
  { label: "Що потрібно для старту проєкту", href: "#contact" },
  { label: "Надіслати референси", href: "#contact" },
  { label: "Запит на прорахунок", href: "#contact" },
  { label: "Формат співпраці", href: "#contact" },
  { label: "FAQ", href: "#" },
] as const;

export const CONTACT_EMAIL = "votonvoron@gmail.com";
export const CONTACT_PHONE = "+358 40 123 4567"; // placeholder
export const CONTACT_LOCATION = "Finland / Rovaniemi";
export const CONTACT_WORK_MODE = "Remote / EU / On-site by request";
export const CONTACT_HOURS = "Пн–Пт 10:00–18:00 (EET)"; // placeholder

export const FOOTER_SOCIAL = [
  { id: "telegram", label: "Telegram", href: "https://t.me/", icon: "telegram" },
  { id: "whatsapp", label: "WhatsApp", href: "https://wa.me/", icon: "whatsapp" },
  { id: "instagram", label: "Instagram", href: "https://www.instagram.com/", icon: "instagram" },
  { id: "facebook", label: "Facebook", href: "https://www.facebook.com/", icon: "facebook" },
  { id: "behance", label: "Behance", href: "https://www.behance.net/", icon: "behance" },
] as const;

export const CTA_TITLE = "Є задача? Давайте обговоримо";
export const CTA_SUBTITLE =
  "Дизайн, брендинг, wrap, інтер'єри — від концепції до файлів під виробництво. Напишіть або залиште заявку.";
export const CTA_BTN_MESSENGER = "Написати в месенджер";
export const CTA_BTN_QUOTE = "Отримати розрахунок";
export const QR_TITLE = "Зберегти контакт";
export const QR_SUBTITLE = "Скануйте QR, щоб додати мій контакт у телефон";
export const QR_VCARD_LABEL = "vCard / Контакти";

export const TRUST_LINES = [
  "15+ років досвіду",
  "Дизайн / брендинг / маркетинг / реалізація",
  "Працюю з малим і середнім бізнесом",
  "RU / UA / EN",
] as const;

export const COPYRIGHT = "© 2026 Maxim Vorontsov / Wraptika";
export const LINK_PRIVACY = "/privacy"; // placeholder
export const LINK_TERMS = "/terms"; // placeholder
export const LINK_SITEMAP = "/sitemap"; // placeholder
