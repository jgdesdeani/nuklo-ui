"use client";

import type { ComponentPropsWithoutRef, ReactNode } from "react";
import * as Menu from "@radix-ui/react-dropdown-menu";
import { cn } from "@/lib/utils";

export interface DropdownMenuProps extends ComponentPropsWithoutRef<typeof Menu.Content> {
  /** One focusable element that opens the menu. */
  trigger: ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function DropdownMenu({ trigger, open, onOpenChange, align = "start", sideOffset = 6, className, ...props }: DropdownMenuProps) {
  return (
    <Menu.Root open={open} onOpenChange={onOpenChange}>
      <Menu.Trigger asChild>{trigger}</Menu.Trigger>
      <Menu.Portal>
        <Menu.Content
          collisionPadding={8}
          {...props}
          align={align}
          sideOffset={sideOffset}
          className={cn(
            "z-50 max-h-(--radix-dropdown-menu-content-available-height) min-w-52 origin-(--radix-dropdown-menu-content-transform-origin) overflow-y-auto rounded-xl border border-border bg-card p-1.5 text-sm text-card-foreground shadow-lg outline-none",
            "transition-[opacity,scale] duration-150 starting:scale-96 starting:opacity-0 motion-reduce:transition-none",
            className,
          )}
        />
      </Menu.Portal>
    </Menu.Root>
  );
}

export interface DropdownMenuItemProps extends Omit<ComponentPropsWithoutRef<typeof Menu.Item>, "asChild"> {
  icon?: ReactNode;
  /** Keyboard shortcut shown at the end. It is a hint: bind the keys yourself. */
  shortcut?: string;
  destructive?: boolean;
}

export function DropdownMenuItem({ icon, shortcut, destructive, className, children, ...props }: DropdownMenuItemProps) {
  return (
    <Menu.Item
      {...props}
      className={cn(
        "flex cursor-default items-center gap-2.5 rounded-md px-2.5 py-2 outline-none select-none data-disabled:opacity-50 data-highlighted:bg-secondary",
        destructive && "text-destructive",
        className,
      )}
    >
      {icon && (
        <span aria-hidden="true" className={cn("shrink-0 *:size-4", !destructive && "text-muted-foreground")}>
          {icon}
        </span>
      )}
      <span className="flex-1">{children}</span>
      {shortcut && <kbd className="ml-6 font-sans text-xs text-muted-foreground">{shortcut}</kbd>}
    </Menu.Item>
  );
}

export function DropdownMenuLabel({ className, ...props }: ComponentPropsWithoutRef<typeof Menu.Label>) {
  return <Menu.Label {...props} className={cn("px-2.5 py-1.5 text-xs text-muted-foreground", className)} />;
}

export function DropdownMenuSeparator({ className, ...props }: ComponentPropsWithoutRef<typeof Menu.Separator>) {
  return <Menu.Separator {...props} className={cn("-mx-1.5 my-1.5 h-px bg-border", className)} />;
}
