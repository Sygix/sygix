import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { fonts } from "./assets/fonts";
import favicon from "./assets/images/favicon.png";
import { site } from "./site";
import "./assets/styles/theme.css";

export const metadata: Metadata = {
  metadataBase: site.url,
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  icons: { icon: favicon.src },
};

export const viewport: Viewport = {
  themeColor: site.themeColor,
};

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang={site.language}
      data-world="0"
      className={`${fonts} bg-background font-sans text-base text-foreground`}
    >
      <body>{children}</body>
    </html>
  );
}
