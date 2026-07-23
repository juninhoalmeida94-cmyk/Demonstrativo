import { company } from "./company";

export const seo = {
  title: company.seo.title,
  description: company.seo.description,
  keywords: company.seo.keywords,
  openGraph: {
    title: company.seo.openGraphTitle,
    description: company.seo.openGraphDescription,
    type: "website",
  },
} as const;
