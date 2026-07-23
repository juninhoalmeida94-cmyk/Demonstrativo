import { company } from "./company";
import { images } from "./images";

export const seo = {
  title: "Vitória Helen | Estética Corporal e Facial em Maringá",
  description:
    "Tratamentos faciais e corporais personalizados em Maringá–PR, com foco em cuidado, autoestima e resultados naturais. Agende sua avaliação com Vitória Helen.",
  keywords: [
    "estética em Maringá",
    "estética facial em Maringá",
    "estética corporal em Maringá",
    "toxina botulínica em Maringá",
    "preenchimento labial em Maringá",
    "criolipólise em Maringá",
    "depilação a laser em Maringá",
    "limpeza de pele em Maringá",
    "microagulhamento em Maringá",
    "Vitória Helen Estética",
  ],
  canonical: "/",
  openGraph: {
    title: "Vitória Helen | Estética Corporal e Facial em Maringá",
    description: "Cuidado facial e corporal personalizado em Maringá–PR.",
    image: images.social,
    type: "website",
  },
  schema: {
    "@context": "https://schema.org",
    "@type": "HealthAndBeautyBusiness",
    name: company.name,
    description: "Estética corporal e facial com atendimento personalizado em Maringá.",
    image: images.social,
    telephone: `+${company.contact.whatsappNumber}`,
    sameAs: [company.contact.instagramUrl],
    address: {
      "@type": "PostalAddress",
      streetAddress: `${company.address.street}, ${company.address.suite}`,
      addressLocality: company.address.city,
      addressRegion: company.address.state,
      addressCountry: company.address.country,
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      description: "Somente com hora marcada",
    },
  },
} as const;
