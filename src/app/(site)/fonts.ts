import localFont from "next/font/local";

const display = localFont({
  variable: "--cormorant",
  src: [
    { path: "./fonts/CormorantGaramond_400Regular.woff2", weight: "400" },
    { path: "./fonts/CormorantGaramond_400Regular_Italic.woff2", weight: "400", style: "italic" },
    { path: "./fonts/CormorantGaramond_700Bold.woff2", weight: "700" },
  ],
  adjustFontFallback: "Times New Roman",
});

const sans = localFont({
  variable: "--dm-sans",
  src: [
    { path: "./fonts/DMSans_400Regular.woff2", weight: "400" },
    { path: "./fonts/DMSans_700Bold.woff2", weight: "700" },
  ],
});

const mono = localFont({
  variable: "--dm-mono",
  src: "./fonts/DMMono_400Regular.woff2",
  weight: "400",
  preload: false,
});

export const fonts = `${display.variable} ${sans.variable} ${mono.variable}`;
