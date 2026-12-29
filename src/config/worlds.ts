import forgeMark from "@assets/images/emblem-forge.webp";
import iaMark from "@assets/images/emblem-ia.webp";
import web3Mark from "@assets/images/emblem-web3.webp";
import forge from "@assets/images/hero-forge.webp";
import ia from "@assets/images/hero-ia.webp";
import web3 from "@assets/images/hero-web3.webp";

export const worlds = [
  {
    id: 0,
    name: "Code",
    palette: "orange",
    icon: "anvil",
    mark: forgeMark,
    image: forge,
    role: "Sygix · Développeur full-stack",
    title: ["Artisan", "du code."],
    intro:
      "Je développe des sites et des applications sur mesure. Le code que je livre, je veux avoir plaisir à le rouvrir dans six mois.",
  },
  {
    id: 1,
    name: "IA",
    palette: "violet",
    icon: "eye",
    mark: iaMark,
    image: ia,
    role: "Intelligence artificielle",
    title: ["L’art du", "dialogue."],
    intro:
      "Je conçois mes applications avec des agents IA. Ils proposent des architectures, codent et se relisent. Je décide de ce qu’on garde.",
  },
  {
    id: 2,
    name: "Web3",
    palette: "emerald",
    icon: "cube",
    mark: web3Mark,
    image: web3,
    role: "Web décentralisé",
    title: ["Un Web libre", "entre nos mains."],
    intro:
      "Si mon serveur s’éteint demain, j’aimerais que tu puisses encore lire ces mots. Et même héberger ce site à ton tour.",
  },
] as const;

export type World = (typeof worlds)[number];
