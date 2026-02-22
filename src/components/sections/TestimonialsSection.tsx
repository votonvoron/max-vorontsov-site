"use client";

import { useState } from "react";
import Image from "next/image";
import type { TestimonialEntry } from "@/content/testimonials.ua";
import { cn } from "@/lib/utils";
import { isDevPerf } from "@/lib/devPerf";

interface TestimonialsSectionProps {
  title: string;
  description: string;
  testimonials: TestimonialEntry[];
}

function TestimonialAvatar({
  author,
  className,
}: {
  author: TestimonialEntry["author"];
  className?: string;
}) {
  const [imgError, setImgError] = useState(false);
  const src = author.logoPath || author.image;
  const showImg = src && !imgError;
  const initial = author.name.charAt(0).toUpperCase();

  return (
    <div
      className={cn(
        "a-testimonial-avatar overflow-hidden rounded-full flex-shrink-0 flex items-center justify-center border",
        className
      )}
      aria-hidden
    >
      {showImg ? (
        <Image
          src={src}
          alt=""
          width={48}
          height={48}
          className="a-testimonial-avatar-img object-contain w-full h-full p-1.5"
          onError={() => setImgError(true)}
        />
      ) : (
        <span className="a-testimonial-avatar-initial text-sm font-semibold">
          {initial}
        </span>
      )}
    </div>
  );
}

function TestimonialCard({ item }: { item: TestimonialEntry }) {
  const [expanded, setExpanded] = useState(false);
  const { author, text, serviceTag } = item;
  const needsExpand = text.split(/\s+/).length > 25;

  return (
    <article className="a-testimonial-card h-full flex flex-col">
      <div className="a-testimonial-card-inner flex flex-col h-full">
        <div className="a-testimonial-header flex items-start gap-3 mb-4">
          <TestimonialAvatar author={author} className="w-12 h-12" />
          <div className="min-w-0 flex-1">
            <p className="a-testimonial-name font-semibold truncate">
              {author.name}
            </p>
            {author.title && (
              <p className="a-testimonial-role text-sm truncate">
                {author.title}
              </p>
            )}
            <p className="a-testimonial-company text-sm truncate">
              {author.company}
            </p>
          </div>
        </div>

        <div className="a-testimonial-body flex-1 min-h-[4.5em] flex flex-col">
          <p
            className={cn(
              "a-testimonial-text flex-1",
              !expanded && "line-clamp-4"
            )}
          >
            {text}
          </p>
          {needsExpand && (
            <button
              type="button"
              onClick={() => setExpanded((e) => !e)}
              className="a-testimonial-read-more mt-2 text-left text-sm font-medium self-start"
            >
              {expanded ? "Згорнути" : "Читати далі"}
            </button>
          )}
        </div>

        {serviceTag && (
          <div className="a-testimonial-tag-wrap mt-3 pt-3 border-t border-white/10">
            <span className="a-testimonial-tag text-xs font-medium">
              {serviceTag}
            </span>
          </div>
        )}
      </div>
    </article>
  );
}

export default function TestimonialsSection({
  title,
  description,
  testimonials,
}: TestimonialsSectionProps) {
  /* В dev марки не крутиться по умолчанию — меньше нагрузка */
  const [isPaused, setIsPaused] = useState(isDevPerf);
  const duplicated = [...testimonials, ...testimonials];

  if (!testimonials?.length) return null;

  return (
    <section id="vidguky" className="section bg-alt overflow-hidden">
      <div className="container stack-6 mb-6">
        <div className="a-testimonials-head">
          <h2 className="h2">{title}</h2>
          <p className="lead max-w-reading mt-1 a-testimonials-description">
            {description}
          </p>
        </div>
      </div>

      <div
        className={cn(
          "a-testimonials-marquee-viewport",
          isPaused && "is-paused"
        )}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="a-testimonials-marquee-track">
          {duplicated.map((item, i) => (
            <div key={`${i}-${item.author.company}`} className="a-testimonial-cell a-testimonial-cell--marquee">
              <TestimonialCard item={item} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
