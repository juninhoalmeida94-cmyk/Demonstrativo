import { company } from "./company";
import { images } from "./images";

export const seo = {
  title: "[TÍTULO SEO]",
  description: "[DESCRIÇÃO SEO]",
  keywords: ["[PALAVRA-CHAVE]", "[PALAVRA-CHAVE]", "[PALAVRA-CHAVE]"],
  canonical: "/",
  openGraph: {
    title: "[TÍTULO SEO]",
    description: "[DESCRIÇÃO SEO]",
    image: images.social,
    type: "website",
  },
  schema: {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.name,
    description: "[DESCRIÇÃO SEO]",
    image: images.social,
    telephone: company.contact.phone,
    email: company.contact.email,
    sameAs: [company.contact.instagramUrl],
    address: {
      "@type": "PostalAddress",
      streetAddress: `${company.address.street}, ${company.address.suite}`,
      addressLocality: company.address.city,
      addressRegion: company.address.state,
      addressCountry: company.address.country,
    },
  },
} as const;
