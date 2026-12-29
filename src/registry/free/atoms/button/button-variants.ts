import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const variants = cva(
  [
    "relative inline-flex shrink-0 items-center justify-center rounded-md font-medium whitespace-nowrap select-none",
    "transition-[background-color,border-color,color,scale,filter] duration-150 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100",
    "outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    "disabled:pointer-events-none disabled:opacity-50 aria-disabled:cursor-default aria-disabled:active:scale-100",
  ],
  {
    variants: {
      variant: {
        primary: "bg-linear-to-b from-primary/85 to-primary text-primary-foreground shadow-sm hover:from-primary/75",
        secondary: "bg-secondary text-secondary-foreground hover:bg-border",
        outline: "border border-border bg-raised text-foreground shadow-xs hover:bg-secondary",
        ghost: "text-foreground hover:bg-secondary",
        core: "bg-core text-core-foreground shadow-sm hover:brightness-110",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
      },
      size: {
        sm: "h-8 px-3 text-sm",
        md: "h-9 px-3.5 text-sm",
        lg: "h-11 rounded-lg px-5 text-sm",
        icon: "size-9",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export type ButtonVariants = VariantProps<typeof variants>;

/**
 * Button classes for other elements, such as links. It lives outside the client component so
 * server components can call it. A class in `className` wins over the variant's own.
 */
export function buttonVariants({ className, ...options }: ButtonVariants & { className?: string } = {}): string {
  return cn(variants(options), className);
}
