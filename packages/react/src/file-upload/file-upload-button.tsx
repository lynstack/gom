"use client";

import type { ButtonSize, ButtonVariant } from "@lynstack/gom-core/button";
import type { ReactNode, Ref } from "react";
import { buttonRecipe } from "@lynstack/gom-core/button";
import { useRef } from "react";

import type { DataAttributes } from "#src/shared/data-attributes.ts";
import type { FilePickProps } from "./file-pick.ts";
import { chosenTeller } from "./file-pick.ts";
import { dataAttributesOf } from "#src/shared/data-attributes.ts";

/** The props of a FileUploadButton: those of a Button's look, and the files it takes. */
interface FileUploadButtonProps extends DataAttributes, FilePickProps {
  /** The label. It may include an icon before or after the text. */
  readonly children: ReactNode;
  /**
   * What the action is for, as in a Button.
   *
   * @default "secondary"
   */
  readonly variant?: ButtonVariant | undefined;
  /**
   * The minimum height, as in a Button.
   *
   * @default "md"
   */
  readonly size?: ButtonSize | undefined;
  /**
   * The native `disabled` attribute. The button cannot be clicked or
   * focused.
   *
   * @default false
   */
  readonly disabled?: boolean | undefined;
  /** Classes for layout only: margin, width, grid placement. */
  readonly className?: string | undefined;
  /** The `id` of the button. When omitted, it has none. */
  readonly id?: string | undefined;
  /** A ref to the `<button>`. */
  readonly ref?: Ref<HTMLButtonElement> | undefined;
}

/**
 * A Button that opens the browser's window of files, where an area to
 * drop files on has no room. It hands the files to the app, as a
 * FileUpload does.
 */
function FileUploadButton(props: FileUploadButtonProps): ReactNode {
  const { className, disabled, size, variant } = props;
  const input = useRef<HTMLInputElement>(null);
  return (
    <>
      <button
        {...dataAttributesOf(props)}
        className={buttonRecipe({ className, size, variant })}
        disabled={disabled}
        id={props.id}
        onClick={() => {
          input.current?.click();
        }}
        ref={props.ref}
        type="button"
      >
        {props.children}
      </button>
      <input
        accept={props.accept}
        disabled={disabled}
        hidden
        multiple={props.multiple}
        onChange={chosenTeller(props)}
        ref={input}
        type="file"
      />
    </>
  );
}

export { FileUploadButton };
export type { FileUploadButtonProps };
