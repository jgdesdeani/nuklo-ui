import type { ComponentMeta } from "../domain/component-meta";

export interface SourceFile {
  /** File name inside the component folder, such as `button.tsx`. */
  readonly name: string;
  readonly content: string;
}

export interface RegistryRepositoryPort {
  list(): Promise<readonly ComponentMeta[]>;
  readComponent(meta: ComponentMeta): Promise<readonly SourceFile[]>;
  readMotionPresets(): Promise<SourceFile>;
}
