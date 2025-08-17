import type { DomainError } from "@core/errors/domain-error.js";

export class BookCopyNotAvailableForBorrowingError
  extends Error
  implements DomainError
{
  constructor(copyID: string) {
    super(`Book copy with ID ${copyID} is not available for borrowing.`);
  }
}
