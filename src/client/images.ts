import heroMain from "@/assets/hero/hero-main.png";
import socialPreview from "@/assets/gallery/social-preview.png";
import showcaseVideo from "@/assets/videos/showcase.mp4";
import whatsappIcon from "@/assets/icons/whatsapp.png";
import instagramIcon from "@/assets/icons/instagram.png";

// Substitua qualquer mídia do template somente neste arquivo.
export const images = {
  hero: {
    main: heroMain,
    video: showcaseVideo,
    poster: socialPreview,
  },
  about: {
    professional: socialPreview,
  },
  services: {
    primary: socialPreview,
    secondary: socialPreview,
  },
  gallery: [] as string[],
  social: socialPreview,
  icons: {
    whatsapp: whatsappIcon,
    instagram: instagramIcon,
  },
} as const;
