import { resolve } from "node:path";

/** @type {import("next").NextConfig} */
export default {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: { root: resolve("..") },
  basePath: process.env.IPFS_BASE_PATH ?? "",
};
