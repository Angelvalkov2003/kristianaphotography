"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { maternity, newborn } from "@/lib/content";
import { categoryLabel, type Photo } from "@/lib/photos";

type Props = {
  photos: Photo[];
  index: number;
  onIndexChange: (index: number) => void;
  onClose: () => void;
};

const serviceFor = { maternity, newborn } as const;

// Closeup изглед в стил Pinterest: снимката вляво, детайли и „Още кадри“ вдясно.
// На мобилен: цял екран, снимката отгоре, подобните кадри отдолу; swipe за смяна.
export function PhotoViewer({ photos, index, onIndexChange, onClose }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const backRef = useRef<HTMLButtonElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);
  const photo = photos[index];
  const count = photos.length;
  const service = serviceFor[photo.category];

  const go = useCallback(
    (step: number) => onIndexChange((index + step + count) % count),
    [index, count, onIndexChange],
  );

  const related = photos
    .map((p, i) => ({ p, i }))
    .filter(({ p, i }) => i !== index && p.category === photo.category)
    .slice(0, 9);

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    backRef.current?.focus();
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
      previous?.focus();
    };
  }, []);

  // При смяна на кадъра — горе в началото.
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [index]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "Tab" && rootRef.current) {
        const items = rootRef.current.querySelectorAll<HTMLElement>("a[href], button");
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, onClose]);

  const pad = (n: number) => String(n).padStart(2, "0");

  return createPortal(
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label="Разглеждане на снимка"
      className="fixed inset-0 z-[100]"
    >
      {/* Фон */}
      <div
        aria-hidden
        onClick={onClose}
        className="fade-in absolute inset-0 bg-[#1e1c1a]/70 backdrop-blur-[2px]"
      />

      {/* Бутон „назад“ */}
      <button
        ref={backRef}
        type="button"
        onClick={onClose}
        aria-label="Затвори"
        className="absolute top-3 left-3 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-paper text-ink shadow-[0_2px_12px_rgba(0,0,0,0.15)] transition-colors hover:bg-sand md:top-6 md:left-6"
      >
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
          <path d="M11 3 5 9l6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {/* Стрелки за смяна (десктоп) */}
      <NavButton side="left" onClick={() => go(-1)} />
      <NavButton side="right" onClick={() => go(1)} />

      <div
        ref={scrollRef}
        className="absolute inset-0 overflow-y-auto overscroll-contain md:flex md:items-center md:justify-center md:px-24 md:py-8"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <article
          key={photo.src}
          className="sheet-in relative min-h-full bg-paper md:grid md:min-h-0 md:w-full md:max-w-[1080px] md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:overflow-hidden md:rounded-[2rem] md:shadow-[0_24px_80px_rgba(0,0,0,0.35)]"
        >
          {/* Снимката */}
          <div
            className="relative bg-sand md:flex md:items-center md:justify-center"
            onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchX.current === null) return;
              const dx = e.changedTouches[0].clientX - touchX.current;
              if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
              touchX.current = null;
            }}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              sizes="(min-width: 768px) 560px, 100vw"
              preload
              className="h-auto max-h-[78svh] w-full object-contain md:max-h-[86vh]"
            />
            <span className="absolute right-3 bottom-3 rounded-full bg-paper/90 px-3 py-1.5 text-[0.7rem] font-medium text-ink tabular-nums backdrop-blur-sm md:hidden">
              {pad(index + 1)} / {pad(count)}
            </span>
          </div>

          {/* Детайли */}
          <div className="flex flex-col px-5 pt-6 pb-10 md:max-h-[86vh] md:overflow-y-auto md:px-9 md:pt-9">
            <div className="flex items-center justify-between gap-4">
              <span className="rounded-full bg-sand px-3.5 py-1.5 text-[0.72rem] font-medium text-ink">
                {categoryLabel[photo.category]}
              </span>
              <span className="hidden text-sm text-muted tabular-nums md:inline">
                {pad(index + 1)} / {pad(count)}
              </span>
            </div>

            <h2 className="mt-5 font-serif text-[1.9rem] leading-[1.15] text-ink">{photo.alt}</h2>

            <div className="mt-6 flex items-center gap-3 border-y border-ink/10 py-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink font-serif text-lg text-paper italic">
                К
              </span>
              <div className="min-w-0 text-sm leading-snug">
                <p className="font-medium text-ink">Кристиана Топузова</p>
                <p className="text-muted">Фотограф · Пловдив</p>
              </div>
            </div>

            <p className="mt-6 text-[0.95rem] leading-relaxed text-ink-soft">{service.title}</p>
            <p className="mt-1 font-serif text-2xl text-ink">{service.price}</p>

            <div className="mt-6 flex flex-wrap gap-2">
              <Link
                href="/kontakti"
                className="flex h-12 items-center rounded-full bg-ink px-6 text-[0.85rem] font-semibold text-paper transition-colors hover:bg-ink-soft"
              >
                Запази час
              </Link>
              <Link
                href={`/${service.slug}`}
                className="flex h-12 items-center rounded-full bg-sand px-6 text-[0.85rem] font-semibold text-ink transition-colors hover:bg-linen"
              >
                Виж пакета
              </Link>
            </div>

            {related.length > 0 && (
              <div className="mt-10">
                <p className="mb-4 text-[0.95rem] font-semibold text-ink">Още кадри</p>
                <ul className="columns-3 gap-2">
                  {related.map(({ p, i }) => (
                    <li key={p.src} className="mb-2 break-inside-avoid">
                      <button
                        type="button"
                        onClick={() => onIndexChange(i)}
                        className="group block w-full overflow-hidden rounded-xl bg-sand"
                        aria-label={`Покажи: ${p.alt}`}
                      >
                        <Image
                          src={p.src}
                          alt=""
                          width={p.width}
                          height={p.height}
                          sizes="120px"
                          className="h-auto w-full transition-[transform,opacity] duration-500 group-hover:scale-[1.04] group-hover:opacity-90"
                        />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </article>
      </div>
    </div>,
    document.body,
  );
}

function NavButton({ side, onClick }: { side: "left" | "right"; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={side === "left" ? "Предишна снимка" : "Следваща снимка"}
      className={`absolute top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-paper text-ink shadow-[0_2px_12px_rgba(0,0,0,0.15)] transition-[background-color,transform] hover:scale-105 hover:bg-sand md:flex ${
        side === "left" ? "left-6" : "right-6"
      }`}
    >
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden className={side === "left" ? "" : "rotate-180"}>
        <path d="M11 3 5 9l6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}
