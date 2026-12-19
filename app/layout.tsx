import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Great_Vibes, Manrope } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { Loader, loaderBootScript } from "@/components/Loader";
import { allKeywords } from "@/lib/seo";
import { NavProgress } from "@/components/NavProgress";
import { PhotoViewerProvider } from "@/components/PhotoViewerProvider";
import { RevealObserver } from "@/components/RevealObserver";
import { site } from "@/lib/site";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

const script = Great_Vibes({
  variable: "--font-script-face",
  subsets: ["latin", "cyrillic"],
  weight: "400",
  display: "swap",
  preload: false,
});

const description =
  "Фотосесии за бъдещи майки и новородени в студио в Пловдив. Стилни, естествени и елегантни кадри от Кристиана Топузова.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} – фотограф Пловдив | Бъдещи майки и новородени`,
    template: `%s | ${site.name} – фотограф Пловдив`,
  },
  description,
  applicationName: site.brand,
  keywords: allKeywords,
  // Код от Google Search Console (HTML tag), когато потвърдиш сайта.
  ...(process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION
    ? { verification: { google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION } }
    : {}),
  authors: [{ name: site.name }],
  creator: site.name,
  openGraph: {
    type: "website",
    locale: "bg_BG",
    siteName: site.brand,
    title: `${site.name} – фотограф Пловдив`,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} – фотограф Пловдив`,
    description,
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#f8f5f0",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="bg"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${cormorant.variable} ${manrope.variable} ${script.variable} antialiased`}
    >
      <body className="flex min-h-dvh flex-col">
        <script dangerouslySetInnerHTML={{ __html: loaderBootScript }} />
        <Loader />
        <NavProgress />
        <a
          href="#main"
          className="sr-only z-[60] bg-ink px-4 py-2 text-paper focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Към съдържанието
        </a>
        <Header />
        <main id="main" className="flex-1">
          <PhotoViewerProvider>{children}</PhotoViewerProvider>
        </main>
        <Footer />
        <RevealObserver />
        <JsonLd />
      </body>
    </html>
  );
}
