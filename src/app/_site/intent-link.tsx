"use client";

import type { ComponentPropsWithoutRef } from "react";
import Link, { useLinkStatus } from "next/link";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

/** A link that loads its whole page when people point at it or focus it, so the click has little left to wait for. */
export function IntentLink({ href, ...props }: Omit<ComponentPropsWithoutRef<typeof Link>, "href"> & { href: string }) {
  const router = useRouter();
  const load = () => router.prefetch(href, { kind: "full" });
  return <Link {...props} href={href} onPointerEnter={load} onFocus={load} onTouchStart={load} />;
}

/** Goes inside a link. Shows a dot while the page it opens is on its way. */
export function LinkPending() {
  const { pending } = useLinkStatus();
  return (
    <span
      aria-hidden="true"
      className={cn(
        "ml-2 inline-block size-1.5 rounded-full bg-current align-middle transition-opacity motion-reduce:transition-none",
        pending ? "animate-pulse opacity-100 delay-100 motion-reduce:animate-none" : "opacity-0",
      )}
    />
  );
}
