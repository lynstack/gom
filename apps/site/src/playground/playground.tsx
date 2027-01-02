"use client";

import type { Change, Control, Value, Values } from "@/playground/control.ts";
import type { ReactElement, ReactNode } from "react";
import { ControlField } from "@/playground/control-field.tsx";
import { PlaygroundCode } from "@/playground/playground-code.tsx";
import type { Written } from "@/playground/code-of.ts";
import { codeOf } from "@/playground/code-of.ts";
import { fits } from "@/playground/control.ts";
import { useState } from "react";

/** What the component of a playground is rendered with: the values that the controls set, and what sets one from the component itself. */
interface PreviewProps<Shown extends Values> {
  readonly change: Change;
  readonly shown: Shown;
}

/** What a playground is made of: what it is handed by the page, and what its component gives by hand. */
interface PlaygroundFrameProps<Shown extends Values> extends Written {
  /** The controls that the source of the component gives, of which the playground offers those `opens` names. */
  readonly controls: readonly Control[];
  /** The value that each prop it offers opens with, by the prop's name. */
  readonly opens: Shown;
  /** Renders the component with those values. */
  readonly preview: (props: PreviewProps<Shown>) => ReactNode;
}

/** The kinds of control, in the order their fields stand in. */
const KINDS: readonly Control["kind"][] = ["text", "number", "choice", "flag"];

/**
 * A playground of one component: the component, rendered live with the
 * props that the controls under it set, over the JSX that renders it
 * so, which a button copies. A control changes one prop, and the
 * component and the code follow.
 */
function Playground<Shown extends Values>(
  props: PlaygroundFrameProps<Shown>,
): ReactNode {
  const [shown, setShown] = useState(props.opens);
  const offered = props.controls.filter(
    (control: Control) => control.name in props.opens,
  );
  // The fields stand by kind, text first and flags last, so that each
  // kind fills its own rows: the code keeps the order of the source.
  const ordered = KINDS.flatMap((kind: Control["kind"]) =>
    offered.filter((control: Control) => control.kind === kind),
  );

  function change(name: string, value: Value): void {
    const next = { ...shown, [name]: value };
    if (fits(next, props.opens, offered)) {
      setShown(next);
    }
  }

  const fields = ordered.map((control: Control): ReactElement => (
    <ControlField
      change={change}
      control={control}
      key={control.name}
      value={shown[control.name] ?? ""}
    />
  ));

  return (
    <figure
      className="mt-6 overflow-hidden rounded-2xl border border-border bg-card"
      data-playground={props.tag}
    >
      <figcaption className="border-b border-border px-4 py-2.5 text-sm font-medium">
        Playground
      </figcaption>
      <div className="flex min-h-44 flex-wrap items-center justify-center gap-3 bg-[radial-gradient(var(--color-border)_1px,transparent_1px)] bg-size-[16px_16px] px-6 py-10">
        {props.preview({ change, shown })}
      </div>
      <div className="grid gap-x-8 gap-y-5 border-t border-border p-5 sm:grid-cols-2">
        {fields}
      </div>
      <PlaygroundCode runs={codeOf(props, offered, shown)} />
    </figure>
  );
}

export { Playground };
export type { PlaygroundFrameProps, PreviewProps };
