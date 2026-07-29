import heroMain from "@/assets/hero/hero-main.png";
import heroGenericWellness from "@/assets/hero/hero-generic-wellness.png";
import socialPreview from "@/assets/gallery/social-preview.png";
import professionalGeneric from "@/assets/about/professional-generic.png";
import interiorGeneric from "@/assets/cta/interior-generic.png";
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
  gallery: [] as string[],
  cta: {
    genericInterior: interiorGeneric,
  },
  social: socialPreview,
  icons: {
    whatsapp: whatsappIcon,
    instagram: instagramIcon,
  },
} as const;
