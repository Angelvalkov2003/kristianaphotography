import type { Service } from "@/lib/content";

// „Ценоразпис“ в редакционен стил: голяма serif цифра, тънки линии, номерирани редове.
export function PriceList({ service }: { service: Service }) {
  return (
    <div className="relative border border-ink/15 bg-paper p-7 sm:p-12 lg:p-14">
      <div className="flex items-end justify-between gap-6 border-b border-ink/15 pb-8">
        <div>
          <p className="eyebrow">Пакет</p>
          <p className="sr-only">{service.price}</p>
        </div>
        <p aria-hidden className="font-serif leading-none text-ink">
          <span className="text-7xl sm:text-8xl">{service.priceValue}</span>
          <span className="ml-1 align-top text-3xl text-taupe-deep sm:text-4xl">€</span>
        </p>
      </div>

      <ol className="divide-y divide-ink/10">
        {service.includes.map((item, i) => (
          <li key={item} className="flex gap-6 py-5 sm:gap-8">
            <span className="w-6 shrink-0 pt-0.5 font-serif text-base text-taupe-deep italic tabular-nums">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="text-[0.95rem] leading-relaxed text-ink-soft">{item}</span>
          </li>
        ))}
      </ol>

      <p className="mt-2 border-t border-ink/15 pt-6 font-serif text-xl text-ink italic">
        {service.extra}
      </p>
    </div>
  );
}
