import type { UniqueEntityID } from "@core/entities/unique-entity-id.js";
import type { BookCopy } from "@domain/loans/entities/book-copy.js";

export abstract class BookCopiesRepository {
  abstract findOneByID(id: UniqueEntityID): Promise<BookCopy | null>;
  abstract save(bookCopy: BookCopy): Promise<void>;
}
