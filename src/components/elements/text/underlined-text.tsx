import { clsxm } from "@lib/clsxm";
import { Text, type TextProps } from "./text";

export type UnderlinedTextProps = TextProps & { underline?: "always" | "hover" };

export function UnderlinedText({ underline = "always", className, ...props }: UnderlinedTextProps) {
  return (
    <Text
      className={clsxm(
        "decoration-primary underline-offset-4",
        underline === "hover" ? "hover:underline" : "underline",
        className,
      )}
      {...props}
    />
  );
}
