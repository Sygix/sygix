"use client";

import { UnstyledButton, type UnstyledButtonProps } from "./unstyled-button";
import { type ButtonVariant, useButtonClasses } from "./use-button-classes";

export type ButtonProps = UnstyledButtonProps & { variant?: ButtonVariant };

export function Button({ variant, className, ...props }: ButtonProps) {
  const classes = useButtonClasses(variant, className);
  return <UnstyledButton className={classes} {...props} />;
}
