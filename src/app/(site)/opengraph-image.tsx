import { cardMetadata, homeCard, openGraph } from "@lib/social/cards";
import { renderCard } from "@lib/social/render-card";

export const generateImageMetadata = () => cardMetadata(homeCard, openGraph);

export default function OpenGraphImage() {
  return renderCard(homeCard, openGraph);
}
