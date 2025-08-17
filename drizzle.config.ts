import { env } from "@config/env/index.js";
import { defineConfig } from "drizzle-kit";

export default defineConfig({
  dialect: "postgresql",
  dbCredentials: {
    url: env.DATABASE_URL,
  },
  schema: "src/infra/persistence/drizzle/schema/*",
  out: "src/infra/persistence/drizzle/migrations",
  casing: "snake_case",
});
