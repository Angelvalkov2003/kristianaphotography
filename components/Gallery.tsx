"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { categoryLabel, type Category, type Photo } from "@/lib/photos";
import { usePhotoViewer } from "./PhotoViewerProvider";

type Filter = "all" | Category;

const filters: { value: Filter; label: string }[] = [
  { value: "all", label: "Всички" },
  { value: "maternity", label: "Бъдещи майки" },
  { value: "newborn", label: "Новородени" },
];

type Props = {
  photos: Photo[];
  withFilter?: boolean;
  initialFilter?: Filter;
  /** 3 колони (по подразбиране) или 4 на широк екран — за портфолиото. */
  wide?: boolean;
  /** Цветът на фона под галерията — за избледняването в края. */
  fade?: "paper" | "sand";
};

// Masonry решетка в стил Pinterest: обли ъгли, естествените пропорции на всеки кадър,
// тъмен слой при hover с категория и бутон, closeup изглед при клик.
export function Gallery({ photos, withFilter = false, initialFilter = "all", wide = false, fade = "paper" }: Props) {
  const [filter, setFilter] = useState<Filter>(initialFilter);
  const open = usePhotoViewer();

  const visible = useMemo(
    () => (filter === "all" ? photos : photos.filter((p) => p.category === filter)),
    [photos, filter],
  );

  return (
    <div>
      {withFilter && (
        <div
          role="group"
          aria-label="Филтър по вид фотосесия"
          className="mb-10 flex flex-wrap items-center justify-center gap-2 sm:mb-14"
        >
          {filters.map((f) => (
            <button
              key={f.value}
              type="button"
              aria-pressed={filter === f.value}
              onClick={() => setFilter(f.value)}
              className={`h-11 rounded-full px-5 text-[0.82rem] font-medium transition-colors duration-300 ${
                filter === f.value
                  ? "bg-ink text-paper"
                  : "bg-sand text-ink hover:bg-linen"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      )}

      <div className="relative">
      <ul
        key={filter}
        className={`columns-2 gap-2.5 sm:gap-4 ${wide ? "lg:columns-3 xl:columns-4" : "lg:columns-3"}`}
      >
        {visible.map((photo, i) => (
          <li
            key={photo.src}
            className="anim-rise mb-2.5 break-inside-avoid sm:mb-4"
            style={{ ["--delay" as string]: `${Math.min(i, 10) * 60}ms` }}
          >
            <button
              type="button"
              onClick={() => open(visible, photo.src)}
              className="group relative block w-full cursor-zoom-in overflow-hidden rounded-2xl bg-sand sm:rounded-3xl"
              aria-label={`Отвори снимката: ${photo.alt}`}
            >
              <TileImage
                photo={photo}
                sizes={wide ? "(min-width: 1280px) 24vw, (min-width: 1024px) 32vw, 48vw" : "(min-width: 1024px) 32vw, 48vw"}
              />
              {/* Слой при hover */}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 flex flex-col justify-between bg-ink/0 p-3 opacity-0 transition-all duration-500 group-hover:bg-ink/30 group-hover:opacity-100 group-focus-visible:bg-ink/30 group-focus-visible:opacity-100 sm:p-4"
              >
                <span className="flex justify-end">
                  <span className="rounded-full bg-paper px-4 py-2.5 text-[0.75rem] font-semibold text-ink">
                    Виж
                  </span>
                </span>
                <span className="flex items-end justify-between gap-3">
                  <span className="rounded-full bg-paper/90 px-3 py-1.5 text-[0.7rem] font-medium text-ink backdrop-blur-sm">
                    {categoryLabel[photo.category]}
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-paper/90 text-ink backdrop-blur-sm">
                    <ExpandIcon />
                  </span>
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      {/* Краят избледнява, сякаш има още кадри отдолу */}
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-x-0 bottom-0 h-[clamp(200px,38vh,380px)] bg-linear-to-b ${
          fade === "sand" ? "from-sand/0 via-sand/85 to-sand" : "from-paper/0 via-paper/85 to-paper"
        }`}
      />
      <p
        data-reveal
        className="pointer-events-none absolute inset-x-0 bottom-6 text-center font-serif text-3xl text-ink-soft italic sm:bottom-10 sm:text-4xl lg:text-5xl"
      >
        <span aria-hidden className="mx-auto mb-5 block h-10 w-px bg-taupe" />
        и още много спомени…
      </p>
      </div>
    </div>
  );
}

function ExpandIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
      <path d="M8.5 1H13v4.5M5.5 13H1V8.5M13 1 8 6M1 13l5-5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Плочка: докато снимката се зарежда — нежен „shimmer“, после плавно се появява.
function TileImage({ photo, sizes }: { photo: Photo; sizes: string }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <>
      {!loaded && <span aria-hidden className="shimmer absolute inset-0" />}
      <Image
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        sizes={sizes}
        onLoad={() => setLoaded(true)}
        className={`h-auto w-full transition-[opacity,transform,filter] duration-[1.4s] ease-(--ease-soft) group-hover:scale-[1.03] ${
          loaded ? "opacity-100 blur-0" : "opacity-0 blur-sm"
        }`}
      />
    </>
  );
}
