import { resolve } from "node:path";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { buildConfig } from "payload";

const connectionString =
  process.env.PAYLOAD_MIGRATING === "true"
    ? process.env.POSTGRES_URL_NON_POOLING || process.env.POSTGRES_URL
    : process.env.POSTGRES_URL;
const secret = process.env.PAYLOAD_SECRET;

if (!connectionString || !secret) {
  throw new Error("POSTGRES_URL et PAYLOAD_SECRET sont requis pour Payload.");
}

export default buildConfig({
  secret,
  typescript: { outputFile: resolve("src/payload-types.ts") },
  admin: { user: "users" },
  collections: [{ slug: "users", auth: true, fields: [] }],
  graphQL: { disable: true },
  db: postgresAdapter({
    pool: { connectionString, max: 3 },
    schemaName: "payload",
    push: false,
    disableCreateDatabase: true,
  }),
});
