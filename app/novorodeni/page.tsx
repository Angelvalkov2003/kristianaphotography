import { ServicePage } from "@/components/ServicePage";
import { newborn } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { newbornGallery, photos } from "@/lib/photos";

export const metadata = pageMetadata(
  "Фотосесия за новородени в Пловдив",
  "Фотосесия за новородени в студио в Пловдив – пакет 170 €, 15 обработени кадъра, всички аксесоари и декори са осигурени. Най-подходящо през първите 15–20 дни.",
  "/novorodeni",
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
