import type { DomainError } from "@core/errors/domain-error.js";

export class PatronMembershipInactiveError
  extends Error
  implements DomainError
{
  constructor(patronID: string) {
    super(`Patron membership with ID ${patronID} is not active.`);
  }
}
