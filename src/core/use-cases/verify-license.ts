import { isLicenseActive } from "../domain/license";
import type { Plan } from "../domain/plan";
import type { PaymentPort } from "../ports/payment-port";

export class VerifyLicense {
  constructor(private readonly payments: PaymentPort) {}

  /** Returns the plan the user can use right now. */
  async execute(ownerId: string, now: Date = new Date()): Promise<Plan> {
    const licenses = await this.payments.findLicensesByOwner(ownerId);
    const hasPro = licenses.some(
      (license) =>
        license.ownerId === ownerId &&
        license.plan === "pro" &&
        isLicenseActive(license, now),
    );
    return hasPro ? "pro" : "free";
  }
}
