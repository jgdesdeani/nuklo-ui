import { z } from "zod";
import { colorTokenNames, type ColorTokenName } from "./design-tokens";

export const componentLevels = ["atom", "molecule", "organism", "screen"] as const;
/** What people look for, in the order the site shows it. */
export const componentCategories = ["saas", "actions", "forms", "overlays", "navigation", "feedback", "data"] as const;
export const componentTiers = ["free", "pro"] as const;

export const componentNameSchema = z
  .string()
  .max(64)
  .regex(/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/, "Component names must be kebab-case");

export const componentMetaSchema = z.strictObject({
  name: componentNameSchema,
  title: z.string().min(1),
  description: z.string().min(1),
  level: z.enum(componentLevels),
  category: z.enum(componentCategories),
  tier: z.enum(componentTiers),
  /** npm packages the component imports. */
  dependencies: z.array(z.string()),
  /** Other Nuklo components it imports, by name. */
  registryDependencies: z.array(componentNameSchema),
  /** Tokens it needs that a standard shadcn theme does not define. */
  extraTokens: z
    .array(z.enum(colorTokenNames as [ColorTokenName, ...ColorTokenName[]]))
    .optional(),
});

export type ComponentMeta = z.infer<typeof componentMetaSchema>;
export type ComponentLevel = ComponentMeta["level"];
export type ComponentCategory = ComponentMeta["category"];
export type ComponentTier = ComponentMeta["tier"];
