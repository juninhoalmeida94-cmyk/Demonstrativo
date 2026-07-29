import { company } from "./company";
import { images } from "./images";

export const seo = {
  title: "Clínica de Estética — Site Demonstrativo",
  description: "Template demonstrativo para clínica de estética avançada.",
  keywords: ["clínica de estética", "template demonstrativo", "estética avançada"],
  canonical: "/",
  openGraph: {
    title: "Clínica de Estética — Site Demonstrativo",
    description: "Template demonstrativo para clínica de estética avançada.",
    image: images.social,
    type: "website",
  },
  schema: {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.name,
    description: "Template demonstrativo para clínica de estética avançada.",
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
