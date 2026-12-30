import { UnstyledLink, type UnstyledLinkProps } from "@components/elements/link/unstyled-link";
import { type ButtonVariant, buttonClasses } from "./button-classes";

export type ButtonLinkProps = UnstyledLinkProps & { variant?: ButtonVariant };

export function ButtonLink({ variant, className, ...props }: ButtonLinkProps) {
  return <UnstyledLink className={buttonClasses(variant, className)} {...props} />;
}
