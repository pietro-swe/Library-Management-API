import type { UniqueEntityID } from "@core/entities/unique-entity-id.js";
import type { Loan } from "@domain/loans/entities/loan.js";

export abstract class LoansRepository {
  abstract findOneByID(id: UniqueEntityID): Promise<Loan | null>;
  abstract findManyByPatronID(patronID: UniqueEntityID): Promise<Loan[]>;
  abstract findManyByCopyID(copyID: UniqueEntityID): Promise<Loan[]>;
  abstract findActiveLoansByPatronID(patronID: UniqueEntityID): Promise<Loan[]>;
  abstract save(loan: Loan): Promise<void>;
  abstract delete(id: UniqueEntityID): Promise<void>;
}
