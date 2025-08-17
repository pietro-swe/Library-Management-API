import { AggregateRoot } from "@core/entities/aggregate-root.js";
import type { UserProps } from "@domain/shared/types/user-props.js";

export abstract class UserAsAggregateRoot<
  TProps extends UserProps
> extends AggregateRoot<TProps> {
  public get username() {
    return this.props.username;
  }

  public get fullName() {
    return this.props.fullName;
  }

  public get email() {
    return this.props.email;
  }

  public get password() {
    return this.props.password;
  }

  public get createdAt() {
    return this.props.createdAt;
  }

  public get updatedAt() {
    return this.props.updatedAt;
  }

  protected touch(): void {
    this.props.updatedAt = new Date();
  }
}
