/**
 * Whether Tailwind composes two classes that declare one property, so
 * that the stylesheet's order between them changes nothing.
 */

/** A class that sets a property: the name it declares it by, and all that it declares. */
interface Setter {
  readonly className: string;
  readonly declared: ReadonlyMap<string, string>;
  readonly name: string;
}

/** A value that reads one of Tailwind's own properties, which its utilities compose through. */
const READS_OWN = /var\(--tw-/u;

/** A value that is one of Tailwind's own properties, with what stands in when no class sets it. */
const READS_FIRST = /^var\((?<read>--tw-[\w-]+),/u;

/**
 * Whether `value`, which another class declares for the property of
 * `setter`, reads a property of Tailwind's own that `setter` sets, to the
 * value that `setter` declares itself. So `transition-colors`, whose
 * duration is `var(--tw-duration, …)`, and `duration-150`, which sets
 * `--tw-duration` and the duration to `150ms`, give 150 ms whichever wins.
 */
function isSettledBy(value: string, setter: Setter): boolean {
  const read = READS_FIRST.exec(value)?.groups?.["read"];
  const given = read === undefined ? undefined : setter.declared.get(read);
  const own = setter.declared.get(setter.name);
  return given !== undefined && (own === given || own === `var(${read})`);
}

/**
 * Whether Tailwind composes two classes that declare one property, so
 * that either may win: both declare it with one value that reads
 * Tailwind's own properties, of which each sets its own, as `shadow-md`
 * and `ring-2` do for `box-shadow`, and `translate-x-2` and
 * `translate-y-1` for `translate`; or one reads the property that the
 * other sets (`isSettledBy`). Two that set one of Tailwind's own
 * properties to two values, as `shadow-md` and `shadow-lg` do, still
 * conflict on it.
 */
function composes(one: Setter, other: Setter): boolean {
  if (one.name !== other.name) {
    return false;
  }
  const first = one.declared.get(one.name) ?? "";
  const second = other.declared.get(other.name) ?? "";
  return (
    (first === second && READS_OWN.test(first)) ||
    isSettledBy(first, other) ||
    isSettledBy(second, one)
  );
}

export { composes };
export type { Setter };
