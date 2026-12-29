import type { ComponentMeta } from "@/core/domain/component-meta";

export const avatarMeta: ComponentMeta = {
  name: "avatar",
  title: "Avatar",
  description: "Initials for a person, with an optional photo on top.",
  level: "atom",
  category: "data",
  tier: "free",
  dependencies: ["class-variance-authority"],
  registryDependencies: [],
};
