import { EachWorld } from "@components/elements";
import Image from "next/image";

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
          {({ image }) => (
            <Image
              src={image}
              alt=""
              unoptimized
              className="size-full mask-x-from-95% mask-t-from-98% mask-b-from-90%"
            />
          )}
        </EachWorld>
      </div>
    </div>
  );
}
