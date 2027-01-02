import { checkIcon, crossMarkIcon } from "@/chrome/icons.tsx";
import { Drawn } from "@/cases/drawn.tsx";
import type { ReactNode } from "react";
import { stillOf } from "@/specimens/stills.tsx";

/** What a card of a rule takes: whether it shows what to do or what not to, the example it draws, and its words. */
interface RuleCardProps {
  /** The rule, a sentence that starts with **Do** or **Don't**. */
  readonly children?: ReactNode;
  /** The example that the card draws: `tabs/sections`. */
  readonly example: string;
  readonly kind: "do" | "dont";
}

/** The example of a rule: as `stillOf` draws it, for one that shows too little of itself at rest or on a phone, or else the example itself. */
function drawn(example: string): ReactNode {
  const [component = "", name = ""] = example.split("/");
  return stillOf(example) ?? <Drawn component={component} name={name} />;
}

/**
 * One rule of how a component is used: an example of what to do, or of
 * what not to, over the sentence that says it. The example is a picture:
 * nothing in it answers or takes the focus. The mark and the first
 * word of the sentence say which, so the color of the card's rule is not
 * the only sign. A card stands in two rows of the grid that holds it, so
 * that the sentences of two cards start level.
 */
function RuleCard(props: RuleCardProps): ReactNode {
  const { children, example, kind } = props;
  return (
    <figure
      className="group/rule row-span-2 grid grid-rows-subgrid gap-0 overflow-hidden rounded-xl border border-border"
      data-kind={kind}
    >
      <div
        className="flex min-h-28 items-center justify-center overflow-hidden bg-card px-4 py-6"
        inert
      >
        {drawn(example)}
      </div>
      <figcaption className="flex gap-2.5 border-t-2 px-4 py-3.5 text-sm/5.5 group-data-[kind=do]/rule:border-success-foreground group-data-[kind=dont]/rule:border-destructive [&_p]:mt-0 [&_p]:leading-5.5 [&_strong]:font-semibold group-data-[kind=do]/rule:[&_strong]:text-success-foreground group-data-[kind=dont]/rule:[&_strong]:text-destructive">
        <span className="mt-px flex size-5 shrink-0 items-center justify-center rounded-full group-data-[kind=do]/rule:bg-success group-data-[kind=do]/rule:text-success-foreground group-data-[kind=dont]/rule:bg-destructive/10 group-data-[kind=dont]/rule:text-destructive [&>svg]:size-3.5">
          {kind === "do" ? checkIcon() : crossMarkIcon()}
        </span>
        <div className="min-w-0">{children}</div>
      </figcaption>
    </figure>
  );
}

export { RuleCard };
