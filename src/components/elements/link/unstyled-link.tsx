import type { ComponentProps } from "react";

export type UnstyledLinkProps = ComponentProps<"a"> & { href: string };

export function UnstyledLink({ href, ...props }: UnstyledLinkProps) {
  return <a href={href} {...props} />;
}
