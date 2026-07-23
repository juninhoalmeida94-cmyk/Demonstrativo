import type { CSSProperties } from "react";

export const theme = {
  colors: {
    background: "#FFF9FA",
    backgroundSecondary: "#F8ECEF",
    pinkLight: "#F3D8E1",
    pink: "#C96D98",
    pinkDeep: "#9A3F6B",
    wine: "#6F304D",
    gold: "#C7A27C",
    text: "#382D31",
    textSecondary: "#6D5A62",
    white: "#FFFFFF",
  },
  fonts: { display: "'Cormorant Garamond', serif", body: "'Manrope', sans-serif" },
  radius: { small: "14px", large: "28px" },
  shadow: { soft: "0 18px 60px rgba(111,48,77,.10)" },
  motion: { ease: "cubic-bezier(.22,.61,.36,1)" },
} as const;

export const themeCssVariables = {
  "--bg": theme.colors.background,
  "--bg-2": theme.colors.backgroundSecondary,
  "--pink-light": theme.colors.pinkLight,
  "--pink": theme.colors.pink,
  "--pink-deep": theme.colors.pinkDeep,
  "--wine": theme.colors.wine,
  "--gold": theme.colors.gold,
  "--text": theme.colors.text,
  "--muted": theme.colors.textSecondary,
  "--white": theme.colors.white,
  "--display": theme.fonts.display,
  "--body": theme.fonts.body,
  "--radius-sm": theme.radius.small,
  "--radius-lg": theme.radius.large,
  "--shadow": theme.shadow.soft,
  "--ease": theme.motion.ease,
} as CSSProperties;
