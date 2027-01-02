/**
 * The ids of a field, the frame of label, description and error around
 * a control or a group of them: each is made from the id of what it
 * names or describes, so that the two always agree.
 */
import type { ReactNode } from "react";
import { useId } from "react";

/**
 * The id of a control, or of a group of them: the one the app gave, or
 * one that React makes when it gave none. The ids of the words around
 * it are made from it either way.
 */
function useControlId(given: string | undefined): string {
  const made = useId();
  return given ?? made;
}

/** The id of the label of the group `id`, which a `<label>` cannot name. */
function labelId(id: string): string {
  return `${id}-label`;
}

/** The id of the description of the control `id`. */
function descriptionId(id: string): string {
  return `${id}-description`;
}

/** The id of the error of the control `id`. */
function errorId(id: string): string {
  return `${id}-error`;
}

/** The id of the prefix of the control `id`, which stands before what is typed. */
function prefixId(id: string): string {
  return `${id}-prefix`;
}

/** The id of the suffix of the control `id`, which stands after what is typed. */
function suffixId(id: string): string {
  return `${id}-suffix`;
}

/**
 * The ids of what describes the control `id`, in the order they are
 * read: its description, then its error. Nothing when it has neither,
 * which is what React draws nothing for.
 */
function describedBy(
  id: string,
  description: ReactNode,
  error: ReactNode,
): string | undefined {
  const described = Boolean(description);
  const invalid = Boolean(error);
  const ids = [
    described ? descriptionId(id) : "",
    invalid ? errorId(id) : "",
  ].filter((one: string) => one !== "");
  return ids.length === 0 ? undefined : ids.join(" ");
}

/**
 * The ids of `lists`, each a list of ids or nothing, as one list, in
 * their order: what describes a choice of a group, its own description,
 * then what describes the group. Nothing when every one is nothing.
 */
function joinedIds(
  ...lists: readonly (string | undefined)[]
): string | undefined {
  const ids = lists.filter((list: string | undefined) => list !== undefined);
  return ids.length === 0 ? undefined : ids.join(" ");
}

export {
  describedBy,
  descriptionId,
  errorId,
  joinedIds,
  labelId,
  prefixId,
  suffixId,
  useControlId,
};
