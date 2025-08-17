import type { UniqueEntityID } from "@core/entities/unique-entity-id.js";
import type { DomainEvent } from "@core/events/domain-event.js";

export class BookBorrowed implements DomainEvent {
  readonly loanID: UniqueEntityID;
  readonly patronID: UniqueEntityID;
  readonly copyID: UniqueEntityID;
  readonly dueDate: Date;
  ocurredAt: Date;

  constructor(
    loanID: UniqueEntityID,
    patronID: UniqueEntityID,
    copyID: UniqueEntityID,
    dueDate: Date,
  ) {
    this.loanID = loanID;
    this.patronID = patronID;
    this.copyID = copyID;
    this.dueDate = dueDate;
    this.ocurredAt = new Date();
  }

  getAggregateId(): UniqueEntityID {
    return this.loanID;
  }
}
