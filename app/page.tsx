import Image from "next/image";
import Link from "next/link";
import { FinalCta } from "@/components/FinalCta";
import { Gallery } from "@/components/Gallery";
import { PhotoTrigger } from "@/components/PhotoTrigger";
import { about, maternity, newborn } from "@/lib/content";
import { maternityGallery, newbornGallery, photos as ph, portfolio, type Photo } from "@/lib/photos";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";
import { allKeywords } from "@/lib/seo";

export const metadata = {
  ...pageMetadata(
    "Фотограф Пловдив",
    "Фотограф в Пловдив – фотосесии за бременни, двойки, новородени и семейства в студио. Kristiana Topuzova Photography – стилни, естествени и елегантни кадри.",
    "/",
    allKeywords,
  ),
  title: { absolute: `Фотограф Пловдив – бременни, двойки и новородени | ${site.name} (Kristiana Topuzova Photography)` },
};

const selection: Photo[] = [
  ph.familyBw,
  ph.woodenBed,
  ph.handsOnBump,
  ph.fatherGaze,
  ph.blueTulle,
  ph.motherCheek,
  ph.ultrasound,
  ph.fatherBlue,
  ph.blackGown,
];

export default function Home() {
  return (
    <>
      <Hero />
      <Statement />
      <ServiceBlock
        index="01"
        service={maternity}
        main={ph.foreheadKiss}
        accent={ph.silhouetteFamily}
        side="left"
      />
      <ServiceBlock
        index="02"
        service={newborn}
        main={ph.pinkPod}
        accent={ph.blueWrap}
        side="right"
      />
      <Selected />
      <AboutTeaser />
      <FinalCta />
    </>
  );
}

// Заглавието — ред по ред, буква по буква.
const HEADLINE: { text: string; className?: string }[][] = [
  [{ text: "Фотосесии" }],
  [{ text: "за бъдещи майки", className: "italic text-taupe-deep" }],
  [{ text: "и", className: "font-light italic" }, { text: " новородени" }],
];
const TYPE_START = 250;
const TYPE_STEP = 42;
const TYPE_CHARS = HEADLINE.flat().reduce((n, part) => n + part.text.length, 0);
const TYPE_END = TYPE_START + TYPE_CHARS * TYPE_STEP + 150;

function TypedHeading() {
  let i = 0;
  const label = HEADLINE.map((line) => line.map((p) => p.text).join("")).join(" ");
  return (
    <h1
      aria-label={label}
      className="mt-7 text-[2.9rem] leading-[0.98] sm:text-7xl lg:text-[4.2rem] xl:text-[5.4rem] 2xl:text-[6.2rem]"
    >
      {HEADLINE.map((line, l) => (
        <span key={l} aria-hidden className="block">
          {line.map((part, k) => (
            <span key={k} className={part.className}>
              {[...part.text].map((ch, c) => (
                <span
                  key={c}
                  className="type-char"
                  style={{ ["--delay" as string]: `${TYPE_START + i++ * TYPE_STEP}ms` }}
                >
                  {ch}
                </span>
              ))}
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden pt-24 lg:pt-0">
      <div className="mx-auto grid max-w-[1600px] gap-12 px-5 sm:px-8 lg:min-h-svh lg:grid-cols-12 lg:gap-0 lg:px-12">
        <div className="relative z-10 flex flex-col justify-center lg:col-span-6 lg:py-32 lg:pr-12">
          {/* 1) заглавието се изписва; 2) отляво идват надписът и текстът; 3) отдолу — бутоните */}
          <p className="eyebrow anim-from-left" style={{ ["--delay" as string]: `${TYPE_END}ms` }}>
            {site.role} · {site.city}
          </p>
          <TypedHeading />
          <p
            className="anim-from-left mt-8 max-w-md text-base leading-relaxed text-muted sm:text-lg"
            style={{ ["--delay" as string]: `${TYPE_END + 200}ms` }}
          >
            Стилни, естествени и елегантни кадри от моето фотографско студио в Пловдив.
          </p>
          <div
            className="anim-rise mt-11 flex flex-wrap items-center gap-x-10 gap-y-6"
            style={{ ["--delay" as string]: `${TYPE_END + 550}ms` }}
          >
            <Link href="/kontakti" className="btn btn-solid">
              Запази час
            </Link>
            <Link href="/portfolio" className="cta text-ink">
              Портфолио
            </Link>
          </div>
        </div>

        <div className="relative lg:col-span-6 lg:py-28">
          <div
            className="anim-unveil relative aspect-[4/5] overflow-hidden bg-sand sm:aspect-[5/4] lg:aspect-auto lg:h-full"
            style={{ ["--delay" as string]: "100ms" }}
          >
            <Image
              src={ph.kissFloor.src}
              alt={ph.kissFloor.alt}
              fill
              preload
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="anim-settle object-cover object-[50%_38%]"
            />
            <PhotoTrigger photo={ph.kissFloor} group={portfolio} className="absolute inset-0" />
          </div>

          {/* Малък кадър-акцент, който „излиза“ извън рамката */}
          <div
            className="anim-rise absolute -bottom-2 -left-10 hidden w-[24%] max-w-[230px] border-[10px] border-paper xl:block"
            style={{ ["--delay" as string]: "900ms" }}
          >
            <div className="relative aspect-[2/3]">
              <Image
                src={ph.froggyBw.src}
                alt={ph.froggyBw.alt}
                fill
                sizes="230px"
                className="object-cover"
              />
              <PhotoTrigger photo={ph.froggyBw} group={portfolio} className="absolute inset-0" />
            </div>
          </div>

        </div>
      </div>

      <div
        aria-hidden
        className="anim-rise absolute bottom-8 left-12 hidden items-center gap-4 text-[0.62rem] tracking-[0.4em] text-muted uppercase lg:flex"
        style={{ ["--delay" as string]: "1200ms" }}
      >
        <span className="block h-px w-12 bg-ink/40" />
        Скрол
      </div>
    </section>
  );
}

function Statement() {
  return (
    <section className="px-5 py-28 sm:px-8 sm:py-36 lg:py-48">
      <div data-reveal className="mx-auto max-w-5xl text-center">
        <span aria-hidden className="mx-auto mb-12 block h-16 w-px bg-taupe" />
        <p className="font-serif text-[1.9rem] leading-[1.25] font-light text-ink sm:text-5xl lg:text-[3.6rem]">
          Вярвам, че всеки детайл има значение – от светлината и цветовете до{" "}
          <em className="text-taupe-deep">най-малкия жест</em> пред обектива.
        </p>
        <p className="mt-10 font-script text-4xl text-taupe-deep">{about.signature}</p>
      </div>
    </section>
  );
}

type ServiceBlockProps = {
  index: string;
  service: typeof maternity;
  main: Photo;
  accent: Photo;
  side: "left" | "right";
};

function ServiceBlock({ index, service, main, accent, side }: ServiceBlockProps) {
  const imageFirst = side === "left";
  const gallery = service.slug === "bremenni" ? maternityGallery : newbornGallery;
  return (
    <section
      aria-labelledby={`service-${service.slug}`}
      className={`py-20 sm:py-28 lg:py-36 ${imageFirst ? "" : "bg-sand"}`}
    >
      <div className="mx-auto grid max-w-[1600px] items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12">
        <div
          className={`relative lg:col-span-6 ${imageFirst ? "lg:order-1" : "lg:order-2 lg:col-start-7"}`}
        >
          <div
            data-reveal
            className={`block w-[82%] sm:w-[72%] ${imageFirst ? "" : "ml-auto"}`}
          >
            <div className="photo-zoom relative aspect-[4/5] bg-linen">
              <Image
                src={main.src}
                alt={main.alt}
                fill
                sizes="(min-width: 1024px) 36vw, 80vw"
                className="object-cover"
              />
              <PhotoTrigger photo={main} group={gallery} className="absolute inset-0" />
            </div>
          </div>
          <div
            data-reveal
            style={{ ["--reveal-delay" as string]: "200ms" }}
            className={`absolute -bottom-10 w-[52%] border-[8px] sm:-bottom-14 sm:w-[44%] sm:border-[12px] ${
              imageFirst ? "right-0 border-paper" : "left-0 border-sand"
            }`}
          >
            <div data-reveal="image" style={{ ["--reveal-delay" as string]: "350ms" }} className="relative aspect-[3/2] overflow-hidden">
              <Image
                src={accent.src}
                alt={accent.alt}
                fill
                sizes="(min-width: 1024px) 26vw, 52vw"
                className="object-cover"
              />
              <PhotoTrigger photo={accent} group={gallery} className="absolute inset-0" />
            </div>
          </div>
        </div>

        <div
          data-reveal
          className={`mt-10 lg:col-span-5 lg:mt-0 ${
            imageFirst ? "lg:order-2 lg:col-start-8" : "lg:order-1 lg:col-start-1"
          }`}
        >
          <div className="flex items-baseline gap-5">
            <span className="font-serif text-5xl text-taupe italic sm:text-6xl">{index}</span>
            <span className="h-px flex-1 bg-ink/15" />
            <span className="eyebrow">{service.eyebrow}</span>
          </div>
          <h2 id={`service-${service.slug}`} className="mt-8 text-4xl sm:text-5xl lg:text-[3.6rem]">
            {service.title}
          </h2>
          <p className="mt-7 text-[1.05rem] leading-relaxed text-ink-soft">{service.intro}</p>
          <p className="mt-5 border-l border-taupe pl-5 text-sm leading-relaxed text-muted">
            {service.timing}
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-6 border-y border-ink/15 py-6">
            <p className="font-serif text-2xl">
              <span className="text-muted italic">Пакет –</span>{" "}
              <span className="text-3xl">{service.priceValue} €</span>
            </p>
            <Link href={`/${service.slug}`} className="cta text-ink">
              Виж повече
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function Selected() {
  return (
    <section className="py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <div data-reveal className="mb-14 flex flex-col gap-6 sm:mb-20 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">Портфолио</p>
            <h2 className="mt-5 text-5xl sm:text-6xl lg:text-7xl">
              Избрани <em className="text-taupe-deep">кадри</em>
            </h2>
          </div>
          <Link href="/portfolio" className="cta text-ink">
            Цялото портфолио
          </Link>
        </div>
        <Gallery photos={selection} />
      </div>
    </section>
  );
}

function AboutTeaser() {
  return (
    <section className="bg-sand py-24 sm:py-32 lg:py-40">
      <div className="mx-auto grid max-w-[1400px] items-center gap-16 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12">
        <div data-reveal className="mx-auto w-full max-w-[420px] lg:col-span-5 lg:mx-0">
          <div data-reveal="image" className="arch relative aspect-[3/4] bg-linen">
            <Image
              src={ph.laceGirl.src}
              alt={ph.laceGirl.alt}
              fill
              sizes="(min-width: 1024px) 420px, 80vw"
              className="object-cover"
            />
            <PhotoTrigger photo={ph.laceGirl} group={portfolio} className="absolute inset-0" />
          </div>
        </div>
        <div data-reveal className="lg:col-span-6 lg:col-start-7">
          <p className="eyebrow">За мен</p>
          <h2 className="mt-6 text-5xl sm:text-6xl">{about.greeting}</h2>
          <p className="mt-8 font-serif text-2xl leading-snug text-ink-soft italic sm:text-[1.7rem]">
            {about.lead}
          </p>
          <p className="mt-6 max-w-xl leading-relaxed text-muted">{about.paragraphs[0]}</p>
          <Link href="/za-men" className="cta mt-10 text-ink">
            Повече за мен
          </Link>
        </div>
      </div>
    </section>
  );
}
