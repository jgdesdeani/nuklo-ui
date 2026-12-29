import type { ComponentMeta } from "@/core/domain/component-meta";

export const fileDropzoneMeta: ComponentMeta = {
  name: "file-dropzone",
  title: "File dropzone",
  description: "Drop or browse for files, with checks for type and size.",
  level: "atom",
  category: "forms",
  tier: "free",
  dependencies: [],
  registryDependencies: [],
  extraTokens: ["core"],
};
