# Промежуточная оптимизация производительности (dev)

## Что было сделано (без изменения дизайна и структуры)

### 1. Первый экран (Hero)
- **InteractiveNebulaShader**: в dev снижен `pixelRatio` до max 1.5 (меньше пикселей для WebGL).
- **InteractiveNebulaShader**: обновление мыши вынесено в `requestAnimationFrame` (один раз за кадр), listener с `{ passive: true }`.

### 2. Scroll и события
- **ServiceConfigurator**: обработчик scroll вызывается через `requestAnimationFrame`, чтобы не дергать `setState` на каждый scroll event.
- **MasonryGallery**: resize обрабатывается через rAF и обновляет `isMobile` только при реальной смене порога 768px; listener с `{ passive: true }`.

### 3. Hover и анимации
- **GlowButton**: mousemove обновляет позицию glow через rAF и `{ passive: true }`.
- **GlowButton**: заменен `transition-all` на `transition-[background-color,border-color]`, чтобы не анимировать лишние свойства.

### 4. Что не трогали
- Структуру секций, тексты, порядок блоков.
- Стилистику (цвета, скругления, синий акцент).
- Логику меню, языков, контактов, пакетов.
- Карусель отзывов (animation: marquee) и остальные CSS-анимации.
- Блок `.apl-car-shadow` с `filter: blur(52px)` (один элемент, оставлен как есть).

---

## Тяжёлые ассеты (рекомендации на потом)

В `public/img/` самые тяжёлые файлы по размеру:
- `interior.png` ~2.1 MB  
- `portrait.png` ~2.0 MB  
- `cv cacual.png` ~1.8 MB  
- `1644510464_2-abrakadabra-fun-p-mashina-bez-fona-vid-sverkhu-2.png` ~1.3 MB  
- `safari.jpg` ~1.4 MB  
- `tepa fix2.jpg` ~1.1 MB  
- `tepa fix.jpg` ~1.0 MB  
- `wraptika_logo.png` ~1.0 MB  
- `maxvoron_clean.png` ~696 KB (используется в Hero; уже через Next/Image с priority)

Рекомендация: на финальном этапе сжать PNG/JPG (например, через sharp, ImageOptim или next/image с фиксированными размерами) и при необходимости ресайзить до нужного отображения (например, 1024–1200 px по длинной стороне для карточек).

---

## Кэш dev

- Папка `.next` может разрастаться (сейчас ~928 MB). Для «чистого» запуска: `rm -rf .next` и снова `npm run dev`.

---

## Дальнейшие шаги (опционально)

1. Сжатие и ресайз тяжёлых изображений в `public/img` под реальные размеры отображения.
2. Рассмотреть отключение или упрощение Nebula shader в dev через переменную окружения (например, статичный градиент вместо WebGL).
3. При необходимости — виртуализация списка карточек в карусели отзывов (если карточек станет очень много).
