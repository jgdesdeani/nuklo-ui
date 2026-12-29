import type { ReactNode } from "react";
import type { ApiGroup } from "@/adapters/docs/read-component-api";
import type { ComponentDocs } from "@/core/domain/component-docs";
import type { ComponentMeta } from "@/core/domain/component-meta";
import { describeProp } from "@/registry/describe-prop";
import { CopyButton, CopyCommand } from "../../_site/copy-command";
import { IntentLink } from "../../_site/intent-link";
import { installCommand } from "../../_site/registry-url";
import { freeComponents } from "../component-list";
import { sections, type SectionId } from "./sections";
import type { ComponentSource } from "./source";

const linkClass =
  "rounded-sm text-accent-foreground underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring";
const codeClass = "rounded-sm bg-secondary px-1.5 py-0.5 font-mono text-[0.875em] text-foreground";

interface ComponentSectionsProps {
  meta: ComponentMeta;
  docs: ComponentDocs;
  source: ComponentSource;
}

/** Everything below the preview. */
export function ComponentSections({ meta, docs, source }: ComponentSectionsProps) {
  const parts = meta.registryDependencies;
  return (
    <>
      <Section id="when-to-use"><Points items={docs.whenToUse} /></Section>

      <Section id="when-not-to-use">
        <List>
          {docs.whenNotToUse.map(({ text, instead }) => (
            <li key={text}>
              <Prose text={text} />
              {instead && <> Use <ComponentLink name={instead} />.</>}
            </li>
          ))}
        </List>
      </Section>

      <Section id="installation">
        <CopyCommand command={installCommand(meta.name)} />
        <p className="mt-4 text-pretty text-muted-foreground">
          The code goes to <code className={codeClass}>components/nuklo/{meta.name}</code> and is yours to change.
          {parts.length > 0 && (
            <>
              {" "}It is built from {parts.map((name, index) => (
                <span key={name}>
                  {index > 0 && (index === parts.length - 1 ? " and " : ", ")}
                  <ComponentLink name={name} />
                </span>
              ))}, which the CLI adds too.
            </>
          )}
        </p>
        {meta.dependencies.length > 0 && (
          <p className="mt-3 text-pretty text-muted-foreground">
            It also installs {meta.dependencies.map((name, index) => (
              <span key={name}>
                {index > 0 && (index === meta.dependencies.length - 1 ? " and " : ", ")}
                <code className={codeClass}>{name}</code>
              </span>
            ))}.
          </p>
        )}
      </Section>

      <Section id="usage">
        <div className="relative rounded-xl border border-border bg-muted">
          <div
            tabIndex={0}
            role="group"
            aria-label={`${meta.title} example`}
            className="code-block overflow-x-auto rounded-xl p-5 pr-14 font-mono text-xs leading-6 outline-none focus-visible:ring-2 focus-visible:ring-ring"
            dangerouslySetInnerHTML={{ __html: source.usageHtml }}
          />
          <CopyButton text={source.usage} label="Copy example" className="absolute top-2 right-2 rounded-md bg-muted" />
        </div>
      </Section>

      <Section id="api-reference">
        {source.api.length === 0 && (
          <p className="text-muted-foreground">
            It has no props of its own. It takes every prop of a <code className={codeClass}>div</code>.
          </p>
        )}
        <div className="grid grid-cols-1 gap-10">
          {source.api.map((group) => <ApiTable key={group.name} group={group} docs={docs} />)}
        </div>
      </Section>

      <Section id="keyboard">
        {docs.keyboard.length === 0 ? (
          <p className="text-muted-foreground">It shows information and takes no focus, so it has no keys.</p>
        ) : (
          <dl className="divide-y divide-border border-y border-border">
            {docs.keyboard.map((row) => (
              <div key={row.keys.join() + row.action} className="grid gap-x-6 gap-y-2 py-3 sm:grid-cols-[12rem_1fr]">
                <dt className="flex flex-wrap items-start gap-1.5">
                  {row.keys.map((key) =>
                    key === "–" ? (
                      <span key={key} className="text-muted-foreground">to</span>
                    ) : (
                      <kbd key={key} className="min-w-7 rounded-md border border-border bg-raised px-1.5 text-center font-sans text-xs leading-6 shadow-xs">{key}</kbd>
                    ),
                  )}
                </dt>
                <dd className="text-pretty text-muted-foreground"><Prose text={row.action} /></dd>
              </div>
            ))}
          </dl>
        )}
      </Section>

      <Section id="accessibility"><Points items={docs.accessibility} /></Section>

      <Section id="motion">
        <Points items={docs.motion} />
        {/* Said once here, because every component follows it. */}
        <p className="mt-4 text-pretty text-muted-foreground">When people ask their system for less motion, changes happen at once.</p>
      </Section>

      <Section id="responsive"><Points items={docs.responsive} /></Section>
      <Section id="performance"><Points items={docs.performance} /></Section>

      <Section id="ai">
        <p className="mb-4 text-pretty text-muted-foreground">Rules for a coding agent that adds this component to your product.</p>
        <div className="relative rounded-xl border border-border bg-card p-5 pr-14">
          <Points items={docs.forAgents} />
          <CopyButton
            text={[`${meta.title} (Nuklo UI)`, installCommand(meta.name), ...docs.forAgents.map((item) => `- ${item}`)].join("\n")}
            label="Copy notes"
            className="absolute top-2 right-2"
          />
        </div>
      </Section>

      <Section id="related">
        <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {docs.related.map((name) => {
            const item = freeComponents.find((component) => component.name === name);
            return item && (
              <li key={name}>
                <IntentLink
                  href={`/components/${name}`}
                  className="block h-full rounded-xl border border-border bg-card p-4 transition-colors outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none"
                >
                  <span className="block font-medium">{item.title}</span>
                  <span className="mt-1 block text-xs text-pretty text-muted-foreground">{item.description}</span>
                </IntentLink>
              </li>
            );
          })}
        </ul>
      </Section>
    </>
  );
}

function Section({ id, children }: { id: SectionId; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="mt-16">
      <h2 id={id} className="mb-5 text-2xl font-medium">
        {sections.find((section) => section.id === id)?.label}
      </h2>
      {children}
    </section>
  );
}

function List({ children }: { children: ReactNode }) {
  return <ul className="grid max-w-3xl list-disc gap-2.5 pl-5 text-pretty text-muted-foreground marker:text-border">{children}</ul>;
}

function Points({ items }: { items: readonly string[] }) {
  return <List>{items.map((item) => <li key={item}><Prose text={item} /></li>)}</List>;
}

/** Shows the text between backticks as code. */
function Prose({ text }: { text: string }) {
  return text.split("`").map((part, index) =>
    index % 2 === 1 ? <code key={index} className={codeClass}>{part}</code> : part,
  );
}

function ComponentLink({ name }: { name: string }) {
  const title = freeComponents.find((item) => item.name === name)?.title ?? name;
  return <IntentLink href={`/components/${name}`} className={linkClass}>{title}</IntentLink>;
}

function ApiTable({ group, docs }: { group: ApiGroup; docs: ComponentDocs }) {
  const inherited = (docs.inherited?.[group.name] ?? []).map((prop) => ({ ...prop, required: false, defaultValue: undefined }));
  const rows = [...group.props.map((prop) => ({ ...prop, description: describeProp(prop, group.name, docs) })), ...inherited];
  const base = group.extends?.match(/ComponentPropsWithoutRef<(?:"(\w+)"|typeof (\w+)\.(\w+))>/);
  return (
    <div>
      <h3 className="font-mono text-sm">{group.name}</h3>
      {base && (
        <p className="mt-1 text-pretty text-muted-foreground">
          {rows.length > 0 ? "Also takes the props of " : "Takes the props of "}
          {base[1] ? <>a <code className={codeClass}>{base[1]}</code></> : <>the Radix <code className={codeClass}>{base[3]}</code></>}.
        </p>
      )}
      {rows.length > 0 && (
        <div role="region" aria-label={`${group.name} props`} tabIndex={0} className="mt-4 overflow-x-auto rounded-xl border border-border outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <table className="w-full min-w-2xl text-left">
            <thead className="bg-muted text-xs text-muted-foreground">
              <tr>
                <th scope="col" className="px-4 py-2.5 font-normal">Prop</th>
                <th scope="col" className="px-4 py-2.5 font-normal">Type</th>
                <th scope="col" className="px-4 py-2.5 font-normal">Description</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((prop) => (
                <tr key={prop.name} className="border-t border-border align-top">
                  <th scope="row" className="px-4 py-3 font-mono text-xs leading-6 font-medium whitespace-nowrap">
                    {prop.name}
                    {prop.required && <span className="block font-sans font-normal text-muted-foreground">Required</span>}
                  </th>
                  <td className="max-w-72 px-4 py-3 font-mono text-xs leading-6 break-words text-muted-foreground">{prop.type}</td>
                  <td className="px-4 py-3 text-pretty text-muted-foreground">
                    <Prose text={prop.description ?? ""} />
                    {/* A default that is a private helper says nothing to the reader. */}
                    {prop.defaultValue && !/^default[A-Z]/.test(prop.defaultValue) && (
                      <span className="mt-1 block text-xs">Default: <code className={codeClass}>{prop.defaultValue}</code></span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
