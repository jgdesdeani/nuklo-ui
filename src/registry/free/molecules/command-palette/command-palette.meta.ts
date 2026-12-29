import type { ComponentMeta } from "@/core/domain/component-meta";

export const commandPaletteMeta: ComponentMeta = {
  name: "command-palette",
  title: "Command palette",
  description: "Search and run anything from the keyboard with Ctrl K.",
  level: "molecule",
  category: "actions",
  tier: "free",
  dependencies: [],
  registryDependencies: ["dialog", "input"],
};
