"use client";

import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import type { ToastOptions } from "@lynstack/gom-react/toast";
import { toast } from "@lynstack/gom-react/toast";

/** What Shows takes: the words of its button, and the toasts that a press shows, in their order. */
interface ShowsProps {
  readonly opens: string;
  readonly toasts: readonly ToastOptions[];
}

/**
 * `words` in an element that says they are Vietnamese, and nothing for
 * no words: a toast is drawn at the end of the page, outside what gives
 * a case its language.
 */
function vietnamese(words: ReactNode): ReactNode {
  return words === undefined ? undefined : <span lang="vi">{words}</span>;
}

/** `action` with its words marked as Vietnamese, and nothing for no action. */
function vietnameseAction(
  action: ToastOptions["action"],
): ToastOptions["action"] {
  return action === undefined
    ? undefined
    : { label: vietnamese(action.label), onClick: action.onClick };
}

/**
 * A button that shows toasts at a press, their words marked as
 * Vietnamese. It draws no `Toaster`: the
 * layout of the page draws the one they show in, as an app's does. The
 * cases of Toast draw it.
 */
function Shows(props: ShowsProps): ReactNode {
  const { toasts } = props;
  return (
    <Button
      onClick={() => {
        for (const options of toasts) {
          toast({
            ...options,
            action: vietnameseAction(options.action),
            description: vietnamese(options.description),
            title: vietnamese(options.title),
          });
        }
      }}
    >
      {props.opens}
    </Button>
  );
}

export { Shows };
