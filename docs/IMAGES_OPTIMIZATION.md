# Оптимизация изображений (рекомендации на потом)

## Где уже используется next/image
- `HeroSection.tsx` — `/img/maxvoron_clean.png` (priority)
- `TestimonialsSection.tsx` — аватарки отзывов
- `MasonryGallery.tsx` — галерея проектов (sizes, unoptimized для SVG)
- `GalleryModal.tsx` — модалка галереи
- `projects/[id]/page.tsx` — слайдер проекта
- `LanguageDock.tsx` — флаги
- `PricingTable.tsx` — часть картинок через Image

## Куда можно перейти на next/image
- `GalleryCard.tsx` — сейчас `<img src={cover} alt={title}>` → заменить на `next/image` с width/height или fill + sizes.
- `ServiceConfigurator.tsx` — карточки категорий используют `<img>` для CARD_MEDIA_IMAGE (pakety: auto.png, interior.png, graphic.png, print.png, web.png); при необходимости заменить на next/image.
- `LogoCarousel.tsx` — логотипы через `<img>` и mask; для next/image нужна осторожность из‑за mask-image с url().

## Самые тяжёлые файлы (рекомендуется сжать отдельным этапом)
- `/img/maxvoron_clean.png` — герой, выше всего приоритет.
- Фото проектов в `/public/img/`: много .jpg и .avif (4K, IMAGE *.jpg) — проверить размеры и при необходимости сжать/конвертировать в WebP с fallback.
- PricingTable: `1644510464_2-abrakadabra-fun-p-mashina-bez-fona-vid-sverkhu-2.png`, `image.png`, `png-klev-club-qi4k-p-avtomobil-sverkhu-png-5.png` — кандидаты на сжатие.
- Пакеты: `/img/pakety/*.png` — при возможности конвертировать в WebP или уменьшить разрешение.

Контент и пути не менялись — только список для последующей оптимизации.
