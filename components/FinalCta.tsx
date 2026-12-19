import Link from "next/link";
import { maternity } from "@/lib/content";

export function FinalCta() {
  return (
    <section className="relative overflow-hidden py-28 sm:py-36 lg:py-44">
      <div data-reveal className="mx-auto max-w-4xl px-5 text-center sm:px-8">
        <p className="eyebrow">Запази час</p>
        <h2 className="mt-8 text-5xl leading-[1.05] sm:text-7xl lg:text-[5.5rem]">
          До скоро <em className="text-taupe-deep">пред обектива</em> ми!
        </h2>
        <p className="mx-auto mt-8 max-w-lg text-muted">{maternity.closing}</p>
        <div className="mt-12 flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
          <Link href="/kontakti" className="btn btn-solid">
            Запази час
          </Link>
          <Link href="/za-men" className="cta text-ink">
            Запознай се с мен
          </Link>
        </div>
      </div>
    </section>
  );
}
