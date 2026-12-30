/** Options under a heading, as what draws a list of options holds them. */
interface GroupOf<Option> {
  readonly options: readonly Option[];
}

/** Whether `entry` of a list of options is a group of them, and not an option. */
function isGroup<Option extends object, Group extends GroupOf<Option>>(
  entry: Group | Option,
): entry is Group {
  return "options" in entry;
}

/** Every option of `entries`, those of each group among them, in the order they are shown. */
function optionsIn<Option extends object>(
  entries: readonly (GroupOf<Option> | Option)[],
): readonly Option[] {
  return entries.flatMap((entry: GroupOf<Option> | Option) =>
    isGroup<Option, GroupOf<Option>>(entry) ? entry.options : [entry],
  );
}

export { isGroup, optionsIn };
export type { GroupOf };
