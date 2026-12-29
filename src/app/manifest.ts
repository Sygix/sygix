import type { MetadataRoute } from "next";
import { site } from "./(site)/site";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.name,
    lang: site.language,
    description: site.description,
    start_url: "./",
    scope: "./",
    display: "standalone",
    theme_color: site.themeColor,
    background_color: site.themeColor,
    icons: [
      { src: "./icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "./icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "./icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
