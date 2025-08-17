import { env } from "@config/env/index.js";
import { drizzle } from "drizzle-orm/node-postgres";

export const db = drizzle(env.DATABASE_URL, {
  casing: "snake_case",
});
