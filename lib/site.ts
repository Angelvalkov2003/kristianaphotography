// Всички контакти и данни за сайта са на едно място.
// Стойностите, маркирани с TODO, трябва да се попълнят преди публикуване.
// Празен низ ("") означава „няма“ и съответният бутон/линк просто не се показва.

export const site = {
  name: "Кристиана Топузова",
  nameLatin: "Kristiana Topuzova",
  brand: "Kristiana Topuzova Photography",
  role: "Фотограф",
  city: "Пловдив",

  // Адресът на сайта — за прегледа при споделяне, sitemap и canonical линковете.
  // Когато имаш домейн: NEXT_PUBLIC_SITE_URL=https://домейн във Vercel.
  // Дотогава във Vercel се ползва адресът на проекта (*.vercel.app).
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3100"),

  // TODO: телефон в международен формат, само цифри и +, напр. "+359888123456".
  phone: "",
  // TODO: как да се показва телефонът, напр. "0888 123 456".
  phoneDisplay: "",
  // TODO: имейл.
  email: "",
  // TODO: адрес на студиото (по желание).
  address: "",

  social: {
    instagram: "https://www.instagram.com/kristianatopuzova_photography/",
    facebook: "https://www.facebook.com/KristianaTopuzovaphotography/",
  },
} as const;

const digits = (phone: string) => phone.replace(/[^\d]/g, "");

export const contactLinks = {
  tel: site.phone ? `tel:${site.phone}` : "",
  viber: site.phone ? `viber://chat?number=%2B${digits(site.phone)}` : "",
  whatsapp: site.phone ? `https://wa.me/${digits(site.phone)}` : "",
  email: site.email ? `mailto:${site.email}` : "",
  instagram: site.social.instagram,
  facebook: site.social.facebook,
};

export const nav = [
  { href: "/bremenni", label: "Бъдещи майки" },
  { href: "/novorodeni", label: "Новородени" },
  { href: "/portfolio", label: "Портфолио" },
  { href: "/za-men", label: "За мен" },
  { href: "/kontakti", label: "Контакти" },
] as const;
