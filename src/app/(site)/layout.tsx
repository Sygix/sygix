import { fonts } from "@assets/fonts";
import favicon from "@assets/images/favicon.png";
import {
  AnalyticsScript,
  ExternalLinks,
  PlaceholderScript,
  SmoothScroll,
  WorldScript,
  WorldSync,
} from "@components";
import { site } from "@config/site";
import { version } from "@config/version";
import { isIpfs } from "@lib/ipfs";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@assets/styles/theme.css";

const basePath = isIpfs ? (process.env.IPFS_BASE_PATH ?? "") : "";

export const metadata: Metadata = {
  metadataBase: site.url,
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  other: { version },
  icons: {
    icon: [
      { url: `${basePath}/favicon.ico`, type: "image/x-icon", sizes: "16x16 32x32 48x48" },
      { url: favicon.src, type: "image/png", sizes: "96x96" },
    ],
    apple: { url: `${basePath}/icons/apple-touch-icon.png`, sizes: "180x180", type: "image/png" },
  },
};

export const viewport: Viewport = {
  themeColor: site.themeColor,
};

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang={site.language}
      data-world="code"
      className={`${fonts} bg-background font-sans text-base text-foreground`}
      suppressHydrationWarning
    >
      <head>
        <WorldScript />
        <PlaceholderScript />
        <AnalyticsScript />
      </head>
      <body>
        <WorldSync />
        <SmoothScroll />
        <ExternalLinks />
        {children}
      </body>
    </html>
  );
}
