"use client";

import { drawnOf, politenessOnce } from "./toast-drawn.ts";
import { useEffect, useRef } from "react";
import { Toast as ArkToast } from "@ark-ui/react/toast";
import type { ReactNode } from "react";
import type { ToastPart } from "@lynstack/gom-core/toast";
import { announce } from "@lynstack/gom-core/announce";

/** What a ToastBody takes: the words of the toast as Ark UI holds them, and the classes of its parts. */
interface ToastBodyProps {
  readonly classNames: Readonly<Record<ToastPart, string>>;
  readonly description: ReactNode;
  readonly id: string;
  readonly title: ReactNode;
}

/** The words of `element` as they are drawn, or none when it is not in the page. */
function wordsOf(element: Element | null): readonly string[] {
  const words = element?.textContent.trim() ?? "";
  return words === "" ? [] : [words];
}

/**
 * The words of a toast, its title and its description when it has one,
 * and after them its action when it has one, which a press does before
 * Ark UI closes the toast. The words are read to a screen reader once,
 * whole, as they are drawn when the toast shows, the title first:
 * through the announcer, so the toast is no live region.
 */
function ToastBody(props: ToastBodyProps): ReactNode {
  const { classNames, description, id } = props;
  const { action } = drawnOf(id);
  const handleAction = action?.onClick;
  const title = useRef<HTMLDivElement>(null);
  const more = useRef<HTMLDivElement>(null);

  // The toast may have been shown again, with other words, since it was drawn.
  useEffect(() => {
    const politeness = politenessOnce(id);
    if (politeness !== undefined) {
      announce(
        [...wordsOf(title.current), ...wordsOf(more.current)].join("\n"),
        politeness,
      );
    }
  });

  return (
    <div className={classNames.body} data-part="body">
      <div className={classNames.words} data-part="words">
        <ArkToast.Title className={classNames.title} ref={title}>
          {props.title}
        </ArkToast.Title>
        {Boolean(description) && (
          <ArkToast.Description className={classNames.description} ref={more}>
            {description}
          </ArkToast.Description>
        )}
      </div>
      {action !== undefined && (
        <ArkToast.ActionTrigger
          className={classNames.actionTrigger}
          onClick={handleAction}
        >
          {action.label}
        </ArkToast.ActionTrigger>
      )}
    </div>
  );
}

export { ToastBody };
