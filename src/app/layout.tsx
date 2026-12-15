import type { Metadata, Viewport } from "next";
import "./fonts.css";
import "./seti.css";
import "./pages.css";
import "./extra.css";
import "./globals.css";
import { StoreProvider } from "@/components/store/StoreProvider";
import SiteChrome from "@/components/layout/SiteChrome";
import SiteFooter from "@/components/layout/SiteFooter";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: {
    default: "لباس زنانه خاص و ترند - ELORA GALLERY",
    template: "%s | ELORA GALLERY",
  },
  description: "از روز مره تا خواص ترین لحظه ها، استایلتو با ELORA بساز",
  icons: {
    icon: "/images/icon-elora.svg",
    apple: "/images/icon-elora.svg",
  },
  openGraph: {
    type: "website",
    locale: "fa_IR",
    url: "/",
    siteName: "ELORA GALLERY",
    title: "لباس زنانه خاص و ترند - ELORA GALLERY",
    description: "از روز مره تا خواص ترین لحظه ها، استایلتو با ELORA بساز",
    images: [
      {
        url: "/images/og-elora.jpg",
        width: 1200,
        height: 630,
        alt: "ELORA GALLERY — فروشگاه پوشاک زنانه",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "لباس زنانه خاص و ترند - ELORA GALLERY",
    description: "از روز مره تا خواص ترین لحظه ها، استایلتو با ELORA بساز",
    images: ["/images/og-elora.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#710C29",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <body className="seti-landing-body has-mobile-dock">
        <StoreProvider>
          <SiteChrome />
          <main className="st-main">{children}</main>
          <SiteFooter />
        </StoreProvider>
      </body>
    </html>
  );
}
