import type { World } from "@config/worlds";
import { clsxm } from "@lib/clsxm";

export function HeroTitle({ world }: { world: World }) {
  const isWeb3 = world.name === "Web3";
  return (
    <h1
      className={clsxm(
        "my-2 font-display tracking-tighter text-balance md:my-4 xl:my-6",
        isWeb3
          ? "text-5xl xs:text-6xl lg:text-7xl xl:text-8xl 3xl:text-9xl"
          : "text-6xl xs:text-7xl md:text-8xl md:leading-display xl:text-9xl 2xl:text-10xl 3xl:text-11xl",
      )}
    >
      {world.title[0]}{" "}
      <em className={clsxm("text-primary", isWeb3 ? "block" : "md:block")}>{world.title[1]}</em>
    </h1>
  );
}
