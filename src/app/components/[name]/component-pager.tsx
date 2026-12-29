"use client";

import { useEffect, useRef } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { buttonVariants } from "@/registry/free/atoms/button";
import { IntentLink } from "../../_site/intent-link";

type Direction = "previous" | "next";

interface PagerItem {
  name: string;
  title: string;
}

interface ComponentPagerProps {
  current: string;
  previous?: PagerItem;
  next?: PagerItem;
}

/** The link that was followed. The page it opens has new links, so this outlives the old ones. */
let followed: { direction: Direction; to: string } | null = null;

/** Links to the components before and after. Focus stays on them, so people can go through the list from the keyboard. */
export function ComponentPager({ current, previous, next }: ComponentPagerProps) {
  const previousRef = useRef<HTMLAnchorElement>(null);
  const nextRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const from = followed;
    followed = null;
    if (from?.to !== current) return;
    const [same, other] = from.direction === "next" ? [nextRef, previousRef] : [previousRef, nextRef];
    // The first and last components have only one link.
    (same.current ?? other.current)?.focus({ preventScroll: true });
  }, [current]);

  const className = buttonVariants({ variant: "outline", size: "icon", className: "size-8" });
  return (
    <>
      {previous && (
        <IntentLink
          ref={previousRef}
          href={`/components/${previous.name}`}
          aria-label={`Previous: ${previous.title}`}
          onNavigate={() => { followed = { direction: "previous", to: previous.name }; }}
          className={className}
        >
          <ChevronLeftIcon aria-hidden="true" className="size-4" />
        </IntentLink>
      )}
      {next && (
        <IntentLink
          ref={nextRef}
          href={`/components/${next.name}`}
          aria-label={`Next: ${next.title}`}
          onNavigate={() => { followed = { direction: "next", to: next.name }; }}
          className={className}
        >
          <ChevronRightIcon aria-hidden="true" className="size-4" />
        </IntentLink>
      )}
    </>
  );
}
