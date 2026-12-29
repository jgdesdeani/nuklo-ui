import type { ComponentTier } from "./component-meta";

export type Plan = "free" | "pro";

export function planIncludes(plan: Plan, tier: ComponentTier): boolean {
  return tier === "free" || plan === "pro";
}
