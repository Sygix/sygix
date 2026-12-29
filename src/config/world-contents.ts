import type { WorldId } from "./worlds";

export type WorldContent = { role: string; title: [string, string]; intro: string };
export type WorldContents = Record<WorldId, WorldContent>;

export const worldContents: WorldContents = {
  code: {
    role: "Sygix · Développeur full-stack",
    title: ["Artisan", "du code."],
    intro:
      "Je développe des sites et des applications sur mesure. Le code que je livre, je veux avoir plaisir à le rouvrir dans six mois.",
  },
  ia: {
    role: "Intelligence artificielle",
    title: ["L’art du", "dialogue."],
    intro:
      "Je conçois mes applications avec des agents IA. Ils proposent des architectures, codent et se relisent. Je décide de ce qu’on garde.",
  },
  web3: {
    role: "Web décentralisé",
    title: ["Un Web libre", "entre nos mains."],
    intro:
      "Si mon serveur s’éteint demain, j’aimerais que tu puisses encore lire ces mots. Et même héberger ce site à ton tour.",
  },
};
