import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    { path: "", priority: 1 },
    { path: "/bremenni", priority: 0.9 },
    { path: "/novorodeni", priority: 0.9 },
    { path: "/portfolio", priority: 0.7 },
    { path: "/za-men", priority: 0.6 },
    { path: "/kontakti", priority: 0.8 },
  ];
  return pages.map((p) => ({
    url: `${site.url}${p.path}`,
    changeFrequency: "monthly",
    priority: p.priority,
  }));
}
