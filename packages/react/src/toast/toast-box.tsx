"use client";

import { Toast as ArkToast } from "@ark-ui/react/toast";
import type { ReactNode } from "react";
import type { ToastPart } from "@lynstack/gom-core/toast";
import { toastRecipe } from "@lynstack/gom-core/toast";

import { CloseIcon } from "#src/shared/close-icon.tsx";
import { ToastBody } from "./toast-body.tsx";
import { ToastClear } from "./toast-clear.tsx";
import { ToastMark } from "./toast-mark.tsx";
import { drawnOf } from "./toast-drawn.ts";

/** What a ToastBox takes: the toast as Ark UI holds it, and the words of the two buttons that every toast shares. */
interface ToastBoxProps {
  readonly clearLabel: string;
  readonly closeLabel: string;
  readonly description: ReactNode;
  readonly id: string;
  readonly title: ReactNode;
}

/**
 * The role of a toast. Ark UI makes each toast a `status`, a live region
 * that a screen reader reads by itself, and writes that role on the
 * element a toast is drawn as, over the element's own. A toast is read
 * through the announcer, so it is the group that its fieldset is.
 */
const GROUP = "group";

/** The button that closes a toast, with its cross. */
function closeOf(label: string, button: string, icon: string): ReactNode {
  return (
    <ArkToast.CloseTrigger aria-label={label} className={button}>
      <CloseIcon className={icon} />
    </ArkToast.CloseTrigger>
  );
}

/**
 * One toast: its mark, its words with its action, and the button that
 * closes it. It is a fieldset, which is a group, named by its title and
 * described by its description. Ark UI places it, and closes it on
 * Escape while the focus is in it.
 */
function boxOf(
  props: ToastBoxProps,
  classNames: Readonly<Record<ToastPart, string>>,
): ReactNode {
  const { id } = props;
  return (
    <ArkToast.Root asChild role={GROUP}>
      <fieldset className={classNames.root}>
        <ToastMark className={classNames.mark} variant={drawnOf(id).variant} />
        <ToastBody
          classNames={classNames}
          description={props.description}
          id={id}
          title={props.title}
        />
        {closeOf(props.closeLabel, classNames.closeTrigger, classNames.icon)}
      </fieldset>
    </ArkToast.Root>
  );
}

/**
 * A toast as the place the toasts stand in holds it: its box, and after
 * the oldest toast of several the button that closes them all, which is
 * in no toast.
 */
function ToastBox(props: ToastBoxProps): ReactNode {
  const { id } = props;
  const classNames = toastRecipe({ variant: drawnOf(id).variant });
  return (
    <>
      {boxOf(props, classNames)}
      <ToastClear
        className={classNames.clearTrigger}
        id={id}
        label={props.clearLabel}
      />
    </>
  );
}

export { ToastBox };
