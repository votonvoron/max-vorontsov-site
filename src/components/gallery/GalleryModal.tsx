"use client";

import { useEffect, useCallback } from "react";
import Image from "next/image";
import type { MediaItem } from "@/content/projects";

interface GalleryModalProps {
  item: MediaItem | null;
  currentIndex: number;
  items: MediaItem[];
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onGoToIndex?: (index: number) => void;
}

export default function GalleryModal({
  item,
  currentIndex,
  items,
  onClose,
  onPrev,
  onNext,
  onGoToIndex,
}: GalleryModalProps) {
  const handleEsc = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose]
  );

  useEffect(() => {
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleEsc);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEsc);
    };
  }, [handleEsc]);

  if (!item) return null;

  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex < items.length - 1;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      aria-modal
      aria-labelledby="modal-title"
    >
      {/* Overlay — клик закрывает */}
      <div
        className="absolute inset-0 bg-black/60"
        onClick={onClose}
        aria-hidden
      />

      {/* Контент модалки */}
      <div
        className="relative z-10 w-full max-w-4xl max-h-[90vh] flex flex-col bg-[#0a0a0a] rounded-xl border border-white/10 overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Кнопка закрытия */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-10 h-10 flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
          aria-label="Закрити"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>

        {/* Медиа */}
        <div className="relative flex-1 flex items-center justify-center min-h-0 bg-black/30">
          {item.media === "image" ? (
            <div className="relative w-full h-full min-h-[200px] flex items-center justify-center p-4">
              <Image
                src={item.src}
                alt={item.title}
                width={1200}
                height={800}
                className="max-w-full max-h-[70vh] w-auto h-auto object-contain"
                unoptimized={item.src.endsWith(".svg")}
              />
            </div>
          ) : (
            <video
              src={item.src}
              controls
              autoPlay
              muted
              loop
              playsInline
              className="max-w-full max-h-[70vh] w-auto"
            />
          )}
        </div>

        {/* Навигация */}
        {hasPrev && (
          <button
            type="button"
            onClick={onPrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
            aria-label="Попередній"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>
        )}
        {hasNext && (
          <button
            type="button"
            onClick={onNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
            aria-label="Наступний"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        )}

        {/* Подпись */}
        <div className="p-4 border-t border-white/10">
          <h3 id="modal-title" className="text-white font-medium">
            {item.title}
          </h3>
          {item.desc && (
            <p className="text-white/70 text-sm mt-1">{item.desc}</p>
          )}
        </div>

        {/* Миниатюры (не draggable) */}
        {items.length > 1 && (
          <div className="flex gap-2 p-3 overflow-x-auto border-t border-white/10 max-h-[80px] bg-black/20">
            {items.map((i, idx) => (
              <button
                key={i.id}
                type="button"
                onClick={() => onGoToIndex?.(idx)}
                className={`shrink-0 w-12 h-12 rounded overflow-hidden border-2 transition-colors ${
                  idx === currentIndex
                    ? "border-white/60"
                    : "border-transparent opacity-60 hover:opacity-100"
                }`}
              >
                {i.media === "image" ? (
                  <Image
                    src={i.src}
                    alt=""
                    width={48}
                    height={48}
                    className="w-full h-full object-cover"
                    unoptimized={i.src.endsWith(".svg")}
                  />
                ) : (
                  <video
                    src={i.src}
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                  />
                )}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
