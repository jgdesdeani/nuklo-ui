import type { Plan } from "./plan";

export type LicenseStatus = "active" | "refunded" | "revoked";

export interface License {
  readonly id: string;
  readonly ownerId: string;
  readonly plan: Plan;
  readonly status: LicenseStatus;
  /** Null for one-time purchases, which never expire. */
  readonly expiresAt: Date | null;
}

export function isLicenseActive(license: License, now: Date): boolean {
  if (license.status !== "active") return false;
  return license.expiresAt === null || license.expiresAt > now;
}
