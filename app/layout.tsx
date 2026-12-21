import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { CustomCursor } from "@/components/custom-cursor";
import { StructuredData } from "@/components/structured-data";
import { ScrollReveals } from "@/components/scroll-reveals";
import { metadataBase, pageMetadata } from "@/lib/seo";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

export const metadata: Metadata = {
  ...pageMetadata(
    "/",
    "Websites, E-commerce and Digital Growth",
    "KAPICOM helps businesses in Bhadohi and across India build websites, manage e-commerce, improve SEO and marketing, and support ongoing digital operations.",
  ),
  title: {
    default: "KAPICOM Digital Partners | Build. Manage. Grow.",
    template: "%s | KAPICOM",
  },
  metadataBase,
  icons: {
    icon: "/kapicom-logo-dark.png",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${manrope.variable} font-sans`}>
        <StructuredData />
        <SiteHeader />
        {children}
        <SiteFooter />
        <CustomCursor />
        <ScrollReveals />
      </body>
    </html>
  );
}
