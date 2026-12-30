import { cardMetadata, homeCard, twitter } from "@lib/social/cards";
import { renderCard } from "@lib/social/render-card";

export const generateImageMetadata = () => cardMetadata(homeCard, twitter);

export default function TwitterImage() {
  return renderCard(homeCard, twitter);
}
