import { ValueObject } from "@core/entities/value-object.js";
import { type Either, left, right } from "@shared/types/either.js";
import { InvalidIsbnError } from "../errors/InvalidIsbnError.js";

export type ISBNProps = {
  value: string;
};

export class ISBN extends ValueObject<ISBNProps> {
  static make(props: ISBNProps): Either<InvalidIsbnError, ISBN> {
    const normalized = props.value.replace(/[-\s]/g, "");

    const digitsCountRegExp = /^\d{10}(\d{3})?$/;

    if (!digitsCountRegExp.test(normalized)) {
      return left(
        new InvalidIsbnError("Invalid ISBN format (must be 10 or 13 digits)."),
      );
    }

    if (normalized.length === 10) {
      if (!ISBN.isValidIsbn10(normalized)) {
        return left(new InvalidIsbnError("Invalid ISBN-10 check digit."));
      }
    } else {
      if (!ISBN.isValidIsbn13(normalized)) {
        return left(new InvalidIsbnError("Invalid ISBN-13 check digit."));
      }
    }

    return right(new ISBN({ value: normalized }));
  }

  static isValidIsbn10(isbn10: string): boolean {
    let sum = 0;
    for (let i = 0; i < 9; i++) {
      sum += (10 - i) * Number.parseInt(isbn10.charAt(i));
    }

    const checkChar = isbn10.charAt(9).toUpperCase();

    const checkDigit = checkChar === "X" ? 10 : Number.parseInt(checkChar);

    sum += checkDigit;

    return sum % 11 === 0;
  }

  static isValidIsbn13(isbn13: string): boolean {
    let sum = 0;
    for (let i = 0; i < 12; i++) {
      const digit = Number.parseInt(isbn13.charAt(i));
      sum += i % 2 === 0 ? digit : digit * 3;
    }

    const checkDigit = (10 - (sum % 10)) % 10;

    return checkDigit === Number.parseInt(isbn13.charAt(12));
  }

  private constructor(props: ISBNProps) {
    super(props);
  }

  toString(): string {
    return this.props.value;
  }
}
