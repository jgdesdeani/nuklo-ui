import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import ts from "typescript";
import { readComponentApi } from "@/adapters/docs/read-component-api";
import { componentFolder, FilesystemRegistryRepository } from "@/adapters/storage/filesystem-registry-repository";
import { colorTokens, corePresets, radiusScale, typeScale, type ColorTokenName } from "@/core/domain/design-tokens";
import type { ComponentMeta } from "@/core/domain/component-meta";
import type { License } from "@/core/domain/license";
import type { RegistryRepositoryPort } from "@/core/ports/registry-repository-port";
import { GenerateRegistryJson } from "@/core/use-cases/generate-registry-json";
import { UnlockProComponent } from "@/core/use-cases/unlock-pro-component";
import { VerifyLicense } from "@/core/use-cases/verify-license";
import { catalog } from "@/registry/catalog";
import { componentDocs } from "@/registry/docs";
import { describeProp } from "@/registry/describe-prop";

const src = path.resolve("src");
const repository = new FilesystemRegistryRepository(src, catalog);
const license: License = { id: "l1", ownerId: "u1", plan: "pro", status: "active", expiresAt: null };

/** Stands for a paid component. The real ones are not in this repository. */
const proMeta: ComponentMeta = {
  name: "paid-report",
  title: "Paid report",
  description: "Only used in tests.",
  level: "organism",
  category: "saas",
  tier: "pro",
  dependencies: [],
  registryDependencies: [],
};

const withPro: RegistryRepositoryPort = {
  list: async () => [...catalog, proMeta],
  readComponent: async (meta) =>
    meta.tier === "pro" ? [{ name: "paid-report.tsx", content: "PAID_SOURCE" }] : repository.readComponent(meta),
  readMotionPresets: () => repository.readMotionPresets(),
};

async function filesIn(folder: string, extension: RegExp) {
  const entries = await readdir(path.join(src, folder), { recursive: true });
  return entries.filter((name) => extension.test(name)).map((name) => path.join(src, folder, name));
}

function unlockWith(licenses: License[], userId: string | null) {
  return new UnlockProComponent(
    { getCurrentUser: async () => (userId ? { id: userId, email: "user@example.com" } : null) },
    new VerifyLicense({ findLicensesByOwner: async () => licenses }),
    withPro,
  );
}

test("pro source needs a signed-in user with an active license", async () => {
  const name = proMeta.name;
  const expired = { ...license, expiresAt: new Date(0) };
  const status = async (licenses: License[], user: string | null, item: unknown = name) =>
    (await unlockWith(licenses, user).execute(item)).status;

  assert.equal(await status([license], null), "unauthenticated");
  assert.equal(await status([], "u1"), "license-required");
  assert.equal(await status([expired], "u1"), "license-required");
  assert.equal(await status([{ ...license, status: "refunded" }], "u1"), "license-required");
  assert.equal(await status([license], "someone-else"), "license-required");
  assert.equal(await status([license], "u1", "../../.env"), "not-found");
  assert.equal(await status([license], "u1"), "unlocked");
});

test("the public registry holds free components only", async () => {
  const items = await new GenerateRegistryJson(withPro).execute("https://example.com/");
  assert.ok(catalog.every((meta) => meta.tier === "free"));
  const output = JSON.stringify(items);
  assert.ok(!output.includes("registry/pro") && !output.includes("paid-report") && !output.includes("PAID_SOURCE"));
  assert.ok(output.includes("https://example.com/r/badge.json"));
});

test("every component folder is complete and in the catalog", async () => {
  const metas = (await filesIn("registry/free", /\.meta\.ts$/)).map((file) => path.dirname(file)).sort();
  assert.deepEqual(metas, catalog.map((meta) => path.join(src, componentFolder(meta))).sort());
  for (const meta of catalog) {
    const files = await readdir(path.join(src, componentFolder(meta)));
    assert.ok(files.includes(`${meta.name}.tsx`) && files.includes("index.ts"), meta.name);
    const atoms = meta.registryDependencies.filter(
      (name) => catalog.find((item) => item.name === name)?.level === "atom",
    );
    if (meta.level === "atom") assert.equal(meta.registryDependencies.length, 0, meta.name);
    if (meta.level === "molecule") assert.ok(atoms.length >= 2, meta.name);
  }
});

test("core does not import outer layers or UI frameworks", async () => {
  for (const file of await filesIn("core", /\.ts$/)) {
    const code = await readFile(file, "utf8");
    assert.doesNotMatch(code, /from "(?:@\/(?:adapters|app|registry)|react|next)/, file);
  }
});

test("components use tokens instead of raw colors", async () => {
  for (const file of await filesIn("registry", /\.tsx$/)) {
    assert.doesNotMatch(await readFile(file, "utf8"), /#[0-9a-f]{3,8}\b|(?:rgb|hsl|oklch)a?\(/i, file);
  }
});

test("tokens.css matches design-tokens.ts", async () => {
  const css = await readFile(path.join(src, "styles/tokens.css"), "utf8");
  for (const [name, token] of Object.entries(colorTokens)) {
    assert.ok(css.includes(`--${name}: light-dark(${token.light}, ${token.dark});`), name);
    assert.ok(css.includes(`--color-${name}: var(--${name});`), name);
  }
  for (const [name, { size, line, tracking }] of Object.entries(typeScale)) {
    assert.ok(css.includes(`--text-${name}: ${size / 16}rem;`), name);
    assert.ok(css.includes(`--text-${name}--line-height: ${line / 16}rem;`), name);
    assert.ok(css.includes(`--text-${name}--letter-spacing: ${tracking}em;`), name);
  }
  const { base, ...steps } = radiusScale;
  assert.ok(css.includes(`--radius: ${base / 16}rem;`));
  for (const [name, factor] of Object.entries(steps)) {
    assert.ok(css.includes(`--radius-${name}: calc(var(--radius) * ${factor});`), name);
  }
});

test("text and controls meet WCAG AA contrast in both modes with every core", () => {
  const pairs: [ColorTokenName, ColorTokenName, number][] = [
    ["foreground", "background", 4.5],
    ["card-foreground", "card", 4.5],
    ["muted-foreground", "background", 4.5],
    ["muted-foreground", "card", 4.5],
    ["muted-foreground", "accent", 4.5],
    ["primary-foreground", "primary", 4.5],
    ["secondary-foreground", "secondary", 4.5],
    ["accent-foreground", "accent", 4.5],
    ["destructive-foreground", "destructive", 4.5],
    ["success-foreground", "success", 4.5],
    ["warning-foreground", "warning", 4.5],
    ["input", "background", 3],
    ["ring", "background", 3],
    ["core-foreground", "core", 4.5],
    ["foreground", "accent", 4.5],
    ["core", "accent", 3],
    ["accent-foreground", "background", 4.5],
    ["muted-foreground", "muted", 4.5],
    ["muted-foreground", "secondary", 4.5],
    ["foreground", "raised", 4.5],
    ["chart-highlight", "card", 3],
  ];
  for (const core of corePresets) {
    for (const mode of ["light", "dark"] as const) {
      const color = (name: ColorTokenName) => resolve(name === "core" ? core.value : colorTokens[name][mode], core.value);
      for (const [front, back, minimum] of pairs) {
        const ratio = contrast(color(front), color(back));
        assert.ok(ratio >= minimum, `${core.name} ${mode}: ${front} on ${back} is ${ratio.toFixed(2)}`);
      }
    }
  }
});

/** Works out the two ways a token can derive from the core. */
function resolve(value: string, core: string): string {
  if (value === "var(--core)") return core;
  const relative = /^oklch\(from var\(--core\) ([\d.]+) calc\(c \* ([\d.]+)\) h\)$/.exec(value);
  if (!relative) return value;
  const [, chroma, hue] = core.slice(6, -1).split(" ").map(Number) as [number, number, number];
  return `oklch(${relative[1]} ${(chroma * Number(relative[2])).toFixed(4)} ${hue})`;
}

function luminance(color: string): number {
  const match = /^oklch\(([\d.]+) ([\d.]+) ([\d.]+)\)$/.exec(color);
  assert.ok(match, color);
  const [l, c, h] = match.slice(1).map(Number) as [number, number, number];
  const a = c * Math.cos((h * Math.PI) / 180);
  const b = c * Math.sin((h * Math.PI) / 180);
  const L = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const M = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const S = (l - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const clamp = (value: number) => Math.min(1, Math.max(0, value));
  const red = clamp(4.0767416621 * L - 3.3077115913 * M + 0.2309699292 * S);
  const green = clamp(-1.2684380046 * L + 2.6097574011 * M - 0.3413193965 * S);
  const blue = clamp(-0.0041960863 * L - 0.7034186147 * M + 1.707614701 * S);
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

function contrast(one: string, two: string): number {
  const [light, dark] = [luminance(one), luminance(two)].sort((x, y) => y - x) as [number, number];
  return (light + 0.05) / (dark + 0.05);
}

test("every free component is documented, and its example compiles", async () => {
  const free = catalog.filter((meta) => meta.tier === "free");
  assert.deepEqual(Object.keys(componentDocs).sort(), free.map((meta) => meta.name).sort());

  const examples = new Map<string, string>();
  for (const meta of free) {
    const docs = componentDocs[meta.name];
    assert.ok(docs, meta.name);
    const linked = [...docs.related, ...docs.whenNotToUse.flatMap((item) => item.instead ?? [])];
    for (const name of linked) assert.ok(name !== meta.name && free.some((item) => item.name === name), `${meta.name}: ${name}`);

    const groups = readComponentApi(await repository.readComponent(meta));
    for (const group of groups) {
      for (const prop of group.props) assert.ok(describeProp(prop, group.name, docs), `${group.name}.${prop.name}`);
    }
    for (const name of Object.keys(docs.inherited ?? {})) assert.ok(groups.some((group) => group.name === name), name);
    examples.set(path.resolve("tests", `${meta.name}.example.tsx`), docs.usage);
  }

  const options: ts.CompilerOptions = {
    strict: true,
    noEmit: true,
    skipLibCheck: true,
    jsx: ts.JsxEmit.ReactJSX,
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    paths: {
      "@/components/nuklo/*": ["atoms", "molecules", "organisms"].map((level) => path.join(src, `registry/free/${level}/*`)),
      "@/*": [path.join(src, "*")],
    },
  };
  const host = ts.createCompilerHost(options);
  const { fileExists, readFile: read, getSourceFile } = host;
  const example = (file: string) => examples.get(path.resolve(file));
  host.fileExists = (file) => example(file) !== undefined || fileExists(file);
  host.readFile = (file) => example(file) ?? read(file);
  host.getSourceFile = (file, version, ...rest) => {
    const text = example(file);
    return text === undefined ? getSourceFile(file, version, ...rest) : ts.createSourceFile(file, text, version, true);
  };
  const problems = ts.getPreEmitDiagnostics(ts.createProgram([...examples.keys()], options, host));
  assert.deepEqual(
    problems.map((item) => `${path.basename(item.file?.fileName ?? "")}: ${ts.flattenDiagnosticMessageText(item.messageText, " ")}`),
    [],
  );
});

test("the README lists every free component", async () => {
  const readme = await readFile(path.resolve("README.md"), "utf8");
  for (const meta of catalog) {
    assert.ok(readme.includes(`](./src/${componentFolder(meta).replaceAll(path.sep, "/")})`), meta.name);
  }
});
