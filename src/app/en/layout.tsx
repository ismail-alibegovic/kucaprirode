import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: "Kuća prirode — Cold-pressed juices",
    template: "%s · Kuća prirode",
  },
  description:
    "Cold-pressed juices from ripe fruit grown in Bosnia and Herzegovina. Premium, Domaće, HoReCa, PET Premium, Detox, Car prirode, ADDA fruit syrups and iced teas.",
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: "Kuća prirode",
    images: ["/brand/naslovna-premium.webp"],
  },
  alternates: {
    languages: { bs: "/", en: "/en" },
  },
};

/** English pages. The root layout renders <html lang="bs">; this corrects it before first paint. */
export default function EnglishLayout({ children }: LayoutProps<"/en">) {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: 'document.documentElement.lang="en"' }} />
      <div lang="en" className="contents">
        {children}
      </div>
    </>
  );
}
