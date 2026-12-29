import path from "node:path";
import { codeToHtml } from "shiki";
import { readComponentApi, type ApiGroup } from "@/adapters/docs/read-component-api";
import { FilesystemRegistryRepository } from "@/adapters/storage/filesystem-registry-repository";
import { componentDocs } from "@/registry/docs";
import { freeComponents } from "../component-list";

export interface ComponentSource {
  html: string;
  usage: string;
  usageHtml: string;
  api: ApiGroup[];
}

/** Source, example and prop types of a free component. Pro names are never read. */
export async function getSource(name: string): Promise<ComponentSource | null> {
  "use cache";
  const meta = freeComponents.find((item) => item.name === name);
  const docs = componentDocs[name];
  if (!meta || !docs) return null;
  const repository = new FilesystemRegistryRepository(path.join(process.cwd(), "src"), freeComponents);
  const files = await repository.readComponent(meta);
  const main = files.find((file) => file.name === `${meta.name}.tsx`);
  if (!main) return null;
  const [html, usageHtml] = await Promise.all([highlight(main.content), highlight(docs.usage)]);
  return { html, usage: docs.usage, usageHtml, api: readComponentApi(files) };
}

function highlight(code: string): Promise<string> {
  return codeToHtml(code.trimEnd(), {
    lang: "tsx",
    themes: { light: "github-light", dark: "github-dark" },
    defaultColor: "light-dark()",
  });
}
