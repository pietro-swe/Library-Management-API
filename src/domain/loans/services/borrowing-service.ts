import { UniqueEntityID } from "@core/entities/unique-entity-id.js";
import { ResourceNotFoundError } from "@core/errors/resource-not-found.js";
import { DomainEvents } from "@core/events/domain-events.js";
import { Loan } from "@domain/loans/entities/loan.js";
import { BookCopyNotAvailableForBorrowingError } from "@domain/loans/errors/BookCopyNotAvailableForBorrowingError.js";
import { MaximumNumberOfLoansReachedError } from "@domain/loans/errors/MaximumNumberOfLoansReachedError.js";
import { PatronMembershipInactiveError } from "@domain/loans/errors/PatronMembershipInactiveError.js";
import type { BookCopiesRepository } from "@domain/loans/repositories/book-copies-repository.js";
import type { LoansRepository } from "@domain/loans/repositories/loans-repository.js";
import type { PatronsRepository } from "@domain/loans/repositories/patrons-repository.js";
import { Injectable } from "@nestjs/common";
import { type Either, left, right } from "@shared/types/either.js";

@Injectable()
export class BorrowingService {
  readonly #loansRepository: LoansRepository;
  readonly #patronsRepository: PatronsRepository;
  readonly #bookCopiesRepository: BookCopiesRepository;

  constructor(
    loansRepository: LoansRepository,
    patronsRepository: PatronsRepository,
    bookCopiesRepository: BookCopiesRepository,
  ) {
    this.#loansRepository = loansRepository;
    this.#patronsRepository = patronsRepository;
    this.#bookCopiesRepository = bookCopiesRepository;
  }

  async borrowBook(
    patronID: UniqueEntityID,
    copyID: UniqueEntityID,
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
    const patron = await this.#patronsRepository.findOneByID(patronID);

    if (!patron) {
      return left(
        new ResourceNotFoundError({
          resouceName: "Patron",
          resourceID: patronID.toString(),
        }),
      );
    }

    if (!patron.isActive()) {
      return left(new PatronMembershipInactiveError(patronID.toString()));
    }

    const activeLoans =
      await this.#loansRepository.findActiveLoansByPatronID(patronID);

    if (activeLoans.length >= 5) {
      return left(new MaximumNumberOfLoansReachedError(patronID.toString()));
    }

    const copy = await this.#bookCopiesRepository.findOneByID(copyID);
    if (!copy) {
      return left(
        new ResourceNotFoundError({
          resouceName: "BookCopy",
          resourceID: copyID.toString(),
        }),
      );
    }

    if (copy.isAvailable()) {
      return left(new BookCopyNotAvailableForBorrowingError(copyID.toString()));
    }

    const loan = Loan.borrow(new UniqueEntityID(), patronID, copyID, dueDate);

    await this.#loansRepository.save(loan);
    copy.markAsBorrowed();
    await this.#bookCopiesRepository.save(copy);

    DomainEvents.dispatchEventsForAggregate(loan.id);

    return right(loan);
  }
}
