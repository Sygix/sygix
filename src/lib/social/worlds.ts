import { themeColor, tones, worldColors } from "./colors";

function glow(position: string, tone: string, opacity: number, reach: string) {
  return `radial-gradient(ellipse at ${position}, ${themeColor(tone, opacity)}, ${themeColor(tone, 0)} ${reach})`;
}

function dots(tone: string, angle: string) {
  return {
    opacity: 0.3,
    backgroundImage: `radial-gradient(circle at center, ${themeColor(tone)}, transparent 1.5px)`,
    backgroundSize: "7px 7px",
    maskImage: `linear-gradient(${angle}, black, transparent 19%, transparent 73%, black 100%)`,
  };
}

function grid(tone: string) {
  const line = `${themeColor(tone)} 1px, transparent 1px`;
  return {
    opacity: 0.12,
    backgroundImage: `linear-gradient(to right, ${line}), linear-gradient(to bottom, ${line})`,
    backgroundSize: "56px 56px",
    maskImage: "radial-gradient(ellipse at 85% 50%, black, transparent 75%)",
  };
}

const { code, ia, web3 } = tones;

export const worlds = {
  code: {
    colors: worldColors(code),
    light: glow("75% 55%", code.primary, 0.12, "58%"),
    texture: dots(code.primary, "110deg"),
    mirrored: false,
    scene: "Un forgeron frappe une épée sur une enclume.",
  },
  ia: {
    colors: worldColors(ia),
    light: `${glow("22% 55%", "white", 1, "55%")}, linear-gradient(120deg, ${themeColor(ia.primary, 0)} 35%, ${themeColor(ia.primary, 0.2)})`,
    texture: dots(ia.primary, "250deg"),
    mirrored: true,
    scene: "Une femme couronnée de laurier lève les yeux vers une étoile.",
  },
  web3: {
    colors: worldColors(web3),
    light: glow("80% 60%", web3.primary, 0.12, "58%"),
    texture: grid(web3.primary),
    mirrored: false,
    scene: "Une main s’ouvre sous trois citadelles flottantes reliées par des chaînes.",
  },
};

export type CardWorld = keyof typeof worlds;
