import type { ComponentMeta } from "@/core/domain/component-meta";

export const segmentedControlMeta: ComponentMeta = {
  name: "segmented-control",
  title: "Segmented control",
  description: "Two to five options in a row, with a marker that slides to the choice.",
  level: "atom",
  category: "navigation",
  tier: "free",
  dependencies: ["@radix-ui/react-radio-group", "motion"],
  registryDependencies: [],
  extraTokens: ["raised"],
};
