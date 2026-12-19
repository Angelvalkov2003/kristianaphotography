import type { Metadata } from "next";
import { site } from "./site";

// Metadata за отделна страница: заглавие, описание, canonical и преглед при споделяне.
export function pageMetadata(title: string, description: string, path: string): Metadata {
  const fullTitle = `${title} | ${site.name} – фотограф Пловдив`;
  return {
    title,
    description,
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
