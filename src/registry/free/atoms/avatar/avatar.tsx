import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const avatarVariants = cva(
  "relative inline-grid shrink-0 place-items-center overflow-hidden rounded-full font-medium select-none",
  {
    variants: {
      tone: {
        neutral: "bg-secondary text-secondary-foreground",
        core: "bg-accent text-accent-foreground",
        ink: "bg-primary text-primary-foreground",
      },
      size: { sm: "size-7 text-xs", md: "size-9 text-sm", lg: "size-12 text-base" },
    },
    defaultVariants: { tone: "neutral", size: "md" },
  },
);

export interface AvatarProps
  extends Omit<ComponentPropsWithoutRef<"span">, "children">,
    VariantProps<typeof avatarVariants> {
  name: string;
  /** An image element with an empty `alt`. It covers the initials. */
  image?: ReactNode;
}

export function Avatar({ name, image, tone, size, className, ...props }: AvatarProps) {
  const words = name.trim().split(/\s+/);
  const initials = [words[0], words.length > 1 ? words.at(-1) : undefined]
    .map((word) => word?.charAt(0).toUpperCase() ?? "")
    .join("");

  return (
    <span role="img" aria-label={name} {...props} className={cn(avatarVariants({ tone, size }), className)}>
      {initials}
      {image && <span className="absolute inset-0 *:size-full *:object-cover">{image}</span>}
    </span>
  );
}
