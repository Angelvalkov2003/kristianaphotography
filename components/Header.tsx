"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { logo } from "@/lib/brand";
import { contactLinks, nav, site } from "@/lib/site";
import { SocialIcon } from "./SocialIcon";

// В основното меню „Контакти“ е бутонът „Запази час“.
const links = nav.filter((item) => item.href !== "/kontakti");

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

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
    const t = window.setTimeout(() => drawerRef.current?.querySelector<HTMLElement>("a")?.focus(), 350);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(t);
    };
  }, [open]);

  const isActive = (href: string) => pathname === href;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-700 ease-(--ease-soft) ${
          scrolled ? "border-b border-ink/8 bg-paper/85 backdrop-blur-md" : "border-b border-transparent"
        }`}
      >
        <div
          className={`mx-auto flex max-w-[1600px] items-center justify-between px-5 transition-[height] duration-700 ease-(--ease-soft) sm:px-8 lg:px-12 ${
            scrolled ? "h-16 lg:h-[4.5rem]" : "h-20 lg:h-24"
          }`}
        >
          <Link href="/" className="block shrink-0" aria-label={`${site.name} — начало`}>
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

          <nav aria-label="Основна навигация" className="hidden items-center gap-9 lg:flex xl:gap-11">
            <ul className="flex items-center gap-8 xl:gap-10">
              {links.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className="link-line text-[0.95rem] text-ink-soft transition-colors duration-300 hover:text-ink aria-[current=page]:text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/kontakti"
              aria-current={isActive("/kontakti") ? "page" : undefined}
              className="flex h-11 items-center rounded-full border border-ink/80 px-6 text-[0.9rem] text-ink transition-colors duration-500 hover:bg-ink hover:text-paper aria-[current=page]:bg-ink aria-[current=page]:text-paper"
            >
              Запази час
            </Link>
          </nav>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Отвори менюто"
            className="-mr-2 flex h-11 w-11 items-center justify-center lg:hidden"
          >
            <span aria-hidden className="flex w-6 flex-col items-end gap-[7px]">
              <span className="h-px w-6 bg-ink" />
              <span className="h-px w-4 bg-ink" />
            </span>
          </button>
        </div>
      </header>

      <MobileDrawer
        ref={drawerRef}
        open={open}
        onClose={() => {
          setOpen(false);
          toggleRef.current?.focus();
        }}
        isActive={isActive}
      />
    </>
  );
}

type DrawerProps = {
  ref: React.Ref<HTMLDivElement>;
  open: boolean;
  onClose: () => void;
  isActive: (href: string) => boolean;
};

// Мобилно меню: панел на 2/3 от екрана, който се плъзга от дясно.
function MobileDrawer({ ref, open, onClose, isActive }: DrawerProps) {
  return (
    <div
      className={`fixed inset-0 z-[60] lg:hidden ${open ? "" : "pointer-events-none"}`}
      aria-hidden={!open}
      inert={!open}
    >
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-ink/30 backdrop-blur-[3px] transition-opacity duration-700 ease-(--ease-soft) ${
          open ? "opacity-100" : "opacity-0"
        }`}
      />

      <div
        ref={ref}
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Меню"
        className={`drawer absolute inset-y-0 right-0 flex w-2/3 min-w-[16rem] max-w-sm flex-col bg-paper shadow-[-20px_0_60px_rgba(30,28,26,0.12)] transition-transform duration-700 ease-(--ease-soft) ${
          open ? "translate-x-0" : "translate-x-full"
        } ${open ? "is-open" : ""}`}
      >
        <div className="flex h-20 items-center justify-end px-5">
          <button
            type="button"
            onClick={onClose}
            aria-label="Затвори менюто"
            className="-mr-2 flex h-11 w-11 items-center justify-center"
          >
            <span aria-hidden className="relative block h-4 w-4">
              <span className="absolute top-1/2 left-0 h-px w-full rotate-45 bg-ink" />
              <span className="absolute top-1/2 left-0 h-px w-full -rotate-45 bg-ink" />
            </span>
          </button>
        </div>

        <nav aria-label="Мобилна навигация" className="flex-1 overflow-y-auto px-8 pt-4">
          <ul className="space-y-1">
            {nav.map((item, i) => (
              <li key={item.href} className="drawer-item" style={{ ["--i" as string]: i }}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="group inline-flex items-center gap-3 py-2.5 font-serif text-[2rem] leading-tight text-ink"
                >
                  <span
                    aria-hidden
                    className="h-px w-0 bg-taupe-deep transition-[width] duration-500 ease-(--ease-soft) group-hover:w-5 group-aria-[current=page]:w-5"
                  />
                  <span className="group-aria-[current=page]:italic">{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="drawer-item px-8 pb-10" style={{ ["--i" as string]: nav.length + 1 }}>
          <Link
            href="/kontakti"
            className="flex h-12 items-center justify-center rounded-full bg-ink text-[0.9rem] text-paper"
          >
            Запази час
          </Link>
          <div className="mt-6 flex items-center gap-3">
            {[
              { href: contactLinks.instagram, label: "Instagram", icon: "instagram" as const },
              { href: contactLinks.facebook, label: "Facebook", icon: "facebook" as const },
            ]
              .filter((s) => s.href)
              .map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors duration-500 hover:bg-ink hover:text-paper"
                >
                  <SocialIcon name={s.icon} />
                </a>
              ))}
            <span className="ml-1 text-sm text-muted">{site.city}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
