import { mkdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { FilesystemRegistryRepository } from "@/adapters/storage/filesystem-registry-repository";
import { GenerateRegistryJson } from "@/core/use-cases/generate-registry-json";
import { registryBaseUrl } from "@/registry/base-url";
import { catalog } from "@/registry/catalog";

async function main() {
  const baseUrl = registryBaseUrl();
  const publicDir = path.resolve("public");
  const outDir = path.join(publicDir, "r");
  const items = await new GenerateRegistryJson(
    new FilesystemRegistryRepository(path.resolve("src"), catalog),
  ).execute(baseUrl);

  await rm(outDir, { recursive: true, force: true });
  await mkdir(outDir, { recursive: true });
  await Promise.all(
    items.map((item) =>
      writeFile(path.join(outDir, `${item.name}.json`), `${JSON.stringify(item, null, 2)}\n`),
    ),
  );

  const list = items
    .filter((item) => item.type === "registry:component")
    .map((item) => `- [${item.title}](${baseUrl}/r/${item.name}.json): ${item.description}`);
  await writeFile(
    path.join(publicDir, "llms.txt"),
    [
      "# Nuklo UI",
      "",
      "> React components for TypeScript and Tailwind CSS, installed as source with the shadcn CLI.",
      "",
      `Install a component: npx shadcn@latest add ${baseUrl}/r/<name>.json`,
      "",
      "## Free components",
      "",
      ...list,
      "",
    ].join("\n"),
  );
  console.log(`Registry: ${items.length} files written to public/r (${baseUrl})`);
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
