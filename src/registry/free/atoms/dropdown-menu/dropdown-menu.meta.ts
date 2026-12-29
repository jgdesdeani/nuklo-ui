import type { ComponentMeta } from "@/core/domain/component-meta";

export const dropdownMenuMeta: ComponentMeta = {
  name: "dropdown-menu",
  title: "Dropdown menu",
  description: "List of actions with icons, shortcuts and a destructive style.",
  level: "atom",
  category: "actions",
  tier: "free",
  dependencies: ["@radix-ui/react-dropdown-menu"],
  registryDependencies: [],
};
