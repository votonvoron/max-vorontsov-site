"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState, useCallback, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { projects, getRotatedImages, type Project } from "@/data/projects";

export default function ProjectPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const [project, setProject] = useState<Project | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStartX = useRef(0);

  useEffect(() => {
    const p = projects.find((pr) => pr.id === id);
    setProject(p ?? null);
  }, [id]);

  const images = project ? getRotatedImages(project) : [];
  const currentImage = images[currentIndex];

  const goPrev = useCallback(() => {
    setCurrentIndex((i) => (i > 0 ? i - 1 : images.length - 1));
  }, [images.length]);

  const goNext = useCallback(() => {
    setCurrentIndex((i) => (i < images.length - 1 ? i + 1 : 0));
  }, [images.length]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") router.push("/#proekty");
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [router, goPrev, goNext]);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg">
        <div className="page-inner text-center stack-4">
          <p className="p-muted">Проєкт не знайдено</p>
          <Link href="/#proekty" className="link">
            Повернутися до проєктів
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg">
      {/* Header */}
      <header className="flex items-center justify-between p-4 md:p-6 border-b border-white/10 shrink-0">
        <Link
          href="/#proekty"
          className="text-white/80 hover:text-white text-sm md:text-base"
        >
          ← До проєктів
        </Link>
        <h1 className="text-white font-medium text-base md:text-lg truncate max-w-[50%]">
          {project.title}
        </h1>
        <button
          type="button"
          onClick={() => router.push("/#proekty")}
          className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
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
          >
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
      </header>

      {/* Gallery — touch swipe support */}
      <div
        className="flex-1 flex items-center justify-center min-h-0 relative overflow-hidden"
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          const diff = touchStartX.current - e.changedTouches[0].clientX;
          if (Math.abs(diff) > 50) {
            if (diff > 0) goNext();
            else goPrev();
          }
        }}
      >
        <div className="relative w-full h-full flex items-center justify-center p-4">
          {currentImage && (
            <Image
              key={currentImage}
              src={currentImage}
              alt={`${project.title} ${currentIndex + 1}`}
              width={1200}
              height={800}
              className="max-w-full max-h-full w-auto h-auto object-contain"
              unoptimized={currentImage.endsWith(".avif")}
              priority
            />
          )}
        </div>

        {/* Arrows */}
        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={goPrev}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
              aria-label="Попередній"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <button
              type="button"
              onClick={goNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
              aria-label="Наступний"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </>
        )}
      </div>

      {/* Thumbnails + counter */}
      {images.length > 1 && (
        <div className="flex items-center gap-4 p-3 overflow-x-auto border-t border-white/10 max-h-[90px] bg-black/50 shrink-0">
          <span className="text-white/60 text-sm shrink-0 tabular-nums">
            {currentIndex + 1} / {images.length}
          </span>
          {images.map((src, idx) => (
            <button
              key={src}
              type="button"
              onClick={() => setCurrentIndex(idx)}
              className={`shrink-0 w-16 h-16 rounded overflow-hidden border-2 transition-colors flex-shrink-0 ${
                idx === currentIndex
                  ? "border-white/60"
                  : "border-transparent opacity-60 hover:opacity-100"
              }`}
            >
              <Image
                src={src}
                alt=""
                width={64}
                height={64}
                className="w-full h-full object-cover"
                unoptimized={src.endsWith(".avif")}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
