import Image from "next/image";
import Link from "next/link";
import { maternity, newborn } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { photos as ph } from "@/lib/photos";
import { contactLinks, site } from "@/lib/site";

export const metadata = pageMetadata(
  "Контакти и запазване на час",
  "Запазете час за фотосесия за бъдещи майки или новородени в студио в Пловдив – обадете се или пишете във Viber, WhatsApp или Instagram.",
  "/kontakti",
);

const channels = [
  { href: contactLinks.tel, label: "Обади се", detail: site.phoneDisplay || site.phone, external: false },
  { href: contactLinks.viber, label: "Viber", detail: "Пиши ми", external: false },
  { href: contactLinks.whatsapp, label: "WhatsApp", detail: "Пиши ми", external: true },
  { href: contactLinks.instagram, label: "Instagram", detail: "Последвай ме", external: true },
  { href: contactLinks.email, label: "Имейл", detail: site.email, external: false },
  { href: contactLinks.facebook, label: "Facebook", detail: "Страница", external: true },
].filter((c) => c.href);

export default function ContactPage() {
  return (
    <section className="pt-28 pb-24 sm:pt-36 sm:pb-32 lg:pt-0 lg:pb-0">
      <div className="mx-auto grid max-w-[1600px] gap-16 px-5 sm:px-8 lg:min-h-svh lg:grid-cols-12 lg:gap-0 lg:px-12">
        <div className="flex flex-col justify-center lg:col-span-6 lg:py-36 lg:pr-16">
          <p className="eyebrow anim-rise" style={{ ["--delay" as string]: "100ms" }}>
            Контакти
          </p>
          <h1
            className="anim-rise mt-6 text-6xl leading-[1] sm:text-7xl lg:text-[6rem]"
            style={{ ["--delay" as string]: "250ms" }}
          >
            Запази <em className="text-taupe-deep">час</em>
          </h1>
          <p
            className="anim-rise mt-8 max-w-lg text-lg leading-relaxed text-ink-soft"
            style={{ ["--delay" as string]: "400ms" }}
          >
            {maternity.closing}
          </p>

          {channels.length > 0 ? (
            <ul
              className="anim-rise mt-12 divide-y divide-ink/12 border-y border-ink/12"
              style={{ ["--delay" as string]: "550ms" }}
            >
              {channels.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    {...(c.external && { target: "_blank", rel: "noopener noreferrer" })}
                    className="group flex items-center justify-between gap-6 py-6"
                  >
                    <span className="font-serif text-3xl text-ink transition-[letter-spacing] duration-700 group-hover:italic sm:text-4xl">
                      {c.label}
                    </span>
                    <span className="flex items-center gap-4 text-sm text-muted">
                      <span className="hidden sm:inline">{c.detail}</span>
                      <svg width="30" height="12" viewBox="0 0 34 12" fill="none" aria-hidden className="transition-transform duration-500 group-hover:translate-x-1.5">
                        <path d="M0 6h32M27 1l5 5-5 5" stroke="currentColor" strokeWidth="1" />
                      </svg>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-12 border-y border-ink/12 py-6 text-muted">
              Телефон и профили в социалните мрежи – очаквайте скоро.
            </p>
          )}

          <dl className="anim-rise mt-12 grid grid-cols-2 gap-8" style={{ ["--delay" as string]: "700ms" }}>
            {[maternity, newborn].map((s) => (
              <div key={s.slug}>
                <dt className="eyebrow">{s.eyebrow}</dt>
                <dd className="mt-3">
                  <Link href={`/${s.slug}`} className="link-line font-serif text-2xl">
                    {s.priceValue} €
                  </Link>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative lg:col-span-6 lg:py-28">
          <div className="anim-unveil arch relative aspect-[4/5] overflow-hidden bg-sand lg:aspect-auto lg:h-full" style={{ ["--delay" as string]: "150ms" }}>
            <Image
              src={ph.fatherGaze.src}
              alt={ph.fatherGaze.alt}
              fill
              preload
              sizes="(min-width: 1024px) 46vw, 100vw"
              className="anim-settle object-cover object-top"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
