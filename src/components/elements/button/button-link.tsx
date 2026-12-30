"use client";

import { UnstyledLink, type UnstyledLinkProps } from "@components/elements/link/unstyled-link";
import { type ButtonVariant, useButtonClasses } from "./use-button-classes";

export type ButtonLinkProps = UnstyledLinkProps & { variant?: ButtonVariant };

export function ButtonLink({ variant, className, ...props }: ButtonLinkProps) {
  const classes = useButtonClasses(variant, className);
  return <UnstyledLink className={classes} {...props} />;
}
