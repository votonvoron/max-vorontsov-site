"use client";

import Link from "next/link";

export interface GalleryCardProps {
  href: string;
  cover: string;
  title: string;
  sub?: string;
}

export default function GalleryCard({ href, cover, title, sub }: GalleryCardProps) {
  return (
    <div className="gallery-card-shell block w-full break-inside-avoid">
      <Link href={href} className="gallery-card block w-full text-left">
      <div className="relative w-full overflow-hidden">
        <img
          src={cover}
          alt={title}
          className="gallery-media w-full h-auto block"
        />
        {(title != null || sub != null) && (
          <div className="gallery-overlay">
            <div className="gallery-meta">
              <h3 className="gallery-title">{title}</h3>
              {sub != null && sub !== "" && <p className="gallery-sub">{sub}</p>}
            </div>
          </div>
        )}
      </div>
    </Link>
    </div>
  );
}
