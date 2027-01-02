"use client";

import type { Change, Control, Value } from "@/playground/control.ts";
import { NumberControl } from "@/playground/number-control.tsx";
import { RadioGroup } from "@lynstack/gom-react/radio-group";
import type { ReactNode } from "react";
import { SegmentedControl } from "@lynstack/gom-react/segmented-control";
import { Switch } from "@lynstack/gom-react/switch";
import { TextField } from "@lynstack/gom-react/text-field";

/** The most words that a segmented control holds in the width of a phone: more are a radio group. */
const FEW = 4;

/** What a field of a playground takes: the control, its value, and what sets it. */
interface ControlFieldProps {
  readonly change: Change;
  readonly control: Control;
  readonly value: Value;
}

/** A choice of a few words: all in one row when they are few and short, else as radio buttons that wrap. */
function choiceOf(props: ControlFieldProps, value: string): ReactNode {
  const { name, options } = props.control;
  const offered = options.map((option: string) => ({
    label: option,
    value: option,
  }));
  function choose(next: string): void {
    props.change(name, next);
  }
  return options.length <= FEW ? (
    <SegmentedControl
      className="justify-self-start sm:col-span-2"
      label={name}
      onValueChange={choose}
      options={offered}
      size="sm"
      value={value}
    />
  ) : (
    <RadioGroup
      className="sm:col-span-2"
      label={name}
      onValueChange={choose}
      options={offered}
      orientation="horizontal"
      value={value}
    />
  );
}

/**
 * One control of a playground, under the name of the prop it sets: a
 * segmented control or a radio group for a choice, a switch for a prop
 * that is on or off, a number field for a number, and a text field for
 * text.
 */
function ControlField(props: ControlFieldProps): ReactNode {
  const { change, control, value } = props;
  if (typeof value === "boolean") {
    return (
      <Switch
        checked={value}
        className="self-end"
        label={control.name}
        onCheckedChange={(checked: boolean) => {
          change(control.name, checked);
        }}
      />
    );
  }
  if (typeof value === "number") {
    return (
      <NumberControl
        label={control.name}
        onValueChange={(next: number) => {
          change(control.name, next);
        }}
        value={value}
      />
    );
  }
  return control.kind === "choice" ? (
    choiceOf(props, value)
  ) : (
    <TextField
      label={control.name}
      onValueChange={(text: string) => {
        change(control.name, text);
      }}
      value={value}
    />
  );
}

export { ControlField };
export type { ControlFieldProps };
