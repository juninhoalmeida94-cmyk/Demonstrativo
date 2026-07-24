import whatsappIcon from "@/assets/icons/whatsapp.png";
import instagramIcon from "@/assets/icons/instagram.png";

// Toda mídia demonstrativa pode ser substituída aqui sem alterar componentes.
export const images = {
  hero: {
    main: "/images/hero-clinica-generica.png",
    video: "/videos/clinica-vitoria-helen.mp4",
    poster: "/images/og-vitoria-helen.png",
  },
  about: {
    // Substituir por foto oficial e autorizada da Vitória.
    professional: "/images/profissional-placeholder.jpg",
  },
  treatments: {
    facial: "/images/tratamento-facial.jpg",
    corporal: "/images/tratamento-corporal.jpg",
  },
  clinic: [],
  results: [] as string[], // Inserir apenas antes/depois reais e autorizados.
  social: "/images/og-vitoria-helen.png",
  icons: { whatsapp: whatsappIcon, instagram: instagramIcon },
} as const;
