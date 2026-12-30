import { type World, worlds } from "@config/worlds";
import type { ReactNode } from "react";
import { WorldOnly } from "./world-only";

export function EachWorld({ children }: { children: (world: World) => ReactNode }) {
  return worlds.map((world) => (
    <WorldOnly key={world.id} world={world.id}>
      {children(world)}{" "}
    </WorldOnly>
  ));
}
