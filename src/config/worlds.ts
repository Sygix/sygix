import forgeMark from "@assets/images/emblem-forge.webp";
import iaMark from "@assets/images/emblem-ia.webp";
import web3Mark from "@assets/images/emblem-web3.webp";
import forge from "@assets/images/hero-forge.webp";
import ia from "@assets/images/hero-ia.webp";
import web3 from "@assets/images/hero-web3.webp";

export const worlds = [
  { id: "code", name: "Code", palette: "Orange", icon: "anvil", mark: forgeMark, image: forge },
  { id: "ia", name: "IA", palette: "Violet", icon: "eye", mark: iaMark, image: ia },
  { id: "web3", name: "Web3", palette: "Emerald", icon: "cube", mark: web3Mark, image: web3 },
] as const;

export type World = (typeof worlds)[number];
export type WorldId = World["id"];

export const worldStorageKey = "sygix-world";
