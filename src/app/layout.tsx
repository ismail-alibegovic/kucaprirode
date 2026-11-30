import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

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
    languages: { bs: "/", en: "/en", sl: "/sl" },
  },
};

export const viewport: Viewport = {
  themeColor: "#a3191f",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="bs" className={archivo.variable}>
      <body>
        <a href="#sadrzaj" className="skip-link">
          Preskoči na sadržaj
        </a>
        <SmoothScroll>
          <Header />
          <main id="sadrzaj">{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
