export type ResourceNotFoundErrorProps = {
  resouceName: string;
  resourceID: string;
  message?: string;
};

export class ResourceNotFoundError extends Error {
  resouceName: string;
  resourceID: string;

  constructor({
    resouceName,
    resourceID,
    message = `Resource ${resouceName} with ID ${resourceID} not found.`,
  }: ResourceNotFoundErrorProps) {
    super(message);
    this.resouceName = resouceName;
    this.resourceID = resourceID;
  }

  toString(): string {
    return `ResourceNotFoundError: ${this.message} (Resource: ${this.resouceName}, ID: ${this.resourceID})`;
  }
}
