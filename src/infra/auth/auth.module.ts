import { env } from "@config/env/index.js";
import { JwtAuthGuard } from "@infra/lib/nest/guards/auth.guard.js";
import { Module } from "@nestjs/common";
import { APP_GUARD } from "@nestjs/core";
import { JwtModule } from "@nestjs/jwt";

@Module({
  imports: [
    JwtModule.registerAsync({
      global: true,
      useFactory: () => {
        const privateKey = env.JWT_PRIVATE_KEY;
        const publicKey = env.JWT_PUBLIC_KEY;

        return {
          signOptions: {
            algorithm: "RS256",
          },
          privateKey: Buffer.from(privateKey, "base64"),
          publicKey: Buffer.from(publicKey, "base64"),
        };
      },
    }),
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
  ],
})
export class AuthModule {}
