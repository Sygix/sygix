import type { WorldId } from "@config/worlds";
import type { ReactNode } from "react";
import { worlds } from "./worlds";

type CardFrameProps = {
  world: WorldId;
  brand: string;
  engraving: string;
  mark: string;
  children: ReactNode;
};

export function CardFrame({ world, brand, engraving, mark, children }: CardFrameProps) {
  const { colors, light, texture, mirrored } = worlds[world];
  const textLeft = mirrored ? 648 : 84;

  return (
    <div
      tw="flex h-full w-full items-center"
      style={{ color: colors.foreground, backgroundColor: colors.background }}
    >
      <div tw="relative flex" style={{ width: 1200, height: 630 }}>
        <div tw="absolute inset-0" style={{ backgroundImage: light }} />
        <div tw="absolute inset-0" style={texture} />
        <img
          src={engraving}
          width={611}
          height={611}
          tw="absolute"
          style={{
            top: 13,
            left: mirrored ? 14 : 554,
            maskImage:
              "linear-gradient(to bottom, transparent, black 2%, black 91%, transparent 100%)",
          }}
          alt=""
        />
        <div
          tw="absolute flex items-center font-bold"
          style={{
            top: 95,
            left: textLeft,
            fontFamily: "Cormorant Garamond",
            fontSize: "3.25rem",
            letterSpacing: "-0.05em",
          }}
        >
          <img src={mark} width={93} tw="mr-3" alt="" />
          {brand}
        </div>
        <div
          tw="absolute flex flex-col justify-center"
          style={{ top: 196, left: textLeft, width: "30rem", height: 356 }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
