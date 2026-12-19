import { ServicePage } from "@/components/ServicePage";
import { newborn } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { keywords } from "@/lib/seo";
import { newbornGallery, photos } from "@/lib/photos";

export const metadata = pageMetadata(
  "Фотограф за новородени в Пловдив – бебешка фотосесия",
  "Фотограф за новородени в Пловдив: бебешка и семейна фотосесия в студио. Пакет 170 € – 15 обработени кадъра, всички аксесоари и декори са осигурени. Най-подходящо през първите 15–20 дни.",
  "/novorodeni",
  keywords.newborn,
);

export default function NewbornPage() {
  return (
    <ServicePage
      service={newborn}
      number="02"
      hero={photos.blueWrap}
      heroPosition="35% 55%"
      side={photos.fatherGaze}
      gallery={newbornGallery}
    />
  );
}
