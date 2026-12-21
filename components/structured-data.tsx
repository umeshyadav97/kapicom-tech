import { absoluteUrl } from "@/lib/seo";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${absoluteUrl("/")}#organization`,
      name: "KAPICOM Digital Partners",
      url: absoluteUrl("/"),
      email: "dev.umeshyadav97@gmail.com",
      description:
        "A digital growth partner providing website development, e-commerce services, digital marketing and ongoing technical support.",
      areaServed: [
        "Bhadohi, Uttar Pradesh, India",
        "Varanasi, Uttar Pradesh, India",
        "Mirzapur, Uttar Pradesh, India",
        "India",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${absoluteUrl("/")}#website`,
      url: absoluteUrl("/"),
      name: "KAPICOM Digital Partners",
      publisher: { "@id": `${absoluteUrl("/")}#organization` },
      inLanguage: "en-IN",
    },
  ],
};

export function StructuredData() {
  const serialized = JSON.stringify(structuredData)
    .replace(/</g, "\\u003c")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serialized }} />;
}
