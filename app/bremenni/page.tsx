import { ServicePage } from "@/components/ServicePage";
import { maternity } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { keywords } from "@/lib/seo";
import { maternityGallery, photos } from "@/lib/photos";

export const metadata = pageMetadata(
  "Фотограф за бременни в Пловдив – фотосесия за бъдещи майки и двойки",
  "Фотограф за бременни в Пловдив: фотосесия за бъдещи майки, сама или с партньора и децата. Пакет 150 € – 10 обработени кадъра, рокли и аксесоари в студиото. Най-подходящо между 28-а и 34-а седмица.",
  "/bremenni",
  keywords.maternity,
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
