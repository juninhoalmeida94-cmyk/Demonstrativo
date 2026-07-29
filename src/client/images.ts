import heroMain from "@/assets/hero/hero-main.png";
import heroGenericWellness from "@/assets/hero/hero-generic-wellness.png";
import socialPreview from "@/assets/gallery/social-preview.png";
import resultIllustrative1 from "@/assets/gallery/results/result-illustrative-1.png";
import resultIllustrative2 from "@/assets/gallery/results/result-illustrative-2.png";
import resultIllustrative3 from "@/assets/gallery/results/result-illustrative-3.png";
import resultIllustrative4 from "@/assets/gallery/results/result-illustrative-4.png";
import professionalGeneric from "@/assets/about/professional-generic.png";
import interiorGeneric from "@/assets/cta/interior-generic.png";
import ambienceGeneric from "@/assets/space/ambience-generic.png";
import technologyGeneric from "@/assets/space/technology-generic.png";
import careGeneric from "@/assets/space/care-generic.png";
import whatsappIcon from "@/assets/icons/whatsapp.png";
import instagramIcon from "@/assets/icons/instagram.png";

// Substitua qualquer mídia do template somente neste arquivo.
export const images = {
  hero: {
    main: heroMain,
    genericWellness: heroGenericWellness,
    poster: socialPreview,
  },
  about: {
    professional: socialPreview,
    genericProfessional: professionalGeneric,
  },
  services: {
    primary: socialPreview,
    secondary: socialPreview,
  },
  gallery: {
    results: [resultIllustrative1, resultIllustrative2, resultIllustrative3, resultIllustrative4],
  },
  cta: {
    genericInterior: interiorGeneric,
  },
  space: {
    features: [ambienceGeneric, technologyGeneric, careGeneric],
  },
  social: socialPreview,
  icons: {
    whatsapp: whatsappIcon,
    instagram: instagramIcon,
  },
} as const;
