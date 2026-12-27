import { execFileSync } from "node:child_process";
import { cpSync, existsSync, renameSync, rmSync } from "node:fs";
import { resolve } from "node:path";

// Next scans every route in app/. Build a separate tree to keep Payload server-only.
const dir = ".ipfs";
rmSync(dir, { recursive: true, force: true });
for (const path of ["src/app/(site)", "package.json", "postcss.config.mjs", "tsconfig.json"]) {
  cpSync(path, `${dir}/${path}`, { recursive: true });
}
if (existsSync("public")) {
  cpSync("public", `${dir}/public`, { recursive: true });
}
cpSync("scripts/next.ipfs.mjs", `${dir}/next.config.mjs`);

execFileSync("node", [resolve("node_modules/next/dist/bin/next"), "build", "--turbopack"], {
  cwd: dir,
  stdio: "inherit",
});

rmSync("out", { recursive: true, force: true });
renameSync(`${dir}/out`, "out");
