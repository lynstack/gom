"use client";

import { describedBy, joinedIds, useControlId } from "#src/shared/field-ids.ts";
import { FieldFrame } from "#src/shared/field-frame.tsx";
import type { ReactNode } from "react";
import type { TextFieldProps } from "#src/text-field/text-field.tsx";
import { VisibilityTrigger } from "./visibility-trigger.tsx";
import { passwordFieldRecipe } from "@lynstack/gom-core/password-field";
import { tellChange } from "#src/shared/tell-change.ts";
import { useState } from "react";

/** Every prop of a PasswordField, before the rule that ties `visible` to `onVisibleChange`. */
interface PasswordFieldBaseProps extends Omit<
  TextFieldProps,
  "actions" | "icon" | "prefix" | "size" | "suffix" | "type"
> {
  /**
   * The accessible name of the button in the field while the password is
   * hidden: what it does, "Show password".
   */
  readonly showLabel: string;
  /**
   * The accessible name of the button in the field while the password is
   * shown: what it does, "Hide password".
   */
  readonly hideLabel: string;
  /**
   * Whether the password is shown, for an app that holds it: one that
   * shows a password it suggests, or hides it again on submit. Without
   * it the field starts hidden, and its button shows and hides it. Pass
   * it together with `onVisibleChange`, never alone.
   */
  readonly visible?: boolean | undefined;
  /**
   * Called when the user presses the button in the field, with whether
   * the password is to be shown. Set `visible` here.
   */
  readonly onVisibleChange?: ((visible: boolean) => void) | undefined;
}

/**
 * The rule of `visible`: a field whose app holds it must tell the app
 * when to change it, so `visible` is passed together with
 * `onVisibleChange`, or neither is.
 */
type PasswordFieldVisibleProps =
  | {
      readonly visible: boolean;
      readonly onVisibleChange: (visible: boolean) => void;
    }
  | {
      readonly visible?: undefined;
      readonly onVisibleChange?: undefined;
    };

/**
 * The props of a PasswordField: every prop of a TextField except `type`,
 * `size` and those of what stands beside the input, and those of the
 * button that shows the password. `visible` is passed together with
 * `onVisibleChange`, or neither is, so a component that takes these props
 * passes them on whole.
 */
type PasswordFieldProps = PasswordFieldBaseProps & PasswordFieldVisibleProps;

/** Whether the password is shown, as the app says or else as the field holds it, and what turns it over. */
function useShown(
  rule: PasswordFieldVisibleProps,
): readonly [boolean, () => void] {
  const [own, setOwn] = useState(false);
  const shown = rule.visible ?? own;
  return [
    shown,
    (): void => {
      setOwn(!shown);
      rule.onVisibleChange?.(!shown);
    },
  ];
}

/**
 * A TextField for a password or another secret: what is typed is hidden,
 * until the button in the field shows it. The button comes after the
 * input in the Tab order, and its name says what it does. The browser
 * neither corrects nor capitalizes a password that is shown, and its
 * spelling checker, which may send text away, does not read it.
 */
function PasswordField(props: PasswordFieldProps): ReactNode {
  const { className, hideLabel, id: given, showLabel, ...others } = props;
  const { onVisibleChange: _told, visible: _visible, ...field } = others;
  const { description, error, label, labelHidden, ...more } = field;
  const { onChange, onValueChange, ...rest } = more;
  const [shown, turnOver] = useShown(props);
  const id = useControlId(given);
  const classNames = passwordFieldRecipe({
    classNames: { root: className },
    labelHidden,
  });

  return (
    <FieldFrame
      classNames={classNames}
      description={description}
      error={error}
      id={id}
      label={label}
    >
      <div className={classNames.control} data-part="control">
        <input
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          {...rest}
          aria-describedby={joinedIds(
            describedBy(id, description, error),
            rest["aria-describedby"],
          )}
          aria-invalid={Boolean(error) || undefined}
          className={classNames.input}
          data-part="input"
          id={id}
          onChange={tellChange(onChange, onValueChange)}
          type={shown ? "text" : "password"}
        />
        <VisibilityTrigger
          className={classNames.visibilityTrigger}
          controls={id}
          disabled={rest.disabled}
          iconClassName={classNames.indicator}
          label={shown ? hideLabel : showLabel}
          onPress={turnOver}
          shown={shown}
        />
      </div>
    </FieldFrame>
  );
}

export { PasswordField };
export type { PasswordFieldProps };
