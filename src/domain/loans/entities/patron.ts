import { MembershipStatus } from "@domain/loans/enums/membership-status.js";
import type { UserProps } from "@domain/shared/types/user-props.js";
import { User } from "../../shared/entities/user.js";

export type PatronProps = {
  membershipStatus: MembershipStatus;
} & UserProps;

export class Patron extends User<PatronProps> {
  isActive(): boolean {
    return this.props.membershipStatus === MembershipStatus.Active;
  }
}
