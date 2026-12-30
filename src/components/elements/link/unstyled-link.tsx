import { site } from "@config/site";
import { clsxm } from "@lib/clsxm";
import Link, { type LinkProps } from "next/link";
import type { ComponentProps } from "react";

const webUrl = /^(?:https?:)?\/\//i;
const nativeUrl = /^(?:#|\/\/|[a-z][a-z\d+.-]*:)/i;

export type UnstyledLinkProps = ComponentProps<"a"> &
  Pick<LinkProps, "prefetch" | "replace" | "scroll"> & {
    href: string;
    openNewTab?: boolean;
  };

function newTabProps({
  className,
  children,
  "aria-label": label,
  ...props
}: ComponentProps<"a">): ComponentProps<"a"> {
  const notice = ` (${site.newTabNotice})`;
  return {
    target: "_blank",
    rel: "noopener noreferrer",
    ...props,
    className: clsxm("cursor-newtab", className),
    "aria-label": label && label.replace(notice, "") + notice,
    children: (
      <>
        {children}
        {!label && <span className="sr-only">{notice}</span>}
      </>
    ),
  };
}

export function UnstyledLink({
  href,
  openNewTab = webUrl.test(href),
  prefetch,
  replace,
  scroll,
  ...props
}: UnstyledLinkProps) {
  const linkProps = openNewTab ? newTabProps(props) : props;
  if (nativeUrl.test(href)) return <a href={href} {...linkProps} />;
  return <Link href={href} prefetch={prefetch} replace={replace} scroll={scroll} {...linkProps} />;
}
