import { site } from "@config/site";
import type { WorldId } from "@config/worlds";
import { worlds } from "./worlds";

export const openGraph = { width: 1200, height: 630 };
export const twitter = { width: 1200, height: 600 };

export type CardSize = { width: number; height: number };

type BaseCard = { world: WorldId; brand: string; title: string };
export type HomeCard = BaseCard & { kind: "home"; accent: string; role: string };
export type ContentCard = BaseCard & { kind: "content"; summary: string };
export type Card = HomeCard | ContentCard;

export const homeCard: HomeCard = {
  kind: "home",
  world: "code",
  brand: site.name,
  title: "Artisan",
  accent: "du code.",
  role: "Développeur full-stack",
};

function cardAlt(card: Card) {
  return card.kind === "home"
    ? `${card.brand}, ${card.title} ${card.accent} ${card.role}. ${worlds[card.world].scene}`
    : `${card.brand} : ${card.title}. ${card.summary}`;
}

export function cardMetadata(card: Card, size: CardSize) {
  return [{ id: "card.png", alt: cardAlt(card), size, contentType: "image/png" }];
}
