import type { UniqueEntityID } from "@core/entities/unique-entity-id.js";

export interface DomainEvent {
  ocurredAt: Date;
  getAggregateId(): UniqueEntityID;
}
