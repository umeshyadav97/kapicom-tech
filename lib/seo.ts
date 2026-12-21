import type { Metadata } from "next";

const defaultSiteUrl = "https://kapicom-tech.umeshyadava099.workers.dev";

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL?.trim() || defaultSiteUrl).replace(
  /\/+$/,
  "",
);

export const metadataBase = new URL(siteUrl);

export function absoluteUrl(path: string) {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  if (normalizedPath === "/") return siteUrl;
  return new URL(normalizedPath, `${siteUrl}/`).toString();
}

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const url = absoluteUrl(path);
  const socialImage = {
    url: absoluteUrl("/og-image-social.png"),
    width: 1200,
    height: 630,
    alt: "KAPICOM Digital Partners — Your Digital Growth Partner",
  };

  return {
    title,
    description,
    alternates: { canonical: url },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url,
      siteName: "KAPICOM Digital Partners",
      title,
      description,
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [socialImage.url],
    },
  };
}
