import { AggregateRoot } from "@core/entities/aggregate-root.js";
import type { UniqueEntityID } from "@core/entities/unique-entity-id.js";
import { LoanStatus } from "@domain/loans/enums/loan-status.js";
import { BookBorrowed } from "@domain/loans/events/book-borrowed.js";
import type { Optional } from "@shared/types/optional.js";

export type LoanProps = {
  patronID: UniqueEntityID;
  copyID: UniqueEntityID;
  dueDate: Date;
  status: LoanStatus;
  returnedAt?: Date;
  createdAt: Date;
  updatedAt?: Date;
};

export class Loan extends AggregateRoot<LoanProps> {
  static make(props: Optional<LoanProps, "createdAt">, id?: UniqueEntityID) {
    const loan = new Loan(
      {
        patronID: props.patronID,
        copyID: props.copyID,
        dueDate: props.dueDate,
        status: props.status,
        returnedAt: props.returnedAt,
        createdAt: props.createdAt ?? new Date(),
        updatedAt: props.updatedAt,
      },
      id,
    );

    return loan;
  }

  static borrow(
    id: UniqueEntityID,
    patronID: UniqueEntityID,
    copyID: UniqueEntityID,
    dueDate: Date,
  ) {
    const loan = new Loan(
      {
        patronID,
        copyID,
        dueDate,
        status: LoanStatus.Active,
        createdAt: new Date(),
      },
      id,
    );

    loan.addDomainEvent(new BookBorrowed(loan.id, patronID, copyID, dueDate));

    return loan;
  }

  extendDueDate(newDueDate: Date): void {
    if (newDueDate <= this.props.dueDate) {
      throw new Error("New due date must be later than the current due date.");
    }

    this.props.dueDate = newDueDate;
    this.#touch();
  }

  isOverdue() {
    return (
      this.props.dueDate.getTime() < new Date().getTime() &&
      !this.props.returnedAt
    );
  }

  markAsOverdue(): void {
    if (!this.isOverdue()) {
      return;
    }

    this.props.status = LoanStatus.Overdue;
    this.#touch();
  }

  markAsReturned(): void {
    this.props.returnedAt = new Date();
    this.props.status = LoanStatus.Returned;
    this.#touch();
  }

  #touch(): void {
    this.props.updatedAt = new Date();
  }

  get patronID() {
    return this.props.patronID;
  }

  get copyID() {
    return this.props.copyID;
  }

  get dueDate() {
    return this.props.dueDate;
  }

  get returnedAt() {
    return this.props.returnedAt;
  }

  get status() {
    return this.props.status;
  }

  get createdAt() {
    return this.props.createdAt;
  }

  get updatedAt() {
    return this.props.updatedAt;
  }
}
