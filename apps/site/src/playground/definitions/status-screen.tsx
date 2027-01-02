"use client";

import { Button } from "@lynstack/gom-react/button";
import { InboxIcon } from "@lynstack/gom-react/icons/inbox";
import { Playground } from "@/playground/playground.tsx";
import type { PlaygroundProps } from "@/playground/control.ts";
import type { PreviewProps } from "@/playground/playground.tsx";
import type { ReactNode } from "react";
import { StatusScreen } from "@lynstack/gom-react/status-screen";
import type { StatusScreenVariant } from "@lynstack/gom-react/status-screen";
import { wordsOf } from "@/playground/words-of.ts";

/** The props of a status screen that its playground sets. */
type Shown = Readonly<{
  description: string;
  title: string;
  variant: StatusScreenVariant;
}>;

const OPENS: Shown = {
  description: "New messages will show here.",
  title: "Nothing here",
  variant: "neutral",
};

function preview(props: PreviewProps<Shown>): ReactNode {
  const { description, title, variant } = props.shown;
  return (
    <div className="contents" inert>
      <StatusScreen
        actions={<Button variant="primary">Write a message</Button>}
        description={wordsOf(description)}
        icon={<InboxIcon className="size-6" />}
        title={title}
        variant={variant}
      />
    </div>
  );
}

/** The playground of StatusScreen. The screen answers no press and is not read: its title is a heading of level 1, and the page has its own. */
function StatusScreenPlayground(props: PlaygroundProps): ReactNode {
  return (
    <Playground
      controls={props.controls}
      fixed={[
        'icon={<InboxIcon className="size-6" />}',
        'actions={<Button variant="primary">Write a message</Button>}',
      ]}
      opens={OPENS}
      preview={preview}
      tag="StatusScreen"
    />
  );
}

export { StatusScreenPlayground };
