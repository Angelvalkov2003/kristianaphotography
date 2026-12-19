import { FinalCta } from "@/components/FinalCta";
import { Gallery } from "@/components/Gallery";
import { pageMetadata } from "@/lib/metadata";
import { keywords } from "@/lib/seo";
import { portfolio } from "@/lib/photos";

export const metadata = pageMetadata(
  "Портфолио – бременни, новородени и двойки",
  "Портфолио на фотограф Кристиана Топузова (Kristiana Topuzova Photography) – фотосесии на бременни, двойки, новородени и семейства в студио в Пловдив.",
  "/portfolio",
  [...keywords.maternity, ...keywords.newborn],
);

export default function PortfolioPage() {
  return (
    <>
      <section className="pt-32 pb-24 sm:pt-40 sm:pb-32 lg:pt-48">
        <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
          <div className="mb-16 text-center sm:mb-20">
            <p className="eyebrow anim-rise" style={{ ["--delay" as string]: "100ms" }}>
              Портфолио
            </p>
            <h1
              className="anim-rise mt-6 text-6xl sm:text-7xl lg:text-[6.4rem]"
              style={{ ["--delay" as string]: "250ms" }}
            >
              Моменти, <em className="text-taupe-deep">които остават</em>
            </h1>
          </div>
          <Gallery photos={portfolio} withFilter wide />
        </div>
      </section>
      <FinalCta />
    </>
  );
}
