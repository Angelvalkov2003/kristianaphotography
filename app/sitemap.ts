import type { MetadataRoute } from "next";
import { maternityGallery, newbornGallery, portfolio, type Photo } from "@/lib/photos";
import { site } from "@/lib/site";

const img = (list: Photo[]) => list.map((p) => `${site.url}${p.src}`);

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    { path: "", priority: 1, images: img(portfolio.slice(0, 6)) },
    { path: "/bremenni", priority: 0.9, images: img(maternityGallery) },
    { path: "/novorodeni", priority: 0.9, images: img(newbornGallery) },
    { path: "/portfolio", priority: 0.7, images: img(portfolio) },
    { path: "/za-men", priority: 0.6 },
    { path: "/kontakti", priority: 0.8 },
  ];
  return pages.map((p) => ({
    url: `${site.url}${p.path}`,
    changeFrequency: "monthly",
    priority: p.priority,
    ...("images" in p && p.images ? { images: p.images } : {}),
  }));
}
