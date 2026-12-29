import type { ComponentMeta } from "@/core/domain/component-meta";

export const dialogMeta: ComponentMeta = {
  name: "dialog",
  title: "Dialog",
  description: "Focused window for a decision or a short form.",
  level: "atom",
  category: "overlays",
  tier: "free",
  dependencies: ["@radix-ui/react-dialog", "motion"],
  registryDependencies: [],
};
