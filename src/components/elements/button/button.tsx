import { type ButtonVariant, buttonClasses } from "./button-classes";
import { UnstyledButton, type UnstyledButtonProps } from "./unstyled-button";

export type ButtonProps = UnstyledButtonProps & { variant?: ButtonVariant };

export function Button({ variant, className, ...props }: ButtonProps) {
  return <UnstyledButton className={buttonClasses(variant, className)} {...props} />;
}
