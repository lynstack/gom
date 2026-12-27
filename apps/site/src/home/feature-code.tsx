import type { ReactElement, ReactNode } from "react";

/** The components whose imports the picture lists. */
const ENTRIES = ["button", "dialog", "text-field"] as const;

/** The entry point of one component, with what names the component in the theme's color. */
function entryOf(entry: string): ReactElement {
  return (
    <span
      className="block rounded-lg border border-border bg-card px-3 py-1.5"
      key={entry}
    >
      <span className="text-muted-foreground">@lynstack/gom-react/</span>
      <span className="font-medium text-primary">{entry}</span>
    </span>
  );
}

/** The entry points of three components, each a path of its own. */
function entriesPicture(): ReactNode {
  return (
    <p className="grid gap-2 font-mono text-xs/5">
      {ENTRIES.map((entry: string) => entryOf(entry))}
    </p>
  );
}

/** A step of a page's way from the server to the browser: where it runs, and what runs there. */
function stepOf(where: string, runs: string, note: string): ReactNode {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-border bg-card px-3 py-2">
      <span className="w-14 text-xs font-semibold">{where}</span>
      <code className="font-mono text-[0.6875rem] text-primary">{runs}</code>
      <span className="ms-auto text-[0.6875rem] text-muted-foreground">
        {note}
      </span>
    </div>
  );
}

/** What runs on a server, a recipe, over what the browser takes over, a component that says so. */
function serverPicture(): ReactNode {
  return (
    <div className="grid w-full max-w-80 gap-2">
      {stepOf("Server", "buttonRecipe()", "class names")}
      {stepOf("Browser", "“use client”", "hydrates")}
    </div>
  );
}

/** A variant that does not exist, as an editor marks it, over what the compiler says of it. */
function typesPicture(): ReactNode {
  return (
    <div className="grid w-full max-w-80 gap-2 font-mono text-xs/6">
      <p>
        {"<Button variant="}
        <span className="underline decoration-destructive decoration-wavy underline-offset-4">
          “blue”
        </span>
        {">"}
      </p>
      <p className="rounded-lg bg-destructive/10 px-3 py-1.5 text-[0.6875rem]/5 text-destructive">
        Type ‘“blue”’ is not assignable to type ‘ButtonVariant’.
      </p>
    </div>
  );
}

export { entriesPicture, serverPicture, typesPicture };
