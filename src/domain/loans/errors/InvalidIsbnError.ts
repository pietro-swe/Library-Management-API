import type { DomainError } from "@core/errors/domain-error.js";

export class InvalidIsbnError extends Error implements DomainError {
  constructor(isbn: string) {
    super(`Invalid ISBN: ${isbn}`);
  }
}
