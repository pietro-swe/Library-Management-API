import { UniqueEntityID } from "@core/entities/unique-entity-id.js";
import type { ResourceNotFoundError } from "@core/errors/resource-not-found.js";
import type { Loan } from "@domain/loans/entities/loan.js";
import type { BookCopyNotAvailableForBorrowingError } from "@domain/loans/errors/BookCopyNotAvailableForBorrowingError.js";
import type { MaximumNumberOfLoansReachedError } from "@domain/loans/errors/MaximumNumberOfLoansReachedError.js";
import type { PatronMembershipInactiveError } from "@domain/loans/errors/PatronMembershipInactiveError.js";
import type { BorrowingService } from "@domain/loans/services/borrowing-service.js";
import { type Either, right } from "@shared/types/either.js";

export class BorrowBookCopyUseCase {
  readonly #borrowingService: BorrowingService;

  constructor(borrowingService: BorrowingService) {
    this.#borrowingService = borrowingService;
  }

  async execute(
    patronID: string,
    copyID: string,
    dueDate: Date,
  ): Promise<
    Either<
      | ResourceNotFoundError
      | PatronMembershipInactiveError
      | BookCopyNotAvailableForBorrowingError
      | MaximumNumberOfLoansReachedError,
      Loan
    >
  > {
    const result = await this.#borrowingService.borrowBook(
      new UniqueEntityID(patronID),
      new UniqueEntityID(copyID),
      dueDate,
    );

    if (result.isLeft()) {
      return result;
    }

    return right(result.value);
  }
}
