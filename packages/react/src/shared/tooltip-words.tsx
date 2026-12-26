"use client";

import type { ReactNode, Ref } from "react";
import { Tooltip as ArkTooltip } from "@ark-ui/react/tooltip";
import { Portal } from "@ark-ui/react/portal";
import { tooltipRecipe } from "@lynstack/gom-core/tooltip";

import type { DataAttributes } from "./data-attributes.ts";
import { TooltipContent } from "./tooltip-content.tsx";

/** The arrow of the box: a square that Ark UI turns on its corner, at the middle of the control. */
function arrowOf(
  classNames: Readonly<Record<"arrow" | "arrowTip", string>>,
): ReactNode {
  return (
    <ArkTooltip.Arrow className={classNames.arrow}>
      <ArkTooltip.ArrowTip className={classNames.arrowTip} />
    </ArkTooltip.Arrow>
  );
}

/** What a TooltipWords takes: the words, and what the app gives their box. */
interface TooltipWordsProps {
  readonly content: ReactNode;
  readonly data: DataAttributes | undefined;
  readonly named: boolean | undefined;
  readonly ref: Ref<HTMLDivElement> | undefined;
}

/** The box of words, with its arrow: Ark UI's part, as an element that keeps the app's attributes under Ark UI's. */
function boxOf(
  props: TooltipWordsProps,
  classNames: Readonly<Record<"arrow" | "arrowTip" | "content", string>>,
): ReactNode {
  return (
    <ArkTooltip.Content
      aria-hidden={props.named}
      asChild
      className={classNames.content}
      ref={props.ref}
    >
      <TooltipContent data={props.data}>
        {arrowOf(classNames)}
        {props.content}
      </TooltipContent>
    </ArkTooltip.Content>
  );
}

/**
 * The words of a tooltip in their box, where the screen places it, at
 * the end of the page, while it shows. With `named`, the words are the
 * control's name, which a screen reader has read already: the box is
 * hidden from it. The box takes the app's `ref`, and its `data`.
 */
function TooltipWords(props: TooltipWordsProps): ReactNode {
  const classNames = tooltipRecipe();
  return (
    <Portal>
      <ArkTooltip.Positioner className={classNames.positioner}>
        {boxOf(props, classNames)}
      </ArkTooltip.Positioner>
    </Portal>
  );
}

export { TooltipWords };
