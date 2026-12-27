/**
 * One prop of a component as its playground offers it: a control that
 * sets it, read from the component's own source, where the docs read
 * the table of its props.
 */
interface Control {
  /**
   * What sets it: one of a few words, a prop that is on or off, or
   * text.
   */
  readonly kind: "choice" | "flag" | "text";
  readonly name: string;
  /** The words that a choice may be, in the order its type writes them: none for another kind. */
  readonly options: readonly string[];
  /** What the prop is when a caller leaves it out, as its doc's `@default` says: nothing when the doc has none. */
  readonly whenLeftOut: string | undefined;
}

/** What a playground is handed by the page: the controls that the source of its component gives. */
interface PlaygroundProps {
  readonly controls: readonly Control[];
}

/** The value of each prop that a playground sets, by the prop's name. */
type Values = Readonly<Record<string, boolean | string>>;

/** Sets the prop `name` of a playground to `value`. */
type Change = (name: string, value: boolean | string) => void;

/**
 * Whether `values` gives each prop of `like` a value of its kind, and
 * each choice among them one of the words that its control offers: the
 * values are then what `like` is.
 */
function fits<Shown extends Values>(
  values: Values,
  like: Shown,
  controls: readonly Control[],
): values is Shown {
  return Object.keys(like).every((name: string) => {
    const options =
      controls.find((control: Control) => control.name === name)?.options ?? [];
    const value = values[name];
    return (
      typeof value === typeof like[name] &&
      (options.length === 0 || options.some((one: string) => one === value))
    );
  });
}

export { fits };
export type { Change, Control, PlaygroundProps, Values };
