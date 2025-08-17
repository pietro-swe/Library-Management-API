import type { UniqueEntityID } from "@core/entities/unique-entity-id.js";
import type { Patron } from "@domain/loans/entities/patron.js";

export abstract class PatronsRepository {
  abstract findOneByID(id: UniqueEntityID): Promise<Patron | null>;
  abstract save(patron: Patron): Promise<void>;
}
