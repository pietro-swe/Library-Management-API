import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "production", "test"]),
  PORT: z.coerce.number().default(3000),
  HOST: z.string().default("0.0.0.0"),
  DATABASE_URL: z.string().url(),
  JWT_PRIVATE_KEY: z.string().min(1),
  JWT_PUBLIC_KEY: z.string().min(1),
  JWT_EXPIRATION_TIME: z.string().default("1h"),
  JWT_ISSUER: z.string().default("LibraryManagementAPI"),
  REDIS_HOST: z.string().default("127.0.0.1"),
  REDIS_PORT: z.coerce.number().default(6379),
  REDIS_DB: z.coerce.number().default(0),
  LOG_LEVEL: z
    .enum(["log", "fatal", "error", "warn", "debug", "verbose"])
    .default("verbose"),
});

const parseResult = envSchema.safeParse(process.env);

if (!parseResult.success) {
  console.error(
    "[Library Management API] Invalid environment variables:",
    parseResult.error.format(),
  );
  process.exit(1);
}

export const env = parseResult.data;
