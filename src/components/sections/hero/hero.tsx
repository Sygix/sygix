"use client";

import { Icon, Text } from "@components/elements";
import { clsxm } from "@lib/clsxm";
import { useWorldStore } from "@stores/world";
import { HeroActions } from "./hero-actions";
import { HeroEngraving } from "./hero-engraving";
import { HeroTitle } from "./hero-title";

export function Hero() {
  const world = useWorldStore((state) => state.world);
  return (
    <div className="flex flex-1 flex-col gap-3 pt-3 pb-6 md:grid md:grid-cols-2 md:items-center md:gap-0 md:py-0">
      <HeroEngraving world={world} />
      <div
        className={clsxm(
          "text-center md:py-6 md:text-left",
          world.name === "IA" && "md:pl-6 lg:pl-12",
        )}
      >
        <div aria-live="polite" aria-atomic="true">
          <Text
            as="p"
            variant="primary"
            id="role"
            className="flex items-center justify-center gap-2 text-xs font-bold tracking-widest uppercase md:justify-start md:gap-3"
          >
            <Icon name="sun" className="size-4 md:size-6" />
            {world.role}
          </Text>
          <HeroTitle world={world} />
          <Text
            as="p"
            variant="secondary"
            id="intro"
            className="mx-auto max-w-md text-balance md:mx-0 md:max-w-sm md:text-pretty"
          >
            {world.intro}
          </Text>
        </div>
        <HeroActions />
      </div>
    </div>
  );
}
