import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] items-center justify-center px-5 pt-24 text-center">
      <div>
        <p className="eyebrow">Грешка 404</p>
        <h1 className="mt-6 text-6xl sm:text-7xl">
          Тази страница <em className="text-taupe-deep">не съществува</em>
        </h1>
        <Link href="/" className="cta mt-12 text-ink">
          Към началото
        </Link>
      </div>
    </section>
  );
}
