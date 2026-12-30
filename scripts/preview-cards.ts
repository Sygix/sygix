import { mkdir, writeFile } from "node:fs/promises";
import { type Card, homeCard, openGraph, twitter } from "@lib/social/cards";
import { renderCard } from "@lib/social/render-card";

const cards = {
  home: homeCard,
  "home-long": {
    ...homeCard,
    title: "L’œuvre d’un artisan passionné",
    accent: "du code et des agents «\u00a0intelligents\u00a0»",
  },
  article: {
    kind: "content",
    world: "code",
    brand: homeCard.brand,
    title: "Publier un site avec Next.js et IPFS",
    summary:
      "Comment produire un site autonome à partir de pages gérées dans Payload, sans exposer l’administration.",
  },
} satisfies Record<string, Card>;

await mkdir(".cards", { recursive: true });
for (const world of ["code", "ia", "web3"] as const) {
  for (const [name, card] of Object.entries(cards)) {
    for (const [format, size] of Object.entries({ "open-graph": openGraph, twitter })) {
      const image = await renderCard({ ...card, world }, size);
      await writeFile(`.cards/${world}-${name}-${format}.png`, await image.bytes());
    }
  }
}
