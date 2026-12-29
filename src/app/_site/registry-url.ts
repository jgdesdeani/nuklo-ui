import { registryBaseUrl } from "@/registry/base-url";

/** Server only: the base address is read from the environment. */
export function installCommand(name: string): string {
  return `npx shadcn@latest add ${registryBaseUrl()}/r/${name}.json`;
}
