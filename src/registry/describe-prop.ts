import type { ComponentDocs } from "@/core/domain/component-docs";
import { sharedProps } from "./docs";

/** The comment in the source wins. Then what the docs say, for one type or for the whole component. */
export function describeProp(
  prop: { name: string; description?: string },
  group: string,
  docs: ComponentDocs,
): string | undefined {
  return prop.description ?? docs.props?.[`${group}.${prop.name}`] ?? docs.props?.[prop.name] ?? sharedProps[prop.name];
}
