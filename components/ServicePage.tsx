import Image from "next/image";
import Link from "next/link";
import type { Service } from "@/lib/content";
import type { Photo } from "@/lib/photos";
import { FinalCta } from "./FinalCta";
import { Gallery } from "./Gallery";
import { PhotoTrigger } from "./PhotoTrigger";
import { PriceList } from "./PriceList";

type Props = {
  service: Service;
  number: string;
  hero: Photo;
  heroPosition?: string;
  side: Photo;
  gallery: Photo[];
};

export function ServicePage({ service, number, hero, heroPosition = "50% 50%", side, gallery }: Props) {
  return (
    <>
      {/* Заглавна част */}
      <section className="pt-28 sm:pt-32 lg:pt-36">
        <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-8 pb-12 lg:grid-cols-12 lg:items-end lg:pb-16">
            <div className="lg:col-span-8">
              <p className="eyebrow anim-rise" style={{ ["--delay" as string]: "100ms" }}>
                <span className="mr-4 font-serif text-base tracking-normal italic">{number}</span>
                {service.eyebrow}
              </p>
              <h1
                className="anim-rise mt-6 text-[2.9rem] leading-[1] sm:text-7xl lg:text-[6.4rem]"
                style={{ ["--delay" as string]: "250ms" }}
              >
                {service.title}
              </h1>
            </div>
            <div className="anim-rise lg:col-span-4 lg:pb-3" style={{ ["--delay" as string]: "450ms" }}>
              <p className="font-serif text-xl leading-snug text-ink-soft italic sm:text-2xl">
                {service.timing}
              </p>
            </div>
          </div>
        </div>

        <div className="anim-unveil relative mx-auto aspect-[4/5] max-w-[1600px] overflow-hidden bg-sand sm:aspect-[16/10] lg:aspect-[16/7] lg:px-12" style={{ ["--delay" as string]: "200ms" }}>
          <div className="relative h-full w-full overflow-hidden">
            <Image
              src={hero.src}
              alt={hero.alt}
              fill
              preload
              sizes="(min-width: 1600px) 1504px, 100vw"
              className="anim-settle object-cover"
              style={{ objectPosition: heroPosition }}
            />
            <PhotoTrigger photo={hero} group={gallery} className="absolute inset-0" />
          </div>
        </div>
      </section>

      {/* Текст и пакет */}
      <section className="py-24 sm:py-32 lg:py-40">
        <div className="mx-auto grid max-w-[1400px] gap-16 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12">
          <div className="lg:col-span-5">
            <div data-reveal className="lg:sticky lg:top-32">
              <p className="font-serif text-[1.75rem] leading-[1.3] font-light text-ink sm:text-[2.1rem]">
                {service.intro}
              </p>
              <span aria-hidden className="my-10 block h-px w-16 bg-taupe" />
              <p className="leading-relaxed text-muted">{service.closing}</p>
              <div data-reveal="image" style={{ ["--reveal-delay" as string]: "300ms" }} className="relative mt-12 hidden aspect-[4/5] w-2/3 overflow-hidden bg-sand lg:block">
                <Image src={side.src} alt={side.alt} fill sizes="300px" className="object-cover" />
                <PhotoTrigger photo={side} group={gallery} className="absolute inset-0" />
              </div>
            </div>
          </div>

          <div data-reveal className="lg:col-span-6 lg:col-start-7">
            <PriceList service={service} />
            <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-6">
              <Link href="/kontakti" className="btn btn-solid">
                Запази час
              </Link>
              <Link href="/portfolio" className="cta text-ink">
                Портфолио
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Галерия */}
      <section className="bg-sand py-24 sm:py-32 lg:py-40">
        <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
          <div data-reveal className="mb-14 text-center sm:mb-20">
            <p className="eyebrow">Галерия</p>
            <h2 className="mt-5 text-5xl sm:text-6xl">
              {service.eyebrow}
            </h2>
          </div>
          <Gallery photos={gallery} fade="sand" />
        </div>
      </section>

      <FinalCta />
    </>
  );
}
