import type { License } from "../domain/license";

export interface PaymentPort {
  findLicensesByOwner(ownerId: string): Promise<readonly License[]>;
}
