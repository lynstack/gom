"use client";

import type { ReactNode, Ref } from "react";
import type { DataAttributes } from "#src/shared/data-attributes.ts";
import type { SearchFieldSize } from "@lynstack/gom-core/search-field";
import { SearchIcon } from "#src/icons/search.tsx";
import { Spinner } from "#src/spinner/spinner.tsx";
import { dataAttributesOf } from "#src/shared/data-attributes.ts";
import { searchFieldRecipe } from "@lynstack/gom-core/search-field";

/** The props of a SearchField: its name, what is typed, and what it does with it. */
interface SearchFieldProps extends DataAttributes {
  /**
   * The accessible name of the input: what is searched, such as "Search
   * orders". It is not shown: the icon and the placeholder say it to the
   * eye.
   */
  readonly label: string;
  /** What is typed. The field is controlled: it shows this value. */
  readonly value: string;
  /**
   * Called with the new text after each change, and with `""` when the
   * user empties the field. To ask a server, wait until the typing rests.
   */
  readonly onValueChange: (value: string) => void;
  /**
   * Called with the text when the user presses Enter, to search at once
   * instead of waiting for the typing to rest. A form that holds the
   * field is still submitted.
   */
  readonly onSearch?: ((value: string) => void) | undefined;
  /**
   * The text shown while nothing is typed: what can be searched by, such
   * as "Customer or item".
   */
  readonly placeholder?: string | undefined;
  /**
   * The results are on their way: a spinner appears at the end of the
   * field after 200 ms. The user can go on typing. It is not announced:
   * announce how many results there are once they arrive.
   *
   * @default false
   */
  readonly busy?: boolean | undefined;
  /**
   * The height of the field: 36 or 40 px. `compact`, 36 px, is for a
   * toolbar, beside a Button of the same size. On touch screens
   * (`pointer: coarse`) both are 44 px tall.
   *
   * @default "md"
   */
  readonly size?: SearchFieldSize | undefined;
  /**
   * Disables the field: it cannot be focused or typed in, and a form
   * submits nothing for it.
   *
   * @default false
   */
  readonly disabled?: boolean | undefined;
  /** The name the text is submitted under in a form. Without one, a form submits nothing for the field. */
  readonly name?: string | undefined;
  /** Classes for layout only, on the root element: margin, width, grid placement. */
  readonly className?: string | undefined;
  /** The `id` of the input. When omitted, it has none. */
  readonly id?: string | undefined;
  /** A ref to the `<input>`, to move focus to it. */
  readonly ref?: Ref<HTMLInputElement> | undefined;
}

/** What is read of the input that the user types in. */
interface Typed {
  readonly value: string;
}

/** What is read of the press of a key in the input. */
interface KeyPress {
  readonly currentTarget: Typed;
  readonly key: string;
  readonly nativeEvent: { readonly isComposing: boolean };
}

/** Hands what is typed to `onSearch` on Enter, unless the Enter ends a word that an input method composes. */
function searches(
  onSearch: SearchFieldProps["onSearch"],
): (event: KeyPress) => void {
  return (event: KeyPress): void => {
    if (event.key === "Enter" && !event.nativeEvent.isComposing) {
      onSearch?.(event.currentTarget.value);
    }
  };
}

/** The spinner at the end of the field. */
function spinnerOf(className: string): ReactNode {
  return (
    <span className={className} data-part="spinner">
      <Spinner size="sm" />
    </span>
  );
}

/**
 * An input that searches or filters what stands beside it: a magnifying
 * glass, a fill with no border, and a spinner while the results are on
 * their way. It is as wide as its container, and as tall as a Button of
 * the same size. It is a native `<input type="search">`, in which the
 * browser may draw a button that empties it.
 */
function SearchField(props: SearchFieldProps): ReactNode {
  const { className, onValueChange, size } = props;
  const classNames = searchFieldRecipe({
    classNames: { root: className },
    size,
  });
  return (
    <div
      {...dataAttributesOf(props)}
      className={classNames.root}
      data-part="root"
    >
      <SearchIcon className={classNames.icon} data-part="icon" />
      <input
        aria-label={props.label}
        className={classNames.input}
        data-part="input"
        disabled={props.disabled}
        enterKeyHint="search"
        id={props.id}
        name={props.name}
        onChange={(event: { readonly currentTarget: Typed }) => {
          onValueChange(event.currentTarget.value);
        }}
        onKeyDown={searches(props.onSearch)}
        placeholder={props.placeholder}
        ref={props.ref}
        type="search"
        value={props.value}
      />
      {props.busy === true && spinnerOf(classNames.spinner)}
    </div>
  );
}

export { SearchField };
export type { SearchFieldProps };
