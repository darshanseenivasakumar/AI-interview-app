import "dotenv/config";
import { defineConfig } from "prisma/config";

// Prisma 7 configuration. The datasource URL lives here (used by migrations);
// the app connects at runtime through the pg driver adapter in src/lib/db/client.ts.
export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts",
  },
  datasource: {
    // Prefer a direct connection for migrations (Supabase: port 5432);
    // fall back to the pooled URL. Empty in demo mode — migrations aren't run.
    url: process.env.DIRECT_URL ?? process.env.DATABASE_URL ?? "",
  },
});
