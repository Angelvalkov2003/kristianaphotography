import type { Metadata } from "next";
import { keywords as kw } from "./seo";
import { site } from "./site";

// Metadata за отделна страница: заглавие, описание, ключови думи, canonical
// и преглед при споделяне.
export function pageMetadata(
  title: string,
  description: string,
  path: string,
  extraKeywords: string[] = [],
): Metadata {
  const fullTitle = `${title} | ${site.name} – фотограф Пловдив`;
  return {
    title,
    description,
    keywords: [...new Set([...extraKeywords, ...kw.base])],
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "bg_BG",
      siteName: site.brand,
      url: path,
      title: fullTitle,
      description,
    },
    twitter: { card: "summary_large_image", title: fullTitle, description },
  };
}
