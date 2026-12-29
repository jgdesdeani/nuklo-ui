import { componentCategories, type ComponentCategory, type ComponentMeta } from "@/core/domain/component-meta";
import { catalog } from "@/registry/catalog";

export const categoryNames: Record<ComponentCategory, string> = {
  saas: "SaaS",
  actions: "Actions",
  forms: "Forms",
  overlays: "Windows and panels",
  navigation: "Navigation",
  feedback: "Feedback",
  data: "Data",
};

/** Free components in reading order: by category, then by title. */
export const freeComponents: readonly ComponentMeta[] = componentCategories.flatMap((category) =>
  catalog
    .filter((meta) => meta.tier === "free" && meta.category === category)
    .sort((one, two) => one.title.localeCompare(two.title)),
);

export const componentGroups = componentCategories
  .map((category) => ({
    category,
    name: categoryNames[category],
    items: freeComponents.filter((meta) => meta.category === category),
  }))
  .filter((group) => group.items.length > 0);
