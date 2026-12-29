import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { Breadcrumb } from "@/registry/free/atoms/breadcrumb";
import { buttonVariants } from "@/registry/free/atoms/button";
import { componentDocs } from "@/registry/docs";
import { CopyCommand } from "../../_site/copy-command";
import { installCommand } from "../../_site/registry-url";
import { ComponentSections } from "./component-sections";
import { PageIndex } from "./page-index";
import { PreviewTabs } from "./preview-tabs";
import { freeComponents } from "../component-list";
import { ComponentNav } from "../component-nav";
import { getSource } from "./source";

// Every page is built ahead of time, so there is no loading state to stream.
export const instant = false;

export function generateStaticParams() {
  return freeComponents.map(({ name }) => ({ name }));
}

export async function generateMetadata({ params }: PageProps<"/components/[name]">): Promise<Metadata> {
  const { name } = await params;
  const meta = freeComponents.find((item) => item.name === name);
  return meta ? { title: meta.title, description: meta.description } : {};
}

export default async function ComponentPage({ params }: PageProps<"/components/[name]">) {
  const { name } = await params;
  const index = freeComponents.findIndex((item) => item.name === name);
  const meta = freeComponents[index];
  const source = await getSource(name);
  const docs = componentDocs[name];
  if (!meta || !source || !docs) notFound();

  const previous = freeComponents[index - 1];
  const next = freeComponents[index + 1];

  return (
    <div className="mx-auto grid w-full max-w-380 px-4 sm:px-6 lg:grid-cols-[16rem_minmax(0,1fr)]">
      <div className="border-border max-lg:order-last lg:border-r max-lg:border-t max-lg:py-10">
        <ComponentNav current={name} />
      </div>

      <main className="grid min-w-0 gap-x-14 pb-28 lg:pl-10 xl:grid-cols-[minmax(0,1fr)_12.5rem] xl:pl-16">
        <article className="min-w-0 pt-8 sm:pt-12">
          <div className="flex items-center justify-between gap-4">
            <Breadcrumb
              linkAs={Link}
              className="-ml-1.5"
              items={[{ label: "Components", href: "/components" }, { label: meta.title, href: `/components/${meta.name}` }]}
            />
            <div className="flex shrink-0 items-center gap-1.5">
              <span className="mr-1.5 text-xs text-muted-foreground tabular-nums max-sm:hidden">
                {index + 1} of {freeComponents.length}
              </span>
              {previous && (
                <Link href={`/components/${previous.name}`} aria-label={`Previous: ${previous.title}`} className={buttonVariants({ variant: "outline", size: "icon", className: "size-8" })}>
                  <ChevronLeftIcon aria-hidden="true" className="size-4" />
                </Link>
              )}
              {next && (
                <Link href={`/components/${next.name}`} aria-label={`Next: ${next.title}`} className={buttonVariants({ variant: "outline", size: "icon", className: "size-8" })}>
                  <ChevronRightIcon aria-hidden="true" className="size-4" />
                </Link>
              )}
            </div>
          </div>

          <h1 className="mt-5 text-4xl font-medium">{meta.title}</h1>
          <p className="mt-3 max-w-2xl text-lg text-pretty text-muted-foreground">{meta.description}</p>
          <CopyCommand command={installCommand(meta.name)} className="mt-5 w-fit max-w-full" />

          <div id="preview" className="mt-9">
            <PreviewTabs
              name={meta.name}
              code={
                <div
                  tabIndex={0}
                  role="group"
                  aria-label={`${meta.title} source`}
                  className="code-block max-h-160 overflow-auto p-5 font-mono text-xs leading-6 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
                  dangerouslySetInnerHTML={{ __html: source.html }}
                />
              }
            />
          </div>

          <ComponentSections meta={meta} docs={docs} source={source} />
        </article>

        <PageIndex className="sticky top-16 max-h-[calc(100dvh-4rem)] self-start overflow-y-auto py-12 max-xl:hidden" />
      </main>
    </div>
  );
}
