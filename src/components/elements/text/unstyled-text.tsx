import type { ComponentProps } from "react";

export type UnstyledTextProps =
  ({ as?: "span" } & ComponentProps<"span">) | ({ as: "p" } & ComponentProps<"p">);

export function UnstyledText(props: UnstyledTextProps) {
  if (props.as === "p") {
    const { as: Tag, ...rest } = props;
    return <Tag {...rest} />;
  }
  const { as: Tag = "span", ...rest } = props;
  return <Tag {...rest} />;
}
