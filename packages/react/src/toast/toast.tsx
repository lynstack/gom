"use client";

import type { MouseEvent, ReactNode, Ref, RefObject } from "react";
import { claim, spread, toastsOf, watch } from "./toast-store.ts";
import {
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useSyncExternalStore,
} from "react";
import { Toaster as ArkToaster } from "@ark-ui/react/toast";
import { Portal } from "@ark-ui/react/portal";
import { mountAnnouncer } from "@lynstack/gom-core/announce";
import { toastRecipe } from "@lynstack/gom-core/toast";

import type { DataAttributes } from "#src/shared/data-attributes.ts";
import { ToastBox } from "./toast-box.tsx";
import type { ToasterPlacement } from "./toast-options.ts";
import { dataAttributesOf } from "#src/shared/data-attributes.ts";
import { keepWhereFocusWas } from "./toast-clear.tsx";

/** The props of a Toaster: the three strings that every toast shares, and the place of the toast region. */
interface ToasterProps extends DataAttributes {
  /** The accessible name of the toast region, a landmark: "Notifications". */
  readonly label: string;
  /** The accessible name of the close button of each toast: "Close". */
  readonly closeLabel: string;
  /**
   * The label of the button that dismisses every visible toast, rendered
   * after the oldest toast of an expanded stack: "Clear all".
   */
  readonly clearLabel: string;
  /**
   * Where the toasts are. `auto` is the bottom end corner of a viewport
   * 640 px wide or more, and the top of a narrower one. `bottom` is the
   * bottom center of any viewport, for an app whose header must stay
   * clear on a phone. It is read when the first Toaster of the page
   * mounts: a later change moves nothing.
   *
   * @default "auto"
   */
  readonly placement?: ToasterPlacement | undefined;
  /**
   * Classes for layout only, on the toast region: a margin that moves it
   * clear of a bar your app keeps at that edge of the viewport.
   */
  readonly className?: string | undefined;
  /**
   * A ref to the toast region, a `<div>`. It is `null` on the server and
   * until the component has mounted in the browser. A Toaster takes no
   * `id`: Ark UI sets its own on the region, and finds the region by it.
   */
  readonly ref?: Ref<HTMLDivElement> | undefined;
}

/**
 * Writes on `place` each of the app's data attributes that the place has
 * none of, so that one of Ark UI's or of the component's keeps its value,
 * and gives what takes them off. Ark UI draws the place itself, and takes
 * no element of ours for it, so the attributes are written on the page.
 */
function lend(place: Element, app: DataAttributes): () => void {
  const lent = Object.entries(app).filter(
    ([name, value]: readonly [string, unknown]) =>
      value !== undefined && !place.hasAttribute(name),
  );
  for (const [name, value] of lent) {
    place.setAttribute(name, String(value));
  }
  return (): void => {
    for (const [name] of lent) {
      place.removeAttribute(name);
    }
  };
}

/**
 * Gives the ref of the place the toasts stand in, which hands the place
 * to the app's own ref and lends it the app's data attributes, after each
 * draw: the place is drawn once the page runs in the browser, and has
 * its own attributes then.
 */
function useAppOnPlace(props: ToasterProps): RefObject<HTMLDivElement | null> {
  const place = useRef<HTMLDivElement>(null);

  useImperativeHandle<HTMLDivElement | null, HTMLDivElement | null>(
    props.ref,
    () => place.current,
  );

  useLayoutEffect(() =>
    place.current === null
      ? undefined
      : lend(place.current, dataAttributesOf(props)),
  );

  return place;
}

/** Ark UI writes a layer of its own on the place, in its style: the recipe's stands instead. */
const NO_LAYER = { zIndex: undefined } as const;

/** What a server draws of a Toaster, and a Toaster that is not the first of its page: nothing. */
function nothing(): undefined {
  // A server shows no toast.
}

/**
 * Keeps the pile spread while the focus is in the toasts. Ark UI closes
 * it up as the pointer leaves them, wherever the focus is: what has the
 * focus would then stand behind the front toast, out of sight. Ark UI
 * hears the pointer leave after this does, so the pile is spread once
 * it has.
 */
function staySpreadWithFocus(event: MouseEvent<HTMLElement>): void {
  if (event.currentTarget.contains(document.activeElement)) {
    queueMicrotask(spread);
  }
}

/** A toast as Ark UI hands it to be drawn. */
interface Shown {
  readonly description?: ReactNode;
  readonly id?: string | undefined;
  readonly title?: ReactNode;
}

/**
 * The toast region, which your app renders once, in its layout: every
 * toast that `toast` shows appears in it, where `placement` says. It is
 * a landmark (`role="region"`) named by `label`, in a portal at the end
 * of `<body>`, and contains a toast only while that toast is visible. A
 * second Toaster renders nothing while the first is mounted, warns about
 * it in development, and shows the toasts once the first has unmounted.
 * It renders nothing on the server.
 */
function Toaster(props: ToasterProps): ReactNode {
  const { clearLabel, closeLabel, placement = "auto" } = props;
  const self = useRef({});
  const first = useRef(placement);
  const toasts = useSyncExternalStore(watch, () => toastsOf(self), nothing);
  const place = useAppOnPlace(props);

  // Before any effect of the page, so that one of them can show a toast.
  useLayoutEffect(() => claim(self, first.current), []);

  // A screen reader can miss words put in a region it has only just met.
  useEffect(mountAnnouncer, []);

  return (
    toasts !== undefined && (
      <Portal>
        <ArkToaster
          aria-label={props.label}
          aria-live="off"
          className={
            toastRecipe({ classNames: { group: props.className } }).group
          }
          data-gom-toaster=""
          onFocus={keepWhereFocusWas}
          onMouseLeave={staySpreadWithFocus}
          ref={place}
          style={NO_LAYER}
          toaster={toasts}
        >
          {(shown: Shown) => (
            <ToastBox
              clearLabel={clearLabel}
              closeLabel={closeLabel}
              description={shown.description}
              id={shown.id ?? ""}
              title={shown.title}
            />
          )}
        </ArkToaster>
      </Portal>
    )
  );
}

export { Toaster };
export type { ToasterProps };
