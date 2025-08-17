import { AggregateRoot } from "@core/entities/aggregate-root.js";
import type { UniqueEntityID } from "@core/entities/unique-entity-id.js";
import { BookCopyStatus } from "@domain/loans/enums/book-copy-status.js";
import type { Optional } from "@shared/types/optional.js";

export type BookCopyProps = {
  bookID: UniqueEntityID;
  status: BookCopyStatus;

  createdAt: Date;
  updatedAt?: Date;
};

export class BookCopy extends AggregateRoot<BookCopyProps> {
  static make(
    props: Optional<BookCopyProps, "createdAt">,
    id?: UniqueEntityID,
  ) {
    const bookCopy = new BookCopy(
      {
        bookID: props.bookID,
        status: props.status,
        createdAt: props.createdAt ?? new Date(),
        updatedAt: props.updatedAt,
      },
      id,
    );

    return bookCopy;
  }

  isAvailable(): boolean {
    return this.props.status === BookCopyStatus.Available;
  }

  markAsBorrowed(): void {
    if (this.props.status !== BookCopyStatus.Available) {
      throw new Error("Book copy is not available for borrowing.");
    }

    this.props.status = BookCopyStatus.OnLoan;
    this.#touch();
  }

  #touch() {
    this.props.updatedAt = new Date();
  }

  get bookID() {
    return this.props.bookID;
  }

  get status() {
    return this.props.status;
  }

  set status(status: BookCopyStatus) {
    this.props.status = status;
    this.#touch();
  }
}
