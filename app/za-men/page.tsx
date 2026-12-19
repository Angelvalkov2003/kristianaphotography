import Image from "next/image";
import Link from "next/link";
import { FinalCta } from "@/components/FinalCta";
import { PhotoTrigger } from "@/components/PhotoTrigger";
import { about } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { photos as ph, portfolio } from "@/lib/photos";

export const metadata = pageMetadata(
  "За мен – Кристиана Топузова, фотограф в Пловдив",
  "Здравейте, аз съм Кристиана Топузова (Kristiana Topuzova Photography) – фотограф в Пловдив, специализирана във фотографията на новородени, бъдещи майки, деца и семейства.",
  "/za-men",
);

export default function AboutPage() {
  const [p1, p2, p3, p4] = about.paragraphs;

  return (
    <>
      <section className="pt-28 pb-24 sm:pt-36 sm:pb-32 lg:pt-44 lg:pb-40">
        <div className="mx-auto grid max-w-[1400px] gap-16 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <div className="anim-unveil arch relative mx-auto aspect-[3/4] w-full max-w-[460px] bg-sand lg:mx-0">
                <Image
                  src={ph.motherCheek.src}
                  alt={ph.motherCheek.alt}
                  fill
                  preload
                  sizes="(min-width: 1024px) 460px, 90vw"
                  className="anim-settle object-cover object-top"
                />
                <PhotoTrigger photo={ph.motherCheek} group={portfolio} className="absolute inset-0" />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <p className="eyebrow anim-rise" style={{ ["--delay" as string]: "150ms" }}>
              За мен
            </p>
            <h1
              className="anim-rise mt-6 text-5xl leading-[1.02] sm:text-7xl lg:text-[5.4rem]"
              style={{ ["--delay" as string]: "300ms" }}
            >
              {about.greeting}
            </h1>
            <p
              className="anim-rise mt-10 font-serif text-[1.7rem] leading-snug text-ink-soft italic sm:text-3xl"
              style={{ ["--delay" as string]: "450ms" }}
            >
              {about.lead}
            </p>

            <div className="mt-14 space-y-7 text-[1.05rem] leading-[1.85] text-ink-soft">
              <p data-reveal>{p1}</p>
              <p data-reveal>{p2}</p>
            </div>

            <div className="my-16 grid grid-cols-2 gap-4 sm:gap-6">
              <div data-reveal="image" className="relative aspect-[3/4] overflow-hidden bg-sand">
                <Image src={ph.froggyBw.src} alt={ph.froggyBw.alt} fill sizes="(min-width: 1024px) 22vw, 45vw" className="object-cover" />
                <PhotoTrigger photo={ph.froggyBw} group={portfolio} className="absolute inset-0" />
              </div>
              <div data-reveal="image" style={{ ["--reveal-delay" as string]: "200ms" }} className="relative mt-12 aspect-[3/4] overflow-hidden bg-sand">
                <Image src={ph.ultrasound.src} alt={ph.ultrasound.alt} fill sizes="(min-width: 1024px) 22vw, 45vw" className="object-cover" />
                <PhotoTrigger photo={ph.ultrasound} group={portfolio} className="absolute inset-0" />
              </div>
            </div>

            <div className="space-y-7 text-[1.05rem] leading-[1.85] text-ink-soft">
              <p data-reveal>{p3}</p>
              <p data-reveal>{p4}</p>
            </div>

            <figure data-reveal className="my-16 border-y border-ink/15 py-12">
              <blockquote>
                <p className="font-serif text-[2.1rem] leading-[1.2] text-ink italic sm:text-5xl">
                  <span aria-hidden className="mr-1 text-taupe">“</span>
                  {about.quote}
                </p>
              </blockquote>
            </figure>

            <div data-reveal>
              <p className="text-lg text-ink-soft">{about.farewell}</p>
              <p className="mt-4 font-script text-5xl text-ink sm:text-6xl">{about.signature}</p>
              <div className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-6">
                <Link href="/kontakti" className="btn btn-solid">
                  Запази час
                </Link>
                <Link href="/portfolio" className="cta text-ink">
                  Портфолио
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
