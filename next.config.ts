import { resolve } from "node:path";
import type { NextConfig } from "next";

export default async function nextConfig(): Promise<NextConfig> {
  if (process.env.IPFS_EXPORT === "1") {
    return {
      output: "export",
      trailingSlash: true,
      images: { unoptimized: true },
      turbopack: { root: resolve("..") },
      basePath: process.env.IPFS_BASE_PATH ?? "",
    };
  }

  const { withPayload } = await import("@payloadcms/next/withPayload");
  return withPayload({ poweredByHeader: false });
}
