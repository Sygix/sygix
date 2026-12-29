import { clsxm } from "@lib/clsxm";
import { UnstyledText, type UnstyledTextProps } from "./unstyled-text";

const variants = {
  default: "text-foreground",
  primary: "text-primary",
  secondary: "text-secondary",
};

export type TextProps = UnstyledTextProps & { variant?: keyof typeof variants };

export function Text({ variant = "default", className, ...props }: TextProps) {
  return <UnstyledText className={clsxm(variants[variant], className)} {...props} />;
}
