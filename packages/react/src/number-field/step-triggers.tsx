import { MinusIcon } from "#src/icons/minus.tsx";
import { PlusIcon } from "#src/icons/plus.tsx";
import type { ReactNode } from "react";
import { StepTrigger } from "./step-trigger.tsx";
import { isAtEnd } from "@lynstack/gom-core/number-field";

/** One step less. */
const DOWN = -1;

/** What a StepTriggers takes: the names of the two buttons, the number, and what moves it. */
interface StepTriggersProps {
  readonly classNames: Readonly<
    Record<"decrementTrigger" | "incrementTrigger", string>
  >;
  readonly decrementLabel: string;
  readonly disabled: boolean;
  readonly incrementLabel: string;
  readonly max: number | undefined;
  readonly min: number | undefined;
  readonly onStep: (by: number) => boolean;
  readonly value: number | undefined;
}

/** The two buttons at the end of a number field: one less, and one more. */
function StepTriggers(props: StepTriggersProps): ReactNode {
  const { classNames, disabled, onStep, value } = props;
  return (
    <>
      <StepTrigger
        className={classNames.decrementTrigger}
        disabled={disabled}
        ended={isAtEnd(value, DOWN, props)}
        icon={<MinusIcon />}
        label={props.decrementLabel}
        onStep={() => onStep(DOWN)}
        part="decrement-trigger"
      />
      <StepTrigger
        className={classNames.incrementTrigger}
        disabled={disabled}
        ended={isAtEnd(value, 1, props)}
        icon={<PlusIcon />}
        label={props.incrementLabel}
        onStep={() => onStep(1)}
        part="increment-trigger"
      />
    </>
  );
}

export { StepTriggers };
