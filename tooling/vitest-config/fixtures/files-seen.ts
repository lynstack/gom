const KEY = "gomFixtureFilesSeen";

/**
 * How many fixture files have run in this global scope, this one included:
 * more than one only where files share it.
 */
function filesSeen(): number {
  const before: unknown = Reflect.get(globalThis, KEY);
  const seen = (typeof before === "number" ? before : 0) + 1;
  Reflect.set(globalThis, KEY, seen);
  return seen;
}

export { filesSeen };
