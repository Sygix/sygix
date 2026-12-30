import type { ContentCard } from "./cards";
import { fitText } from "./fit-text";
import { worlds } from "./worlds";

const lineHeight = 1.02;

export function ContentText({ world, title, summary }: ContentCard) {
  const { colors } = worlds[world];
  const fontSize = fitText([title], [4, 3.25, 2.75], { width: 29, height: 12.5, lineHeight });

  return (
    <div tw="flex flex-col" style={{ width: "29rem" }}>
      <div
        tw="font-semibold"
        style={{
          display: "block",
          fontFamily: "Cormorant Garamond",
          fontSize: `${fontSize}rem`,
          lineHeight,
          lineClamp: 3,
          wordBreak: "break-word",
        }}
      >
        {title}
      </div>
      <div tw="my-6 h-1 w-12" style={{ backgroundColor: colors.primary }} />
      <div
        tw="text-2xl"
        style={{
          display: "block",
          color: colors.secondary,
          fontFamily: "DM Sans",
          lineHeight: 1.3,
          lineClamp: 3,
          wordBreak: "break-word",
        }}
      >
        {summary.replaceAll("\u202f", "\u00a0")}
      </div>
    </div>
  );
}
