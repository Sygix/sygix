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
    <div className="relative flex flex-1 flex-col items-center pb-6 md:flex-row md:py-[clamp(2.375rem,6svh,5.375rem)]">
      <HeroEngraving world={world} />
      <div
        className={clsxm(
          "relative text-center md:text-left",
          world.name === "IA" ? "md:ml-auto md:w-[45%]" : "md:w-[49%]",
        )}
      >
        <div aria-live="polite" aria-atomic="true">
          <Text
            as="p"
            variant="primary"
            id="role"
            className="flex items-center justify-center gap-2 text-xs leading-[1.4] font-bold tracking-[0.105em] uppercase md:justify-start md:gap-3 md:tracking-[0.13em]"
          >
            <Icon name="sun" className="size-4 md:size-6" />
            {world.role}
          </Text>
          <HeroTitle world={world} />
          <Text
            as="p"
            variant="secondary"
            id="intro"
            className="mx-auto max-w-[27em] leading-[1.43] tracking-[-0.012em] text-balance md:mx-0 md:max-w-[23em] md:leading-[1.55] md:text-pretty"
          >
            {world.intro}
          </Text>
        </div>
        <HeroActions />
      </div>
    </div>
  );
}
