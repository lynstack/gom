import { Anatomy } from "@/anatomy/anatomy.tsx";
import { ImportStrip } from "@/docs/import-strip.tsx";
import type { MDXComponents } from "mdx/types";
import { PageExample } from "@/docs/page-example.tsx";
import type { ReactNode } from "react";
import { RuleCard } from "@/docs/rule-card.tsx";
import type { Theme } from "@/theme/themes.ts";
import { ViewPanel } from "@/docs/view-panel.tsx";
import { Views } from "@/docs/views.tsx";
import { pictureTags } from "@/docs/picture-tags.tsx";

/** What a tag of a page holds. */
interface Holds {
  readonly children?: ReactNode;
}

/**
 * The props of a component: a table that the page holds, written from the
 * component's source. A name stays on one line where the screen has room
 * for the longest, and breaks on a phone, where it would push the table
 * past the page. What a prop is when left out never breaks, and its type
 * and what it says keep a width that words are read at: the table
 * scrolls sideways within itself where the screen has no room for them.
 */
function propsTable(held: Holds): ReactNode {
  return (
    <div className="sm:[&_td:first-child]:whitespace-nowrap [&_td:nth-child(2)]:min-w-40 [&_td:nth-child(3)]:whitespace-nowrap [&_td:nth-child(4)]:min-w-56">
      {held.children}
    </div>
  );
}

/** A module that the examples of a page import, which the page holds as code. */
function source(held: Holds): ReactNode {
  return held.children;
}

/** The line that imports a component, which the page holds as code, over what the component is. */
function imported(held: Holds & { readonly of: string }): ReactNode {
  return <ImportStrip of={held.of}>{held.children}</ImportStrip>;
}

function guide(held: Holds): ReactNode {
  return <ViewPanel name="guide">{held.children}</ViewPanel>;
}

function spec(held: Holds): ReactNode {
  return <ViewPanel name="spec">{held.children}</ViewPanel>;
}

/** The rules of how a component is used, side by side where there is room. */
function rules(held: Holds): ReactNode {
  return <div className="mt-5 grid gap-4 sm:grid-cols-2">{held.children}</div>;
}

function doCard(held: Holds & { readonly example: string }): ReactNode {
  return (
    <RuleCard example={held.example} kind="do">
      {held.children}
    </RuleCard>
  );
}

function dontCard(held: Holds & { readonly example: string }): ReactNode {
  return (
    <RuleCard example={held.example} kind="dont">
      {held.children}
    </RuleCard>
  );
}

function views(held: Holds): ReactNode {
  return <Views>{held.children}</Views>;
}

/**
 * What draws each tag that a page of the docs writes beside its
 * Markdown: an `<Example>`, a case drawn live over its code; the
 * `<Source>` of a module that examples import; the `<Props>` of a
 * component; the `<Icons>` of the library, in the place
 * of their table; the `<Import>` of one, over what it is; the
 * `<Anatomy>` of one, which the site draws from what the page of `slug`
 * lists; its `<Rules>`, each a `<Do>` or a `<Dont>` with its example; and
 * the `<Views>` of its page, `<Guide>` and `<Spec>`.
 */
function tagsOf(slug: string, theme: Theme): MDXComponents {
  function anatomy(): ReactNode {
    return <Anatomy slug={slug} />;
  }
  function example(held: Holds & { readonly name: string }): ReactNode {
    return (
      <PageExample name={held.name} slug={slug} theme={theme}>
        {held.children}
      </PageExample>
    );
  }
  return {
    ...pictureTags(slug, theme),
    Anatomy: anatomy,
    Do: doCard,
    Dont: dontCard,
    Example: example,
    Guide: guide,
    Import: imported,
    Props: propsTable,
    Rules: rules,
    Source: source,
    Spec: spec,
    Views: views,
  };
}

export { tagsOf };
