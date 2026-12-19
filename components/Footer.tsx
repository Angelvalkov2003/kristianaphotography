import Image from "next/image";
import Link from "next/link";
import { logo } from "@/lib/brand";
import { contactLinks, nav, site } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();
  const socials = [
    { href: contactLinks.instagram, label: "Instagram" },
    { href: contactLinks.facebook, label: "Facebook" },
  ].filter((s) => s.href);

  return (
    <footer className="border-t border-ink/10 bg-sand">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-14 py-20 lg:grid-cols-12 lg:gap-8 lg:py-28">
          <div className="lg:col-span-5">
            <Image
              src={logo.src}
              alt={site.brand}
              width={logo.width}
              height={logo.height}
              sizes="260px"
              className="h-14 w-auto lg:h-16"
            />
            <p className="mt-8 max-w-sm text-sm leading-relaxed text-muted">
              Фотосесии за бъдещи майки и новородени в студио в {site.city}.
            </p>
          </div>

          <nav aria-label="Навигация във футъра" className="lg:col-span-3">
            <p className="eyebrow mb-6">Страници</p>
            <ul className="space-y-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="link-line font-serif text-xl text-ink">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-4">
            <p className="eyebrow mb-6">Контакти</p>
            <ul className="space-y-3 text-ink-soft">
              {contactLinks.tel && (
                <li>
                  <a href={contactLinks.tel} className="link-line">
                    {site.phoneDisplay || site.phone}
                  </a>
                </li>
              )}
              {contactLinks.email && (
                <li>
                  <a href={contactLinks.email} className="link-line">
                    {site.email}
                  </a>
                </li>
              )}
              <li>{site.address || `Фотографско студио, ${site.city}`}</li>
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="link-line">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
            <Link href="/kontakti" className="btn btn-solid mt-10">
              Запази час
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-ink/10 py-8 text-xs tracking-wide text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.brand}
          </p>
          <p>Всички снимки са собственост на автора.</p>
        </div>
      </div>
    </footer>
  );
}
