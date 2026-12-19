import { ServicePage } from "@/components/ServicePage";
import { maternity } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { maternityGallery, photos } from "@/lib/photos";

export const metadata = pageMetadata(
  "Фотосесия за бременни в Пловдив",
  "Фотосесия за бъдещи майки в студио в Пловдив – пакет 150 €, 10 обработени кадъра, рокли и аксесоари в студиото. Най-подходящо между 28-а и 34-а седмица.",
  "/bremenni",
);

export default function MaternityPage() {
  return (
    <ServicePage
      service={maternity}
      number="01"
      hero={photos.silhouetteFamily}
      heroPosition="50% 40%"
      side={photos.familyBw}
      gallery={maternityGallery}
    />
  );
}
