"use client";

import { BesideInput, affixIds } from "#src/shared/beside-input.tsx";
import { describedBy, joinedIds, useControlId } from "#src/shared/field-ids.ts";
import {
  numberFieldRecipe,
  plainNumber,
} from "@lynstack/gom-core/number-field";
import { FieldFrame } from "#src/shared/field-frame.tsx";
import type { NumberFieldProps } from "./number-field-props.ts";
import { NumberInput } from "./number-input.tsx";
import type { ReactNode } from "react";
import { StepTriggers } from "./step-triggers.tsx";
import { dataAttributesOf } from "#src/shared/data-attributes.ts";
import { useNumberText } from "./use-number-text.ts";

/** The text of the field, by the rules that its props give. */
function useText(props: NumberFieldProps): ReturnType<typeof useNumberText> {
  const { maxDecimals = 0, prefix, step = 1, suffix } = props;
  return useNumberText({
    hasError: Boolean(props.error),
    invalidText: props.invalidText,
    onValueChange: props.onValueChange,
    rules: {
      affixes: [prefix, suffix],
      locale: props.locale,
      max: props.max,
      maxDecimals,
      min: props.min,
      step,
    },
    value: props.value,
  });
}

/** The error under the field: the app's, or else what is wrong with the text. */
function errorOf(
  props: NumberFieldProps,
  problem: ReturnType<typeof useNumberText>["problem"],
): ReactNode {
  return Boolean(props.error) || problem === undefined
    ? props.error
    : props.invalidText(problem);
}

/** The two buttons of the field, where the app names them. */
function triggersOf(
  props: NumberFieldProps,
  classNames: ReturnType<typeof numberFieldRecipe>,
  onStep: (by: number) => boolean,
): ReactNode {
  return (
    props.decrementLabel !== undefined && (
      <StepTriggers
        classNames={classNames}
        decrementLabel={props.decrementLabel}
        disabled={props.disabled ?? false}
        incrementLabel={props.incrementLabel}
        max={props.max}
        min={props.min}
        onStep={onStep}
        value={props.value}
      />
    )
  );
}

/** What a form submits for the field: its number, as a program writes one. */
function submittedOf(props: NumberFieldProps): ReactNode {
  const { disabled, name, value } = props;
  return (
    name !== undefined && (
      <input
        disabled={disabled}
        name={name}
        type="hidden"
        value={plainNumber(value)}
      />
    )
  );
}

/**
 * A field for a number, as people write it in their language: an amount,
 * a weight, a count. Your app holds a `number`, and the field reads and
 * writes it. What is typed is never changed: where it is not valid, the
 * field says why, and your app is given `undefined`. ↑ and ↓ move the
 * number by a step, and so do two buttons where you name them. For a
 * code, a phone number or a card number, use a TextField.
 */
function NumberField(props: NumberFieldProps): ReactNode {
  const { description, icon, label, labelHidden, prefix, suffix } = props;
  const text = useText(props);
  const id = useControlId(props.id);
  const error = errorOf(props, text.problem);
  const classNames = numberFieldRecipe({
    classNames: { root: props.className },
    labelHidden,
    size: props.size,
  });
  const beside = {
    actions: triggersOf(props, classNames, text.step),
    icon,
    prefix,
    suffix,
  };

  return (
    <FieldFrame
      classNames={classNames}
      data={dataAttributesOf(props)}
      description={description}
      disabled={props.disabled}
      error={error}
      id={id}
      label={label}
    >
      <BesideInput beside={beside} classNames={classNames} id={id}>
        <NumberInput
          className={classNames.input}
          describedBy={joinedIds(
            affixIds(id, beside),
            describedBy(id, description, error),
            props["aria-describedby"],
          )}
          field={props}
          id={id}
          invalid={Boolean(error)}
          text={text}
        />
      </BesideInput>
      {submittedOf(props)}
    </FieldFrame>
  );
}

export { NumberField };
