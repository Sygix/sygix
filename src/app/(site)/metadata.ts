import type { Metadata } from "next";
import { site } from "./site";

type PageMetadata = {
  path: `/${string}`;
  type: "website" | "article";
  title: string;
  description: string;
};

export function pageMetadata({ path, type, title, description }: PageMetadata) {
  const url = new URL(path, site.url);

  return {
    title,
    description,
    alternates: { canonical: url },
    robots: { index: true, follow: true, "max-image-preview": "large" },
    openGraph: { type, url, siteName: site.name, locale: site.locale, title, description },
    twitter: { card: "summary_large_image", site: site.twitter, title, description },
  } satisfies Metadata;
}
