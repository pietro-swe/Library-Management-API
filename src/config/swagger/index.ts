import type { NestFastifyApplication } from "@nestjs/platform-fastify";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";

export function configureSwagger(app: NestFastifyApplication): void {
  const config = new DocumentBuilder()
    .setTitle("Library Management API")
    .setDescription("API documentation for the Library Management System")
    .setVersion("1.0")
    .addBearerAuth()
    .addTag("books", "Operations related to books")
    .addTag("users", "Operations related to users")
    .addTag("loans", "Operations related to book loans")
    .build();

  const documentFactory = () => SwaggerModule.createDocument(app, config);

  SwaggerModule.setup("api/docs", app, documentFactory, {
    swaggerOptions: {
      persistAuthorization: true,
    },
  });
}
