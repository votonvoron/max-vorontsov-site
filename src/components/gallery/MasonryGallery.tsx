"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import Image from "next/image";
import GalleryModal from "./GalleryModal";
import type { MediaItem } from "@/content/projects";

const FONT =
  'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif';

interface MasonryGalleryProps {
  items: MediaItem[];
}

function MasonryCard({
  item,
  isMobile,
  onClick,
}: {
  item: MediaItem;
  isMobile: boolean;
  onClick: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || item.media !== "video") return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.play().catch(() => {});
          } else {
            el.pause();
          }
        });
      },
      { rootMargin: "50px", threshold: 0.25 }
    );

    observer.observe(el);
    return () => {
      el.pause();
      observer.disconnect();
    };
  }, [item.media]);

  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full text-left rounded-2xl overflow-hidden border border-white/10 bg-white/[0.03] shadow-sm hover:shadow-md transition-shadow break-inside-avoid group block"
    >
      <div
        className="relative w-full overflow-hidden"
        style={{
          aspectRatio: item.aspect?.replace("/", " / ") ?? "4 / 5",
        }}
      >
        {item.media === "image" ? (
          <Image
            src={item.src}
            alt={item.title}
            width={400}
            height={500}
            className="w-full h-auto object-cover"
            unoptimized={item.src.endsWith(".svg")}
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />
        ) : (
          <video
            ref={videoRef}
            src={item.src}
            muted
            loop
            playsInline
            className="w-full h-auto object-cover"
          />
        )}

        {/* Overlay — hover (desktop) / всегда (mobile) */}
        <div
          className={`absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/80 via-black/40 to-transparent p-3 md:p-4 transition-opacity ${
            isMobile ? "opacity-80" : "opacity-0 group-hover:opacity-100"
          }`}
        >
          <h3 className="text-white font-semibold text-base sm:text-lg line-clamp-1">
            {item.title}
          </h3>
          {item.desc && (
            <p className="text-white/75 text-xs sm:text-sm mt-1 line-clamp-2">
              {item.desc}
            </p>
          )}
        </div>
      </div>
    </button>
  );
}

export default function MasonryGallery({ items }: MasonryGalleryProps) {
  const [modalItem, setModalItem] = useState<MediaItem | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const MOBILE_BP = 768;
    let rafId = 0;
    const check = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        setIsMobile((prev) => {
          const next = window.innerWidth < MOBILE_BP;
          return next !== prev ? next : prev;
        });
      });
    };
    check();
    window.addEventListener("resize", check, { passive: true });
    return () => {
      window.removeEventListener("resize", check);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const openModal = useCallback((item: MediaItem, index: number) => {
    setModalItem(item);
    setCurrentIndex(index);
  }, []);

  const closeModal = useCallback(() => setModalItem(null), []);

  const goPrev = useCallback(() => {
    if (currentIndex > 0) setCurrentIndex((i) => i - 1);
  }, [currentIndex]);

  const goNext = useCallback(() => {
    if (currentIndex < items.length - 1) setCurrentIndex((i) => i + 1);
  }, [currentIndex, items.length]);

  const goToIndex = useCallback((idx: number) => {
    setCurrentIndex(idx);
  }, []);

  const currentItem = modalItem ? items[currentIndex] ?? modalItem : null;

  return (
    <div
      className="w-full"
      style={{
        fontFamily: FONT,
        ["--gallery-gap"]: "16px",
      } as React.CSSProperties}
    >
      <div
        className="columns-2 sm:columns-3 lg:columns-4"
        style={{ gap: "var(--gallery-gap)" }}
      >
        {items.map((item, i) => (
          <div
            key={item.id}
            className="break-inside-avoid"
            style={{ marginBottom: "var(--gallery-gap)" }}
          >
            <MasonryCard
              item={item}
              isMobile={isMobile}
              onClick={() => openModal(item, i)}
            />
          </div>
        ))}
      </div>

      {modalItem && (
        <GalleryModal
          item={currentItem}
          currentIndex={currentIndex}
          items={items}
          onClose={closeModal}
          onPrev={goPrev}
          onNext={goNext}
          onGoToIndex={goToIndex}
        />
      )}
    </div>
  );
}
