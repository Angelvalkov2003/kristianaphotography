import Image from "next/image";
import { ContactForm } from "@/components/ContactForm";
import { PhotoTrigger } from "@/components/PhotoTrigger";
import { SocialIcon } from "@/components/SocialIcon";
import { maternity, newborn } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { photos as ph, portfolio } from "@/lib/photos";
import { contactLinks, site } from "@/lib/site";

export const metadata = pageMetadata(
  "Контакти – запазете час при фотограф в Пловдив",
  "Запазете час за фотосесия за бременни, двойки или новородени при фотограф Кристиана Топузова в Пловдив – изпратете запитване или пишете във Facebook и Instagram.",
  "/kontakti",
);

export default function ContactPage() {
  const channels = [
    { href: contactLinks.instagram, label: "Instagram", icon: "instagram" as const },
    { href: contactLinks.facebook, label: "Facebook", icon: "facebook" as const },
    { href: contactLinks.viber, label: "Viber", icon: "phone" as const },
    { href: contactLinks.whatsapp, label: "WhatsApp", icon: "phone" as const },
    { href: contactLinks.tel, label: site.phoneDisplay || "Обади се", icon: "phone" as const },
    { href: contactLinks.email, label: site.email, icon: "mail" as const },
  ].filter((c) => c.href);

  return (
    <section className="pt-28 pb-24 sm:pt-36 sm:pb-32 lg:pt-40 lg:pb-40">
      <div className="mx-auto grid max-w-[1400px] gap-16 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12">
        <div className="lg:col-span-6">
          <p className="eyebrow anim-rise" style={{ ["--delay" as string]: "100ms" }}>
            Контакти
          </p>
          <h1
            className="anim-rise mt-6 text-6xl leading-[1] sm:text-7xl lg:text-[5.6rem]"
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

          <div className="anim-rise mt-14" style={{ ["--delay" as string]: "550ms" }}>
            <ContactForm />
          </div>
        </div>

        <aside className="lg:col-span-5 lg:col-start-8">
          <div className="lg:sticky lg:top-28">
            <div
              className="anim-unveil arch relative mx-auto aspect-[4/5] max-w-[480px] bg-sand"
              style={{ ["--delay" as string]: "200ms" }}
            >
              <Image
                src={ph.fatherGaze.src}
                alt={ph.fatherGaze.alt}
                fill
                preload
                sizes="(min-width: 1024px) 480px, 90vw"
                className="anim-settle object-cover object-top"
              />
              <PhotoTrigger photo={ph.fatherGaze} group={portfolio} className="absolute inset-0" />
            </div>

            <div className="mx-auto mt-10 max-w-[480px]">
              <p className="eyebrow">Или ми пишете</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {channels.map((c) => (
                  <li key={c.label}>
                    <a
                      href={c.href}
                      target={c.href.startsWith("http") ? "_blank" : undefined}
                      rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="flex h-12 items-center gap-2.5 rounded-full border border-ink/15 px-5 text-sm text-ink transition-colors duration-500 hover:border-ink hover:bg-ink hover:text-paper"
                    >
                      <SocialIcon name={c.icon} />
                      {c.label}
                    </a>
                  </li>
                ))}
              </ul>

              <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-ink/10 pt-8">
                {[maternity, newborn].map((s) => (
                  <div key={s.slug}>
                    <dt className="text-sm text-muted">{s.eyebrow}</dt>
                    <dd className="mt-1 font-serif text-3xl text-ink">{s.priceValue} €</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
