import { resolve } from "node:path";
import type { NextConfig } from "next";
import { version } from "./package.json";

export default async function nextConfig(): Promise<NextConfig> {
  if (process.env.IPFS_EXPORT === "1") {
    return {
      agentRules: false,
      output: "export",
      generateBuildId: () => version,
      trailingSlash: true,
      images: { unoptimized: true },
      turbopack: { root: resolve("..") },
      basePath: process.env.IPFS_BASE_PATH ?? "",
    };
  }

  const { withPayload } = await import("@payloadcms/next/withPayload");
  const config = withPayload({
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

  return {
    ...config,
    async headers() {
      const rules = (await config.headers?.()) ?? [];
      return rules.map((rule) =>
        rule.headers.some(({ key }) => key === "Critical-CH")
          ? { ...rule, source: "/admin/:path*" }
          : rule,
      );
    },
  };
}
