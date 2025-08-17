import type { DomainError } from "@core/errors/domain-error.js";

export class MaximumNumberOfLoansReachedError
  extends Error
  implements DomainError
{
  constructor(patronID: string) {
    super(
      `Patron with ID ${patronID} has reached the maximum number of active loans.`,
    );
  }
}
