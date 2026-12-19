"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { maternity, newborn } from "@/lib/content";
import { categoryLabel, photos as catalogue, type Photo } from "@/lib/photos";

type Props = {
  photos: Photo[];
  index: number;
  onIndexChange: (index: number) => void;
  /** Отваря друга група — когато подобният кадър не е в текущата. */
  onOpen: (photos: Photo[], src: string) => void;
  onClose: () => void;
};

const serviceFor = { maternity, newborn } as const;

// Closeup изглед в стил Pinterest: снимката вляво, детайли и „Още кадри“ вдясно.
// На мобилен: цял екран, снимката отгоре, подобните кадри отдолу; swipe за смяна.
const RELATED = 9;

const uniq = (list: Photo[]) => [...new Map(list.map((p) => [p.src, p])).values()];

export function PhotoViewer({ photos, index, onIndexChange, onOpen, onClose }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const backRef = useRef<HTMLButtonElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const photo = photos[index];
  const count = photos.length;
  const service = serviceFor[photo.category];

  const go = useCallback(
    (step: number) => onIndexChange((index + step + count) % count),
    [index, count, onIndexChange],
  );

  // Подобни кадри: 9 (3 реда) — първо от същия вид (от групата, после от целия сайт),
  // а ако не стигат — и от другия вид.
  const pool = uniq([...photos, ...Object.values(catalogue)]);
  const others = pool.filter((p) => p.src !== photo.src);
  const related = [
    ...others.filter((p) => p.category === photo.category),
    ...others.filter((p) => p.category !== photo.category),
  ].slice(0, RELATED);

  const showRelated = (p: Photo) => {
    const i = photos.findIndex((x) => x.src === p.src);
    if (i >= 0) onIndexChange(i);
    else onOpen(pool, p.src);
  };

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
          {/* Снимката, с увеличение за детайлите */}
          <ZoomImage photo={photo} onSwipe={go} counter={`${pad(index + 1)} / ${pad(count)}`} />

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
                  {related.map((p) => (
                    <li key={p.src} className="mb-2 break-inside-avoid">
                      <button
                        type="button"
                        onClick={() => showRelated(p)}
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

const ZOOM = 2.6;

type ZoomProps = { photo: Photo; onSwipe: (step: number) => void; counter: string };

// Клик (или докосване) увеличава кадъра там, където е посочено; движението на
// мишката/пръста разглежда детайлите. При увеличение се зарежда пълният файл.
function ZoomImage({ photo, onSwipe, counter }: ZoomProps) {
  const [zoomed, setZoomed] = useState(false);
  const [origin, setOrigin] = useState({ x: 50, y: 50 });
  const [loaded, setLoaded] = useState(false);
  const [fullLoaded, setFullLoaded] = useState(false);
  const touchStart = useRef<{ x: number; y: number; t: number } | null>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  const pointTo = (clientX: number, clientY: number) => {
    const r = frameRef.current?.getBoundingClientRect();
    if (!r) return;
    setOrigin({
      x: Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)),
      y: Math.min(100, Math.max(0, ((clientY - r.top) / r.height) * 100)),
    });
  };

  const toggle = (clientX?: number, clientY?: number) => {
    if (!zoomed && clientX !== undefined && clientY !== undefined) pointTo(clientX, clientY);
    setZoomed((z) => !z);
  };

  return (
    <div className="relative overflow-hidden bg-sand md:flex md:items-center md:justify-center">
      <div
        ref={frameRef}
        role="button"
        tabIndex={0}
        aria-pressed={zoomed}
        aria-label={zoomed ? "Намали снимката" : "Увеличи снимката"}
        onClick={(e) => toggle(e.clientX, e.clientY)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggle();
          }
        }}
        onMouseMove={(e) => zoomed && pointTo(e.clientX, e.clientY)}
        onTouchStart={(e) => {
          const t = e.touches[0];
          touchStart.current = { x: t.clientX, y: t.clientY, t: Date.now() };
        }}
        onTouchMove={(e) => {
          if (zoomed) pointTo(e.touches[0].clientX, e.touches[0].clientY);
        }}
        onTouchEnd={(e) => {
          const s = touchStart.current;
          touchStart.current = null;
          if (!s || zoomed) return;
          const dx = e.changedTouches[0].clientX - s.x;
          if (Math.abs(dx) > 50) {
            e.preventDefault();
            onSwipe(dx < 0 ? 1 : -1);
          }
        }}
        className={`relative w-full outline-none ${zoomed ? "cursor-zoom-out touch-none" : "cursor-zoom-in"}`}
      >
        <div
          className="relative transition-transform duration-700 ease-(--ease-soft)"
          style={{
            transform: zoomed ? `scale(${ZOOM})` : "none",
            transformOrigin: `${origin.x}% ${origin.y}%`,          }}
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            sizes="(min-width: 768px) 560px, 100vw"
            preload
            onLoad={() => setLoaded(true)}
            className={`mx-auto h-auto max-h-[78svh] w-full object-contain transition-[opacity,filter] duration-700 ease-out md:max-h-[86vh] ${
              loaded ? "opacity-100 blur-0" : "opacity-0 blur-sm"
            }`}
          />
          {zoomed && (
            // Пълната резолюция само при увеличение.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={photo.src}
              alt=""
              aria-hidden
              decoding="async"
              onLoad={() => setFullLoaded(true)}
              className="fade-in absolute inset-0 h-full w-full object-contain"
            />
          )}
        </div>
      </div>

      {(!loaded || (zoomed && !fullLoaded)) && <Spinner />}

      <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-between">
        <button
          type="button"
          onClick={() => toggle()}
          className="pointer-events-auto flex h-10 items-center gap-2 rounded-full bg-paper/90 px-4 text-[0.78rem] font-medium text-ink shadow-sm backdrop-blur-sm transition-colors hover:bg-paper"
        >
          <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden>
            <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.3" />
            <path d={zoomed ? "m11 11 3.5 3.5M5 7h4" : "m11 11 3.5 3.5M5 7h4M7 5v4"} stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
          </svg>
          {zoomed ? "Намали" : "Увеличи"}
        </button>
        <span className="rounded-full bg-paper/90 px-3 py-1.5 text-[0.7rem] font-medium text-ink tabular-nums backdrop-blur-sm md:hidden">
          {counter}
        </span>
      </div>
    </div>
  );
}

// Нежен индикатор, докато кадърът се зарежда.
function Spinner() {
  return (
    <div role="status" className="fade-in pointer-events-none absolute inset-0 flex items-center justify-center">
      <span className="sr-only">Зареждане…</span>
      <svg width="44" height="44" viewBox="0 0 44 44" fill="none" aria-hidden>
        <circle cx="22" cy="22" r="20" stroke="var(--color-ink)" strokeOpacity="0.1" strokeWidth="1" />
        <circle cx="22" cy="22" r="20" stroke="var(--color-taupe-deep)" strokeWidth="1.2" strokeLinecap="round" pathLength={100} className="spin-arc" />
      </svg>
    </div>
  );
}
