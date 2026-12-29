import type { World } from "@config/worlds";
import { clsxm } from "@lib/clsxm";
import Image from "next/image";

export function HeroEngraving({ world }: { world: World }) {
  return (
    <div
      aria-hidden="true"
      className={clsxm(
        "pointer-events-none relative min-h-40 flex-1 self-stretch md:my-2 md:min-h-0",
        world.name === "IA" ? "-scale-x-100" : "md:order-last",
      )}
    >
      <div className="absolute inset-0 isolate m-auto aspect-square max-h-full max-w-full">
        <span className="absolute inset-0 -z-10 scale-90 rounded-full border border-primary/20" />
        <span className="absolute inset-0 -z-10 scale-95 rounded-full border border-dashed border-primary/20" />
        <Image
          src={world.image}
          alt=""
          unoptimized
          loading="eager"
          className="size-full mask-x-from-95% mask-t-from-98% mask-b-from-90%"
        />
      </div>
    </div>
  );
}
