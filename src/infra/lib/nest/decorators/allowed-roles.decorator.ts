import { SetMetadata } from "@nestjs/common";

export type Roles = "Admin" | "Patron";

export const AllowedRoles = (...roles: Roles[]) => SetMetadata("roles", roles);
