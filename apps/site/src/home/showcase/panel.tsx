import { Card } from "@lynstack/gom-react/card";
import type { ReactNode } from "react";

/** What a panel of the showcase takes. */
interface PanelProps {
  /** What stands at the end of its head, beside its title. */
  readonly aside?: ReactNode;
  readonly children: ReactNode;
  /** Its place in the grid of the showcase. */
  readonly className: string;
  /** What stands under its content, across its width: its actions. */
  readonly foot?: ReactNode;
  readonly title: string;
}

/** The name of a panel's heading in the page, from its title. */
function headingOf(title: string): string {
  return `showcase-${title.toLowerCase().replaceAll(" ", "-")}`;
}

/** The head of a panel: its title, which names the panel, and what stands beside it. */
function headOf(props: PanelProps): ReactNode {
  return (
    <div className="flex min-h-13 items-center gap-3 border-b border-border py-2 ps-5 pe-3">
      <h3 className="me-auto text-sm font-semibold" id={headingOf(props.title)}>
        {props.title}
      </h3>
      {props.aside}
    </div>
  );
}

/** The foot of a panel, when it has actions. */
function footOf(foot: ReactNode): ReactNode {
  return foot === undefined ? undefined : (
    <div className="flex flex-wrap justify-end gap-2 border-t border-border px-5 py-4">
      {foot}
    </div>
  );
}

/**
 * One panel of the showcase: a card of the library under a title, as a
 * screen of an app would lay one out, named for a screen reader by that
 * title.
 */
function Panel(props: PanelProps): ReactNode {
  return (
    <section
      aria-labelledby={headingOf(props.title)}
      className={`flex min-w-0 ${props.className}`}
    >
      <Card className="flex flex-1 flex-col" padding="none">
        {headOf(props)}
        <div className="flex flex-1 flex-col gap-5 p-5">{props.children}</div>
        {footOf(props.foot)}
      </Card>
    </section>
  );
}

export { Panel };
export type { PanelProps };
