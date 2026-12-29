import type { World } from "@config/worlds";
import { clsxm } from "@lib/clsxm";
import Image from "next/image";

export function HeroEngraving({ world }: { world: World }) {
  return (
    <div
      aria-hidden="true"
      className={clsxm(
        `pointer-events-none relative my-auto shrink-0
        size-[min(82vw,clamp(31svh,120svh_-_40rem,37svh),29.0625rem)]
        md:absolute md:top-1/2 md:my-0 md:size-[50vw] md:-translate-x-1/2 md:-translate-y-[49%]
        lg:size-[min(50vw,75svh,55.9375rem)]`,
        world.name === "IA" ? "-scale-x-100 md:left-[24%]" : "md:left-3/4",
      )}
    >
      <span className="absolute inset-[4%] -z-10 rounded-full border border-primary/19" />
      <span className="absolute inset-[2%] -z-10 rounded-full border border-dashed border-primary/19" />
      <Image
        src={world.image}
        alt=""
        unoptimized
        loading="eager"
        className="size-full mask-[linear-gradient(transparent,black_2%_90%,transparent),linear-gradient(to_right,transparent,black_5%_95%,transparent)] mask-intersect"
      />
    </div>
  );
}
