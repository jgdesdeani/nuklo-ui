import { componentNameSchema, type ComponentMeta } from "../domain/component-meta";
import { planIncludes } from "../domain/plan";
import type { AuthPort } from "../ports/auth-port";
import type { RegistryRepositoryPort, SourceFile } from "../ports/registry-repository-port";
import type { VerifyLicense } from "./verify-license";

export type UnlockResult =
  | { status: "unlocked"; meta: ComponentMeta; files: readonly SourceFile[] }
  | { status: "not-found" }
  | { status: "unauthenticated" }
  | { status: "license-required" };

export class UnlockProComponent {
  constructor(
    private readonly auth: AuthPort,
    private readonly verifyLicense: VerifyLicense,
    private readonly registry: RegistryRepositoryPort,
  ) {}

  /** Source is read only after the license check passes. */
  async execute(rawName: unknown): Promise<UnlockResult> {
    const name = componentNameSchema.safeParse(rawName);
    if (!name.success) return { status: "not-found" };

    const meta = (await this.registry.list()).find(
      (item) => item.name === name.data && item.tier === "pro",
    );
    if (!meta) return { status: "not-found" };

    const user = await this.auth.getCurrentUser();
    if (!user) return { status: "unauthenticated" };

    const plan = await this.verifyLicense.execute(user.id);
    if (!planIncludes(plan, meta.tier)) return { status: "license-required" };

    return { status: "unlocked", meta, files: await this.registry.readComponent(meta) };
  }
}
