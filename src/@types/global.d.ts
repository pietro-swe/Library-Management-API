import fastify from "fastify";

type UserPayload = {
  sub: string;
  username: string;
  email: string;
  kind: "Admin" | "Patron";
};

declare module "fastify" {
  export interface FastifyRequest {
    user?: UserPayload;
  }
}
