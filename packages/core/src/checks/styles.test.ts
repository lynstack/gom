import { describe, expect, it } from "vitest";
import { readText } from "@gom/vitest-config/files";

import { wrongKeyframes } from "./motion-checks.ts";

const stylesheet = readText("packages/core/styles.css");

/** The name of each keyframes that the stylesheet writes. */
const keyframes = stylesheet.match(/(?<=@keyframes\s+)[\w-]+/gu) ?? [];

/** The keyframes that each animation of the stylesheet names: the first word of its value. */
const animated = stylesheet.match(/(?<=--animate-[\w-]+\s*:\s*)[\w-]+/gu) ?? [];

/** The name of each animation of the stylesheet that runs without end. */
const endless =
  stylesheet.match(/--animate-[\w-]+(?=\s*:[^;]*\binfinite\b)/gu) ?? [];

/** The name of each animation of the stylesheet. */
const animations = stylesheet.match(/--animate-[\w-]+(?=\s*:)/gu) ?? [];

/** The order of two names in English. */
function byName(one: string, other: string): number {
  return one.localeCompare(other, "en");
}

describe("the stylesheet", () => {
  it("animates only a transform or an opacity in its keyframes, and the height of an accordion", () => {
    expect(wrongKeyframes(stylesheet)).toStrictEqual([]);
  });

  it("has the keyframes of what appears and leaves, a dialog, a sheet and the scrim behind either, of what an accordion opens, and of what shows work in flight, a spinner, a skeleton and the line of a data table", () => {
    expect(keyframes).toStrictEqual([
      "gom-dialog-in",
      "gom-dialog-out",
      "gom-scrim-in",
      "gom-scrim-out",
      "gom-sheet-in",
      "gom-sheet-out",
      "gom-accordion-in",
      "gom-accordion-out",
      "gom-spinner-turn",
      "gom-skeleton-pulse",
      "gom-data-table-busy",
    ]);
  });

  it("lets only the turn of a spinner, the pulse of a skeleton and the line of a data table that waits run without end", () => {
    expect(endless).toStrictEqual([
      "--animate-spinner",
      "--animate-skeleton",
      "--animate-data-table-busy",
    ]);
  });

  it("names in each animation a keyframes that it writes, and uses each", () => {
    expect([...new Set(animated)].toSorted(byName)).toStrictEqual(
      keyframes.toSorted(byName),
    );
  });
});

/** The page that tells an app what the stylesheet sets for all of it, on one line. */
const installation = readText("docs/start/installation.md").replaceAll(
  /\s+/gu,
  " ",
);

const ROOT_FONT_PX = 16;

/** The stylesheet without its comments, which may hold a brace. */
const rules = stylesheet.replaceAll(/\/\*[\s\S]*?\*\//gu, "");

/** How many blocks are open where `text` ends. */
function depthAfter(text: string): number {
  return text.split("{").length - text.split("}").length;
}

/** The px of each corner that `css` gives a length in rem, by its name, as `md`. */
function cornersIn(css: string): ReadonlyMap<string, number> {
  const found = new Map<string, number>();
  for (const match of css.matchAll(
    /--radius-(?<name>\w+):\s*(?<rem>[\d.]+)rem/gu,
  )) {
    const { name = "", rem = "" } = match.groups ?? {};
    found.set(name, Number(rem) * ROOT_FONT_PX);
  }
  return found;
}

/** The px of each corner that the stylesheet computes from `--radius`, by its name. */
function cornersOfGom(): ReadonlyMap<string, number> {
  const base = Number(
    /--radius:\s*(?<rem>[\d.]+)rem/u.exec(rules)?.groups?.["rem"],
  );
  const found = new Map<string, number>();
  for (const match of rules.matchAll(
    /--radius-(?<name>\w+):\s*(?:calc\(var\(--radius\) \* (?<times>[\d.]+)\)|var\(--radius\))/gu,
  )) {
    const { name = "", times = "1" } = match.groups ?? {};
    found.set(name, Math.round(base * Number(times) * ROOT_FONT_PX));
  }
  return found;
}

describe("what the stylesheet sets for the whole app, as Installation states it", () => {
  it("ends every animation and transition for a person who asks for less motion, in no layer", () => {
    const at = rules.indexOf("@media (prefers-reduced-motion: reduce)");
    const rule = rules.slice(at).replaceAll(/\s+/gu, " ");

    expect(depthAfter(rules.slice(0, at))).toBe(0);
    expect(rule).toBe(
      "@media (prefers-reduced-motion: reduce) { *, ::before, ::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; } } ",
    );
    expect(installation).toContain(
      "`animation-duration: 0.01ms`, `animation-iteration-count: 1` and `transition-duration: 0.01ms`, each with `!important`, on `*`, `::before` and `::after`, in no layer",
    );
  });

  it("switches the dark variant to the class, and says which scheme the browser draws in", () => {
    expect(rules).toContain("@custom-variant dark (&:where(.dark, .dark *));");
    expect(rules.replaceAll(/\s+/gu, " ")).toContain(
      ":root { color-scheme: light; --radius: 0.625rem; --shadow-near: color-mix(in oklab, var(--foreground) 8%, transparent); --shadow-far: color-mix(in oklab, var(--foreground) 12%, transparent); --z-overlay: 50; --z-toast: 60; } .dark { color-scheme: dark; --shadow-near: oklch(0 0 0 / 30%); --shadow-far: oklch(0 0 0 / 40%); }",
    );
    expect(installation).toContain(
      "`@custom-variant dark (&:where(.dark, .dark *))`",
    );
    expect(installation).toContain("`--radius` is `0.625rem` on `:root`");
  });

  it("sets the layer of the overlays and that of the toasts, as the page gives them", () => {
    expect(installation).toContain("`--z-overlay` (50)");
    expect(installation).toContain("`--z-toast` (60)");
  });

  it("has one shadow for each height, as the page names them: straight down, with a blur of twice its fall, over a thin one at the edge", () => {
    const shadows: unknown[] = [];
    for (const { groups } of rules.matchAll(
      /--shadow-(?<name>\w+): 0 1px 2px var\(--shadow-near\), 0 (?<fall>\d+)px (?<blur>\d+)px var\(--shadow-far\);/gu,
    )) {
      shadows.push({ ...groups });
    }

    expect(shadows).toStrictEqual([
      { blur: "8", fall: "4", name: "raised" },
      { blur: "24", fall: "12", name: "float" },
      { blur: "48", fall: "24", name: "modal" },
    ]);
    expect(installation).toContain(
      "`shadow-raised`, `shadow-float` and `shadow-modal`",
    );
  });

  it("colors the page in the base layer, and starts the typeface with Be Vietnam Pro", () => {
    expect(rules.replaceAll(/\s+/gu, " ")).toContain(
      "@layer base { body { background-color: var(--background); color: var(--foreground); } }",
    );
    expect(rules).toContain('--font-sans: "Be Vietnam Pro", ');
  });

  it("has each corner that the page lists beside Tailwind's", () => {
    const tailwind = cornersIn(readText("node_modules/tailwindcss/theme.css"));
    const listed = [...cornersOfGom()].map(
      ([name, px]: readonly [string, number]) =>
        `| \`rounded-${name}\` | ${tailwind.get(name)} px | ${px} px |`,
    );

    expect(listed).toHaveLength(8);
    expect(
      listed.filter((row: string) => !installation.includes(row)),
    ).toStrictEqual([]);
  });

  it("has the animations and the keyframes that the page counts and names", () => {
    const named = keyframes.map((name: string) => `\`${name}\``);

    expect(animations).toHaveLength(23);
    expect(installation).toContain("Twenty-three `--animate-*` values");
    expect(
      named.filter((name: string) => !installation.includes(name)),
    ).toStrictEqual([]);
  });
});
