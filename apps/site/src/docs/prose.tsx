import { CodeBlock } from "@/code/code-block.tsx";
import Link from "next/link";
import type { MDXComponents } from "mdx/types";
import type { ReactNode } from "react";
import { TableScroll } from "@/docs/table-scroll.tsx";
import type { Theme } from "@/theme/themes.ts";
import { anchorOf } from "@scripts/docs/markdown.ts";
import { hrefOf } from "@/docs/doc-link.ts";
import { isValidElement } from "react";
import { tagsOf } from "@/docs/page-tags.tsx";
import { textOf } from "@/docs/text-of.ts";

/** The names of two elements of HTML, which are too short to be written as keys. */
const LINK = "a";
const PARAGRAPH = "p";

/** What an element of a page holds. */
interface Holds {
  readonly children?: ReactNode;
}

/** What a block of code holds: its text, and its language as `language-tsx`. */
interface CodeProps {
  readonly children?: ReactNode;
  readonly className?: string;
}

/** The words of a heading, as a link to the heading itself, with a mark that shows under the pointer. */
function linked(anchor: string, words: ReactNode): ReactNode {
  return (
    <a
      className="group rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      href={`#${anchor}`}
    >
      {words}
      <span
        aria-hidden="true"
        className="ms-2 font-normal text-muted-foreground opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"
      >
        #
      </span>
    </a>
  );
}

function title(props: Holds): ReactNode {
  return (
    <h1 className="text-4xl/11 font-semibold tracking-tight text-balance wrap-break-word">
      {props.children}
    </h1>
  );
}

/** A heading that a link can point at, by the anchor GitHub gives it. */
function section(props: Holds): ReactNode {
  const anchor = anchorOf(textOf(props.children));
  return (
    <h2
      className="mt-14 scroll-mt-24 text-2xl/8 font-semibold tracking-tight"
      id={anchor}
    >
      {linked(anchor, props.children)}
    </h2>
  );
}

function subsection(props: Holds): ReactNode {
  const anchor = anchorOf(textOf(props.children));
  return (
    <h3 className="mt-10 scroll-mt-24 text-lg/7 font-semibold" id={anchor}>
      {linked(anchor, props.children)}
    </h3>
  );
}

function paragraph(props: Holds): ReactNode {
  return <p className="mt-5 leading-7">{props.children}</p>;
}

function bullets(props: Holds): ReactNode {
  return (
    <ul className="mt-5 list-disc ps-5 marker:text-muted-foreground">
      {props.children}
    </ul>
  );
}

function steps(props: Holds): ReactNode {
  return (
    <ol className="mt-5 list-decimal ps-5 marker:text-muted-foreground">
      {props.children}
    </ol>
  );
}

function item(props: Holds): ReactNode {
  return <li className="mt-2 ps-1 leading-7">{props.children}</li>;
}

function quote(props: Holds): ReactNode {
  return (
    <blockquote className="mt-6 rounded-xl border border-border bg-muted px-4 py-3 text-sm/6 [&>p]:mt-0">
      {props.children}
    </blockquote>
  );
}

function rule(): ReactNode {
  return <hr className="mt-10 border-border" />;
}

function table(props: Holds): ReactNode {
  return <TableScroll>{props.children}</TableScroll>;
}

function headCell(props: Holds): ReactNode {
  return (
    <th className="border-b border-border py-2 pe-4 text-start text-[0.8125rem] font-medium text-muted-foreground last:pe-0">
      {props.children}
    </th>
  );
}

/**
 * A cell of a table. Its words break where its column ends, however
 * long one is, but those of the first column, which names what the row
 * is about: a name is never broken in its middle, and its column is as
 * wide as its longest.
 */
function cell(props: Holds): ReactNode {
  return (
    <td className="border-b border-border py-2.5 pe-4 align-top wrap-anywhere first:wrap-break-word last:pe-0 first:[&_code]:wrap-break-word">
      {props.children}
    </td>
  );
}

/**
 * Code within a line, which breaks where its line ends, however long a
 * word of it is: a path, a name. A block of code is drawn by `block`,
 * which reads its text.
 */
function code(props: Holds): ReactNode {
  return (
    <code className="rounded-md border border-border bg-muted box-decoration-clone px-1.5 py-0.5 font-mono text-[0.8125em] wrap-anywhere">
      {props.children}
    </code>
  );
}

/** A block of code: Markdown writes it as a `<code>` named for its language, in a `<pre>`. */
function block(props: Holds): ReactNode {
  const { children } = props;
  const written = isValidElement<CodeProps>(children) ? children.props : {};
  return (
    <div className="mt-4">
      <CodeBlock
        code={textOf(written.children)}
        language={written.className?.replace("language-", "") ?? "text"}
      />
    </div>
  );
}

/** What draws the two elements whose names are too short to be written as keys. */
function shortNamed(link: (props: Holds) => ReactNode): MDXComponents {
  return { [LINK]: link, [PARAGRAPH]: paragraph };
}

/**
 * What draws each element of a page of the docs, in the site's own type,
 * and each tag that the page writes beside its Markdown.
 * A link to another page of `docs` goes to that page in `theme`; one to a
 * file that the site does not draw is shown as its words.
 */
function proseOf(slug: string, theme: Theme): MDXComponents {
  function link(props: Holds & { readonly href?: string }): ReactNode {
    const href = hrefOf(props.href ?? "", slug, theme);
    return href === undefined ? (
      <span>{props.children}</span>
    ) : (
      <Link
        className="font-medium text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
        href={href}
      >
        {props.children}
      </Link>
    );
  }
  return {
    ...shortNamed(link),
    ...tagsOf(slug, theme),
    blockquote: quote,
    code,
    h1: title,
    h2: section,
    h3: subsection,
    hr: rule,
    li: item,
    ol: steps,
    pre: block,
    table,
    td: cell,
    th: headCell,
    ul: bullets,
  };
}

export { proseOf };
