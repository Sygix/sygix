import codeBlur from "@assets/images/hero-forge-blur.svg" with { type: "text" };
import iaBlur from "@assets/images/hero-ia-blur.svg" with { type: "text" };
import web3Blur from "@assets/images/hero-web3-blur.svg" with { type: "text" };
import { EachWorld } from "@components/elements";
import type { WorldId } from "@config/worlds";
import Image from "next/image";

const blurs: Record<WorldId, string> = { code: codeBlur, ia: iaBlur, web3: web3Blur };

export function HeroEngraving() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative min-h-40 flex-1 self-stretch md:my-2 md:min-h-0 not-ia:md:order-last ia:-scale-x-100"
    >
      <div className="absolute inset-0 isolate m-auto aspect-square max-h-full max-w-full">
        <span className="absolute inset-0 -z-10 scale-90 rounded-full border border-primary/20" />
        <span className="absolute inset-0 -z-10 scale-95 rounded-full border border-dashed border-primary/20" />
        <EachWorld>
          {({ id, image }) => (
            <Image
              src={image}
              alt=""
              quality={90}
              sizes="(min-width: 109rem) 48rem, (min-width: 48rem) 44vw, 88vw"
              fetchPriority="high"
              suppressHydrationWarning
              placeholder={`data:image/svg+xml,${encodeURIComponent(blurs[id])}`}
              className="size-full mask-x-from-95% mask-t-from-98% mask-b-from-90%"
            />
          )}
        </EachWorld>
      </div>
    </div>
  );
}
