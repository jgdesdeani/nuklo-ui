import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { componentMetaSchema, type ComponentMeta } from "@/core/domain/component-meta";
import type { RegistryRepositoryPort, SourceFile } from "@/core/ports/registry-repository-port";

export function componentFolder(meta: Pick<ComponentMeta, "name" | "tier" | "level">): string {
  return path.join("registry", meta.tier, `${meta.level}s`, meta.name);
}

export class FilesystemRegistryRepository implements RegistryRepositoryPort {
  private readonly metas: readonly ComponentMeta[];

  constructor(
    private readonly srcDir: string,
    catalog: readonly ComponentMeta[],
  ) {
    this.metas = catalog.map((meta) => componentMetaSchema.parse(meta));
  }

  async list(): Promise<readonly ComponentMeta[]> {
    return this.metas;
  }

  async readComponent(meta: ComponentMeta): Promise<readonly SourceFile[]> {
    const folder = path.join(this.srcDir, componentFolder(meta));
    const names = (await readdir(folder)).filter(
      (name) => /\.tsx?$/.test(name) && !/\.(?:meta|docs)\.ts$/.test(name),
    );
    return Promise.all(names.sort().map((name) => this.read(folder, name)));
  }

  async readMotionPresets(): Promise<SourceFile> {
    return this.read(path.join(this.srcDir, "lib"), "motion-presets.ts");
  }

  private async read(folder: string, name: string): Promise<SourceFile> {
    const content = await readFile(path.join(folder, name), "utf8");
    return { name, content: content.replace(/\r\n/g, "\n") };
  }
}
