import ts from "typescript";
import type { SourceFile } from "@/core/ports/registry-repository-port";

export interface ApiProp {
  name: string;
  type: string;
  required: boolean;
  defaultValue?: string;
  /** From the comment above the prop. */
  description?: string;
}

export interface ApiGroup {
  /** Exported type, such as `ButtonProps`. */
  name: string;
  /** The element or component whose props it also takes. */
  extends?: string;
  props: ApiProp[];
}

interface Variants {
  props: ApiProp[];
}

/** Reads the exported prop types from the source, so the reference cannot fall behind the code. */
export function readComponentApi(files: readonly SourceFile[]): ApiGroup[] {
  const sources = files
    .filter((file) => file.name !== "index.ts")
    .map((file) => ts.createSourceFile(file.name, file.content, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX));
  const statements = sources.flatMap((source) => [...source.statements]);
  const defaults = readDefaults(statements);
  const variants = sources.map(readVariants).find((found) => found !== null) ?? null;

  const groups: ApiGroup[] = [];
  for (const statement of statements) {
    if (ts.isInterfaceDeclaration(statement) && isExported(statement)) {
      const name = statement.name.text;
      const parents = statement.heritageClauses?.flatMap((clause) => clause.types.map((type) => clean(type.getText()))) ?? [];
      const own = statement.members.filter(ts.isPropertySignature).map((member): ApiProp => ({
        name: ts.isStringLiteral(member.name) ? member.name.text : member.name.getText(),
        type: clean(member.type?.getText() ?? "unknown"),
        required: !member.questionToken,
        defaultValue: defaults.get(name)?.get(member.name.getText()),
        description: comment(member),
      }));
      const usesVariants = parents.some((parent) => /^VariantProps<|Variants$/.test(parent));
      groups.push({
        name,
        extends: parents.find((parent) => /ComponentPropsWithoutRef/.test(parent)),
        props: usesVariants && variants ? [...variants.props, ...own] : own,
      });
    }
    if (ts.isTypeAliasDeclaration(statement) && isExported(statement) && /Props$/.test(statement.name.text)) {
      groups.push({ name: statement.name.text, extends: clean(statement.type.getText()), props: [] });
    }
  }
  // What people write comes before the shape of the data they pass.
  return groups.sort((one, two) => Number(/Props$/.test(two.name)) - Number(/Props$/.test(one.name)));
}

/** Default values in `function Name({ prop = value }: NameProps)`, by type name. */
function readDefaults(statements: readonly ts.Statement[]): Map<string, Map<string, string>> {
  const result = new Map<string, Map<string, string>>();
  for (const statement of statements) {
    if (!ts.isFunctionDeclaration(statement)) continue;
    const parameter = statement.parameters[0];
    if (!parameter?.type || !ts.isTypeReferenceNode(parameter.type) || !ts.isObjectBindingPattern(parameter.name)) continue;
    const values = new Map<string, string>();
    for (const element of parameter.name.elements) {
      if (element.initializer) values.set((element.propertyName ?? element.name).getText(), clean(element.initializer.getText()));
    }
    result.set(parameter.type.typeName.getText(), values);
  }
  return result;
}

/** The options of a `cva` call, as props. */
function readVariants(source: ts.SourceFile): Variants | null {
  let config: ts.ObjectLiteralExpression | undefined;
  const visit = (node: ts.Node) => {
    if (ts.isCallExpression(node) && node.expression.getText() === "cva") {
      config = node.arguments.find(ts.isObjectLiteralExpression);
    }
    if (!config) ts.forEachChild(node, visit);
  };
  visit(source);
  const variants = config && objectAt(config, "variants");
  if (!config || !variants) return null;
  const fallback = objectAt(config, "defaultVariants");
  return {
    props: variants.properties.filter(ts.isPropertyAssignment).map((variant) => {
      const name = variant.name.getText();
      const options = ts.isObjectLiteralExpression(variant.initializer) ? variant.initializer.properties : [];
      const chosen = fallback?.properties.find((item) => item.name?.getText() === name);
      return {
        name,
        type: options.map((option) => `"${option.name?.getText()}"`).join(" | "),
        required: false,
        defaultValue: chosen && ts.isPropertyAssignment(chosen) ? chosen.initializer.getText() : undefined,
      };
    }),
  };
}

function objectAt(object: ts.ObjectLiteralExpression, name: string): ts.ObjectLiteralExpression | undefined {
  const property = object.properties.find((item) => item.name?.getText() === name);
  return property && ts.isPropertyAssignment(property) && ts.isObjectLiteralExpression(property.initializer)
    ? property.initializer
    : undefined;
}

function isExported(node: ts.InterfaceDeclaration | ts.TypeAliasDeclaration): boolean {
  return node.modifiers?.some((modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword) ?? false;
}

function comment(node: ts.Node): string | undefined {
  const text = ts.getJSDocCommentsAndTags(node).map((item) => ts.getTextOfJSDocComment(item.comment)).join(" ").trim();
  return text || undefined;
}

function clean(text: string): string {
  return text.replace(/\s+/g, " ");
}
