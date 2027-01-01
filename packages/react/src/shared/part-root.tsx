import type { DataAttributes } from "./data-attributes.ts";
import type { ReactNode } from "react";

/**
 * What a PartRoot takes: the element it is, the app's data attributes,
 * and what the part of Ark UI hands it, its own attributes, its handlers,
 * its ref and what it holds.
 */
type PartRootProps = Readonly<Record<string, unknown>> & {
  readonly app: DataAttributes;
  readonly as?: "a" | "button" | "div" | "hr" | undefined;
  readonly children?: ReactNode;
  /** An attribute of Ark UI's that the element is drawn without. */
  readonly without?: string | undefined;
};

/** `attributes` without the one named `name`. */
function without(
  attributes: Readonly<Record<string, unknown>>,
  name: string | undefined,
): Readonly<Record<string, unknown>> {
  return Object.fromEntries(
    Object.entries(attributes).filter(
      ([own]: readonly [string, unknown]) => own !== name,
    ),
  );
}

/**
 * The element that a part of Ark UI is drawn as, through `asChild`, where
 * the part takes the app's data attributes. Ark UI lays its own attributes
 * under those of the element it is given, so an app's `data-part` handed
 * to the part itself would take the place of Ark UI's. Here the app's are
 * handed apart, in `app`, and written first: what Ark UI and the component
 * write stands over them. A `<div>` unless `as` says another.
 */
function PartRoot(props: PartRootProps): ReactNode {
  const { app, as = "div", without: dropped, ...given } = props;
  const fromArk = without(given, dropped);
  if (as === "a") {
    return (
      <a {...app} {...fromArk}>
        {props.children}
      </a>
    );
  }
  if (as === "button") {
    return <button {...app} {...fromArk} />;
  }
  if (as === "hr") {
    return <hr {...app} {...fromArk} />;
  }
  return <div {...app} {...fromArk} />;
}

export { PartRoot };
