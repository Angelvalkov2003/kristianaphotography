"use client";

import type { Photo } from "@/lib/photos";
import { usePhotoViewer } from "./PhotoViewerProvider";

type Props = {
  photo: Photo;
  /** Кадрите, между които се разлиства в closeup изгледа. */
  group?: Photo[];
  className?: string;
  children?: React.ReactNode;
};

// Обвивка, която прави всяка снимка „кликаема“: отваря closeup изгледа.
export function PhotoTrigger({ photo, group = [], className = "", children }: Props) {
  const open = usePhotoViewer();
  const list = group.some((p) => p.src === photo.src) ? group : [photo, ...group];

  return (
    <button
      type="button"
      onClick={() => open(list, photo.src)}
      aria-label={`Отвори снимката: ${photo.alt}`}
      className={`group/photo block cursor-zoom-in text-left ${className}`}
    >
      {children}
      <span
        aria-hidden
        className="pointer-events-none absolute right-3 bottom-3 z-10 flex h-10 w-10 translate-y-1 items-center justify-center rounded-full bg-paper/90 text-ink opacity-0 backdrop-blur-sm transition-all duration-500 group-hover/photo:translate-y-0 group-hover/photo:opacity-100 group-focus-visible/photo:opacity-100"
      >
        <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
          <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.3" />
          <path d="m11 11 3.5 3.5M5 7h4M7 5v4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      </span>
    </button>
  );
}
