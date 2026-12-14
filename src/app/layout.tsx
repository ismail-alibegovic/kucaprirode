import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { Nav } from "@/components/kp/Nav";
import { SiteFooter } from "@/components/kp/SiteFooter";
import { HtmlLang, SkipLink } from "@/components/kp/LangChrome";

const archivo = Archivo({
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kucaprirode.ba"),
  title: {
    default: "Kuća prirode — Hladno cijeđeni sokovi",
    template: "%s · Kuća prirode",
  },
  description:
    "Hladno cijeđeni sokovi od zrelog voća sa područja Bosne i Hercegovine. Premium, Domaće, HoReCa, PET Premium, Detox, Car prirode, ADDA voćni sirupi i ledeni čajevi.",
  icons: { icon: "/brand/logo.png" },
  openGraph: {
    type: "website",
    locale: "bs_BA",
    siteName: "Kuća prirode",
    images: ["/brand/naslovna-premium.webp"],
  },
  alternates: {
    languages: { bs: "/", en: "/en" },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // Paint edge to edge; content is padded back with env(safe-area-inset-*).
  viewportFit: "cover",
  // The site has no dark theme: tell the browser, and colour the browser chrome
  // like the top of the page (white mobile header), not the brand red.
  colorScheme: "light",
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="bs" className={archivo.variable}>
      <body>
        <SkipLink />
        <HtmlLang />
        <SmoothScroll>
          <Nav />
          <main id="sadrzaj">{children}</main>
          <SiteFooter />
        </SmoothScroll>
      </body>
    </html>
  );
}
