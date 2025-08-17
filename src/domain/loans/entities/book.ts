import { AggregateRoot } from "@core/entities/aggregate-root.js";
import type { UniqueEntityID } from "@core/entities/unique-entity-id.js";
import type { Optional } from "@shared/types/optional.js";
import type { ISBN } from "../value-objects/isbn.js";

export type BookProps = {
  title: string;
  author: string;
  isbn: ISBN;
  publishedYear: number;
  copiesIDs: UniqueEntityID[];
  createdAt: Date;
  deletedAt?: Date;
  updatedAt?: Date;
};

export class Book extends AggregateRoot<BookProps> {
  static make(
    props: Optional<BookProps, "createdAt" | "copiesIDs">,
    id?: UniqueEntityID,
  ) {
    const book = new Book(
      {
        title: props.title,
        author: props.author,
        isbn: props.isbn,
        publishedYear: props.publishedYear,
        copiesIDs: props.copiesIDs ?? [],
        createdAt: props.createdAt ?? new Date(),
        deletedAt: props.deletedAt,
        updatedAt: props.updatedAt,
      },
      id,
    );

    return book;
  }

  isDeleted(): boolean {
    return this.props.deletedAt !== undefined;
  }

  markAsDeleted(): void {
    this.props.deletedAt = new Date();
    this.#touch();
  }

  #touch() {
    this.props.updatedAt = new Date();
  }

  get title() {
    return this.props.title;
  }

  get author() {
    return this.props.author;
  }

  get publishedYear() {
    return this.props.publishedYear;
  }

  get isbn() {
    return this.props.isbn;
  }

  get copiesIDs() {
    return this.props.copiesIDs;
  }

  set copiesIDs(copiesIDs: UniqueEntityID[]) {
    this.props.copiesIDs = copiesIDs;
    this.#touch();
  }

  get createdAt() {
    return this.props.createdAt;
  }

  get deletedAt() {
    return this.props.deletedAt;
  }

  get updatedAt() {
    return this.props.updatedAt;
  }
}
