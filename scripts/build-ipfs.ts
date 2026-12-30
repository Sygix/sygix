import { execFileSync } from "node:child_process";
import { cpSync, existsSync, renameSync, rmSync } from "node:fs";
import { resolve } from "node:path";

const dir = ".ipfs";
rmSync(dir, { recursive: true, force: true });
for (const path of [
  "src/app/(site)",
  "src/app/manifest.ts",
  "src/app/robots.ts",
  "src/app/sitemap.ts",
  "src/assets",
  "src/components",
  "src/config",
  "src/lib",
  "src/stores",
  "next.config.ts",
  "package.json",
  "postcss.config.json",
  "tsconfig.json",
]) {
  cpSync(path, `${dir}/${path}`, { recursive: true });
}
if (existsSync("public")) {
  cpSync("public", `${dir}/public`, { recursive: true });
}

execFileSync("node", [resolve("node_modules/next/dist/bin/next"), "build", "--turbopack"], {
  cwd: dir,
  env: { ...process.env, IPFS_EXPORT: "1" },
  stdio: "inherit",
});

rmSync("out", { recursive: true, force: true });
renameSync(`${dir}/out`, "out");
