import type { ComponentMeta } from "../domain/component-meta";
import { colorTokens } from "../domain/design-tokens";
import type { RegistryRepositoryPort, SourceFile } from "../ports/registry-repository-port";

interface RegistryFile {
  path: string;
  type: "registry:component" | "registry:lib";
  target: string;
  content: string;
}

export interface RegistryItem {
  $schema: string;
  name: string;
  type: "registry:component" | "registry:lib";
  title: string;
  description: string;
  dependencies: string[];
  registryDependencies: string[];
  files: RegistryFile[];
  cssVars?: Record<"theme" | "light" | "dark", Record<string, string>>;
}

const ITEM_SCHEMA = "https://ui.shadcn.com/schema/registry-item.json";
const MOTION_IMPORT = "@/lib/motion-presets";
const INTERNAL_IMPORT = /@\/registry\/free\/(?:atoms|molecules|organisms|screens)\//g;

/** Builds the public shadcn registry. Pro components are never read. */
export class GenerateRegistryJson {
  constructor(private readonly registry: RegistryRepositoryPort) {}

  async execute(baseUrl: string): Promise<RegistryItem[]> {
    const all = await this.registry.list();
    const free = all.filter((meta) => meta.tier === "free");
    const freeNames = new Set(free.map((meta) => meta.name));
    const itemUrl = (name: string) => `${baseUrl.replace(/\/+$/, "")}/r/${name}.json`;

    const items: RegistryItem[] = [motionPresetsItem(await this.registry.readMotionPresets())];

    for (const meta of free) {
      const missing = meta.registryDependencies.filter((name) => !freeNames.has(name));
      if (missing.length > 0) {
        throw new Error(`"${meta.name}" is free but depends on: ${missing.join(", ")}`);
      }
      items.push(toItem(meta, await this.registry.readComponent(meta), itemUrl));
    }
    return items;
  }
}

function motionPresetsItem(file: SourceFile): RegistryItem {
  return {
    $schema: ITEM_SCHEMA,
    name: "motion-presets",
    type: "registry:lib",
    title: "Motion presets",
    description: "Shared transitions used by Nuklo UI components.",
    dependencies: ["motion"],
    registryDependencies: [],
    files: [
      {
        path: `lib/${file.name}`,
        type: "registry:lib",
        target: `lib/${file.name}`,
        content: file.content,
      },
    ],
  };
}

function toItem(
  meta: ComponentMeta,
  sources: readonly SourceFile[],
  itemUrl: (name: string) => string,
): RegistryItem {
  const usesMotion = sources.some((file) => file.content.includes(MOTION_IMPORT));
  const files = sources.map((file): RegistryFile => {
    const content = file.content.replace(INTERNAL_IMPORT, "@/components/nuklo/");
    if (content.includes("@/registry/")) {
      throw new Error(`"${meta.name}" imports a file that is not part of the free registry`);
    }
    const target = `components/nuklo/${meta.name}/${file.name}`;
    return { path: target, type: "registry:component", target, content };
  });

  return {
    $schema: ITEM_SCHEMA,
    name: meta.name,
    type: "registry:component",
    title: meta.title,
    description: meta.description,
    dependencies: [...meta.dependencies],
    registryDependencies: [
      "utils",
      ...(usesMotion ? [itemUrl("motion-presets")] : []),
      ...meta.registryDependencies.map(itemUrl),
    ],
    files,
    ...(meta.extraTokens?.length ? { cssVars: toCssVars(meta.extraTokens) } : {}),
  };
}

function toCssVars(names: NonNullable<ComponentMeta["extraTokens"]>) {
  const entries = (pick: "light" | "dark") =>
    Object.fromEntries(names.map((name) => [name, colorTokens[name][pick]]));
  return {
    theme: Object.fromEntries(names.map((name) => [`color-${name}`, `var(--${name})`])),
    light: entries("light"),
    dark: entries("dark"),
  };
}
