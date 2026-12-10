import type { Metadata } from "next";
import { Inter, Montserrat, Poppins } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/sites/biogreen/SiteHeader";
import { SiteFooter } from "@/components/sites/biogreen/SiteFooter";
import { FloatingActions } from "@/components/sites/biogreen/FloatingActions";
import { siteData } from "@/lib/biogreen";
import { GoogleAnalytics } from "@next/third-parties/google";
import { JsonLd } from "@/components/sites/biogreen/JsonLd";
import {
  BRAND,
  DEFAULT_DESCRIPTION,
  DEFAULT_OG_IMAGE,
  GA_ID,
  SITE_URL,
  abs,
} from "@/lib/seo";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "vietnamese"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: siteData.company.fullName, template: `%s | ${BRAND}` },
  description: DEFAULT_DESCRIPTION,
  applicationName: BRAND,
  icons: { icon: DEFAULT_OG_IMAGE },
  openGraph: {
    type: "website",
    siteName: BRAND,
    locale: "vi_VN",
    images: [{ url: DEFAULT_OG_IMAGE }],
  },
  twitter: { card: "summary_large_image" },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteData.company.fullName,
  alternateName: siteData.company.brand,
  url: SITE_URL,
  logo: abs(DEFAULT_OG_IMAGE),
  description: DEFAULT_DESCRIPTION,
  email: siteData.company.email,
  telephone: `+84${siteData.company.hotlineTel.replace(/^0/, "")}`,
  address: {
    "@type": "PostalAddress",
    streetAddress: siteData.company.footerAddress,
    addressCountry: "VN",
  },
  sameAs: [siteData.company.facebookUrl, siteData.company.fanpageUrl],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${inter.variable} ${montserrat.variable} ${poppins.variable}`}
    >
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <FloatingActions />
        <JsonLd data={organizationJsonLd} />
      </body>
      {GA_ID && <GoogleAnalytics gaId={GA_ID} />}
    </html>
  );
}
