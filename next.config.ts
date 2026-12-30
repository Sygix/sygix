import { resolve } from "node:path";
import type { NextConfig } from "next";

export default async function nextConfig(): Promise<NextConfig> {
  if (process.env.IPFS_EXPORT === "1") {
    return {
      agentRules: false,
      output: "export",
      trailingSlash: true,
      images: { unoptimized: true },
      turbopack: { root: resolve("..") },
      basePath: process.env.IPFS_BASE_PATH ?? "",
    };
  }

  const { withPayload } = await import("@payloadcms/next/withPayload");
  return withPayload({
    agentRules: false,
    poweredByHeader: false,
    images: { formats: ["image/avif", "image/webp"], qualities: [75, 90] },
    async headers() {
      return ["/api/:path*", "/admin/:path*"].map((source) => ({
        source,
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      }));
    },
  });
}
