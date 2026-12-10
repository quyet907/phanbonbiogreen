import type { Metadata } from "next";
import { Inter, Montserrat, Poppins } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/sites/biogreen/SiteHeader";
import { SiteFooter } from "@/components/sites/biogreen/SiteFooter";
import { FloatingActions } from "@/components/sites/biogreen/FloatingActions";
import { siteData } from "@/lib/biogreen";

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
  title: siteData.company.fullName,
  description: `${siteData.company.fullName} - ${siteData.company.slogan}`,
  icons: {
    icon: "/sites/biogreen/upload/photo/chatgpt-image-131733-28-thg-8-2026-8108.png",
  },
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
      </body>
    </html>
  );
}
