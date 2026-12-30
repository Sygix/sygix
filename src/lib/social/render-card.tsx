import { ImageResponse } from "next/og";
import { CardFrame } from "./card-frame";
import type { Card, CardSize } from "./cards";
import { ContentText } from "./content-text";
import { cardFonts } from "./fonts";
import { HomeText } from "./home-text";
import { cardImages, compressPng } from "./images";

export async function renderCard(card: Card, size: CardSize) {
  const [images, fonts] = await Promise.all([cardImages(card.world), cardFonts()]);

  const image = new ImageResponse(
    <CardFrame world={card.world} brand={card.brand} {...images}>
      {card.kind === "home" ? <HomeText {...card} /> : <ContentText {...card} />}
    </CardFrame>,
    { ...size, fonts },
  );
  return new Response(await compressPng(await image.arrayBuffer()), image);
}
