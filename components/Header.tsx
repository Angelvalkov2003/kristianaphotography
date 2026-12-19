"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { logo } from "@/lib/brand";
import { nav, site, contactLinks } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Затваряне на менюто при смяна на страницата.
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => pathname === href;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-700 ease-(--ease-soft) ${
        scrolled && !open
          ? "border-b border-ink/8 bg-paper/80 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div
        className={`mx-auto flex max-w-[1600px] items-center justify-between px-5 transition-[height] duration-700 ease-(--ease-soft) sm:px-8 lg:px-12 ${
          scrolled ? "h-16 lg:h-[4.5rem]" : "h-20 lg:h-24"
        }`}
      >
        <Link
          href="/"
          className="relative z-10 block shrink-0"
          aria-label={`${site.name} — начало`}
        >
          <Image
            src={logo.src}
            alt={site.brand}
            width={logo.width}
            height={logo.height}
            preload
            sizes="220px"
            className={`w-auto transition-[height] duration-700 ease-(--ease-soft) ${
              scrolled ? "h-10 lg:h-11" : "h-11 lg:h-14"
            }`}
          />
        </Link>

        <nav aria-label="Основна навигация" className="hidden lg:block">
          <ul className="flex items-center gap-10 xl:gap-12">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="link-line text-[0.72rem] font-medium tracking-[0.22em] text-ink uppercase"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Затвори менюто" : "Отвори менюто"}
          className="relative z-10 -mr-2 flex h-11 w-11 items-center justify-center lg:hidden"
        >
          <span className="relative block h-3 w-7">
            <span
              className={`absolute left-0 h-px w-full bg-ink transition-transform duration-500 ease-(--ease-soft) ${
                open ? "top-1.5 rotate-45" : "top-0"
              }`}
            />
            <span
              className={`absolute left-0 h-px bg-ink transition-all duration-500 ease-(--ease-soft) ${
                open ? "top-1.5 w-full -rotate-45" : "top-3 w-2/3"
              }`}
            />
          </span>
        </button>
      </div>

      {/* Мобилно меню на цял екран */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-0 bg-paper lg:hidden"
      >
        <div className="flex h-dvh flex-col justify-between px-6 pt-28 pb-10 sm:px-10">
          <nav aria-label="Мобилна навигация">
            <ul className="space-y-1">
              {nav.map((item, i) => (
                <li
                  key={item.href}
                  className="anim-rise"
                  style={{ ["--delay" as string]: `${80 + i * 70}ms` }}
                >
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className="group flex items-baseline gap-5 py-2"
                  >
                    <span className="w-6 font-serif text-sm text-taupe-deep italic">
                      0{i + 1}
                    </span>
                    <span className="font-serif text-[2.6rem] leading-tight text-ink group-aria-[current=page]:italic">
                      {item.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div
            className="anim-rise space-y-5 border-t border-ink/10 pt-6"
            style={{ ["--delay" as string]: "520ms" }}
          >
            <p className="eyebrow">
              {site.role} · {site.city}
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-soft">
              {contactLinks.tel && <a href={contactLinks.tel}>{site.phoneDisplay || site.phone}</a>}
              {contactLinks.instagram && (
                <a href={contactLinks.instagram} target="_blank" rel="noopener noreferrer">
                  Instagram
                </a>
              )}
              {contactLinks.facebook && (
                <a href={contactLinks.facebook} target="_blank" rel="noopener noreferrer">
                  Facebook
                </a>
              )}
              <Link href="/kontakti" className="link-line">
                Запази час
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
