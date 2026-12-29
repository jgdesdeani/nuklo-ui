import type { ComponentMeta } from "@/core/domain/component-meta";

export const drawerMeta: ComponentMeta = {
  name: "drawer",
  title: "Drawer",
  description: "Side panel for details and longer forms, with a fixed footer.",
  level: "atom",
  category: "overlays",
  tier: "free",
  dependencies: ["@radix-ui/react-dialog", "motion"],
  registryDependencies: [],
};
