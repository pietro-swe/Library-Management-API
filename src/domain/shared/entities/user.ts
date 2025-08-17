import { Entity } from "@core/entities/entity.js";
import type { UserProps } from "@domain/shared/types/user-props.js";

export abstract class User<TProps extends UserProps> extends Entity<TProps> {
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
