import { env } from "@config/env/index.js";
import { configureSwagger } from "@config/swagger/index.js";
import { NestFactory } from "@nestjs/core";
import {
  FastifyAdapter,
  type NestFastifyApplication,
} from "@nestjs/platform-fastify";
import { patchNestJsSwagger } from "nestjs-zod";
import { AppModule } from "./app.module.js";

async function bootstrap() {
  const app = await NestFactory.create<NestFastifyApplication>(
    AppModule,
    new FastifyAdapter()
  );

  if (env.NODE_ENV === "development") {
    patchNestJsSwagger();
    configureSwagger(app);
  }

  await app.listen(env.PORT, env.HOST, (err) => {
    if (err) {
      console.error("[Library Management API] Error starting the server:", err);
      process.exit(1);
    }

    console.log(
      `[Library Management API] Server is running at http://${env.HOST}:${env.PORT}`
    );
  });
}

bootstrap();
