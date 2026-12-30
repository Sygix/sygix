import { Cormorant_Garamond, DM_Mono, DM_Sans } from "next/font/google";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--cormorant",
  adjustFontFallback: false,
});

const sans = DM_Sans({
  subsets: ["latin"],
  variable: "--dm-sans",
});

const mono = DM_Mono({
  subsets: ["latin"],
  weight: "400",
  variable: "--dm-mono",
  preload: false,
});

export const fonts = `${display.variable} ${sans.variable} ${mono.variable}`;
