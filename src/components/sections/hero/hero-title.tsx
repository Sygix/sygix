import type { World } from "@config/worlds";
import { clsxm } from "@lib/clsxm";

export function HeroTitle({ world }: { world: World }) {
  const isWeb3 = world.name === "Web3";
  return (
    <h1
      className={clsxm(
        `mt-[0.14em] mb-[0.19em] font-display tracking-[-0.046em]
        md:mt-[0.21em] md:mb-[0.24em] md:-ml-[0.04em]`,
        isWeb3
          ? `text-5xl leading-[0.94] xs:text-6xl sm:text-7xl md:text-6xl md:leading-[0.95]
             lg:text-7xl xl:text-8xl 2xl:text-[7rem] 3xl:text-[7.5rem]`
          : `text-[3.5rem] leading-[1.06] xs:text-6xl sm:text-7xl md:text-8xl md:leading-[0.83]
             lg:text-[7rem] xl:text-9xl 2xl:text-[10rem] 3xl:text-[11rem] 4xl:text-[12rem]`,
      )}
    >
      {world.title[0]}{" "}
      <em className={clsxm("tracking-[-0.038em] text-primary", isWeb3 ? "block" : "md:block")}>
        {world.title[1]}
      </em>
    </h1>
  );
}
