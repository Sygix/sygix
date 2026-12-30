import type { ComponentProps } from "react";

export type UnstyledButtonProps = ComponentProps<"button">;

export function UnstyledButton({ type = "button", ...props }: UnstyledButtonProps) {
  return <button type={type} {...props} />;
}
