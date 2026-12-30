import { readFileSync } from "node:fs";
import { join } from "node:path";
import { oklchToSrgb } from "@lib/oklch";

const theme = readFileSync(join(process.cwd(), "src/app/(site)/assets/styles/theme.css"), "utf8");

export const tones = {
  code: {
    background: "neutral-950",
    foreground: "neutral-100",
    secondary: "neutral-300",
    primary: "orange-400",
  },
  ia: {
    background: "violet-50",
    foreground: "violet-950",
    secondary: "neutral-700",
    primary: "violet-600",
  },
  web3: {
    background: "emerald-950",
    foreground: "neutral-50",
    secondary: "neutral-200",
    primary: "emerald-300",
  },
};

export function themeColor(tone: string, opacity?: number) {
  const color = theme.match(`--color-${tone}: oklch\\(([\\d.]+)% ([\\d.]+) ([\\d.]+)\\);`);
  if (!color) throw new Error(`Aucune couleur OKLCH « ${tone} » dans theme.css`);
  const [lightness, chroma, hue] = color.slice(1).map(Number);
  return oklchToSrgb({ lightness: lightness / 100, chroma, hue }, opacity);
}

export function worldColors({ background, foreground, secondary, primary }: typeof tones.code) {
  return {
    background: themeColor(background),
    foreground: themeColor(foreground),
    secondary: themeColor(secondary),
    primary: themeColor(primary),
  };
}
