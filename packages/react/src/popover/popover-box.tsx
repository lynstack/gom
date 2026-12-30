"use client";

import type { ReactNode, Ref } from "react";
import { Popover as ArkPopover } from "@ark-ui/react/popover";
import type { PopoverPart } from "@lynstack/gom-core/popover";
import { Portal } from "@ark-ui/react/portal";

import type { DataAttributes } from "#src/shared/data-attributes.ts";
import { PartRoot } from "#src/shared/part-root.tsx";
import { ScrollBody } from "#src/shared/scroll-body.tsx";

/** The classes of each part of a popover, as its recipe returns them. */
type ClassNames = Readonly<Record<PopoverPart, string>>;

/** The arrow of the box: a square that Ark UI turns on its corner, at the middle of the button. */
function arrowOf(classNames: ClassNames): ReactNode {
  return (
    <ArkPopover.Arrow className={classNames.arrow}>
      <ArkPopover.ArrowTip className={classNames.arrowTip} />
    </ArkPopover.Arrow>
  );
}

/** The title and the description of the box, each where there is one, or nothing with neither. */
function headingOf(
  classNames: ClassNames,
  title: ReactNode,
  description: ReactNode,
): ReactNode {
  return (
    (Boolean(title) || Boolean(description)) && (
      <div className={classNames.heading} data-part="heading">
        {Boolean(title) && (
          <ArkPopover.Title asChild>
            <h2 className={classNames.title}>{title}</h2>
          </ArkPopover.Title>
        )}
        {Boolean(description) && (
          <ArkPopover.Description asChild>
            <p className={classNames.description}>{description}</p>
          </ArkPopover.Description>
        )}
      </div>
    )
  );
}

/** What a PopoverBox takes: whether it has an arrow, its classes, its words, what the app puts in it, the `id` of its button, and what the app gave the box. */
interface PopoverBoxProps {
  readonly app: DataAttributes;
  readonly arrow: boolean;
  readonly boxRef: Ref<HTMLDivElement> | undefined;
  readonly button: string;
  readonly children: ReactNode;
  readonly classNames: ClassNames;
  readonly description: ReactNode;
  readonly label: string | undefined;
  readonly title: ReactNode;
}

/**
 * The box itself: its arrow where it has one, its title and its
 * description, then what the app puts in it, which scrolls. It is drawn
 * as an element of ours, which takes the app's data attributes under
 * Ark UI's own.
 */
function contentOf(props: PopoverBoxProps): ReactNode {
  const { button, classNames, label, title } = props;
  const titled = Boolean(title);
  const named = titled || label !== undefined;
  return (
    <ArkPopover.Content
      aria-label={titled ? undefined : label}
      aria-labelledby={named ? undefined : button}
      asChild
      className={classNames.content}
      ref={props.boxRef}
    >
      <PartRoot app={props.app}>
        {props.arrow && arrowOf(classNames)}
        {headingOf(classNames, title, props.description)}
        <ScrollBody className={classNames.body}>{props.children}</ScrollBody>
      </PartRoot>
    </ArkPopover.Content>
  );
}

/**
 * The box of a Popover where the screen places it, at the end of the
 * page, while it is open. With a title, Ark UI names it by the title;
 * with none, it is named by its label, or else by its button, whose `id`
 * is `button`.
 */
function PopoverBox(props: PopoverBoxProps): ReactNode {
  return (
    <Portal>
      <ArkPopover.Positioner className={props.classNames.positioner}>
        {contentOf(props)}
      </ArkPopover.Positioner>
    </Portal>
  );
}

export { PopoverBox };
