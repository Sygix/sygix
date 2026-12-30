import type { HomeCard } from "./cards";
import { fitText } from "./fit-text";
import { worlds } from "./worlds";

const lineHeight = 0.84;

export function HomeText({ world, title, accent, role }: HomeCard) {
  const { colors } = worlds[world];
  const fontSize = fitText([title, accent], [9.375, 7.5, 6, 4.75, 4], {
    width: 30,
    height: 17.5,
    lineHeight,
  });

  return (
    <div tw="flex flex-col">
      <div
        tw="flex flex-col"
        style={{
          fontFamily: "Cormorant Garamond",
          fontSize: `${fontSize}rem`,
          lineHeight,
          marginLeft: -5,
          wordBreak: "break-word",
        }}
      >
        <div style={{ display: "block", letterSpacing: "-0.046em", lineClamp: 2 }}>{title}</div>
        <div
          tw="italic"
          style={{
            display: "block",
            color: colors.primary,
            letterSpacing: "-0.038em",
            lineClamp: 2,
          }}
        >
          {accent}
        </div>
      </div>
      <div
        tw="mt-12 flex items-center font-bold uppercase"
        style={{ fontFamily: "DM Sans", fontSize: "1.1875rem", letterSpacing: "0.13em" }}
      >
        <div
          tw="h-3 w-3"
          style={{
            backgroundColor: colors.primary,
            margin: "0 15px 1px 3px",
            transform: "rotate(45deg)",
          }}
        />
        <div tw="flex-1" style={{ display: "block", lineClamp: 1 }}>
          {role}
        </div>
      </div>
    </div>
  );
}
