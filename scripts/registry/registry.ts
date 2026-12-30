/**
 * The modules of the site that name every component and every icon, as text: what
 * draws the cases of each, and the page of each, which its navigation
 * lists under the heading of its group. The site is bundled, so it cannot read the disk for
 * them as it runs: a script writes them from what is on disk, and
 * `pnpm check` compares them, so that adding a component leaves no list
 * to edit by hand.
 */

/** What starts each module: who wrote it, and how it is written again. */
const WRITTEN_BY = `// Written by \`pnpm registry --update\` from what is on disk, and compared by
// \`pnpm check\`. It is not edited by hand.`;

/** The words of `name`, a name in kebab-case: `icon-button` is `icon` and `button`. */
function wordsOf(name: string): readonly string[] {
  return name.split("-");
}

/** `word` with its first letter as a capital. */
function capitalized(word: string): string {
  return word.charAt(0).toUpperCase() + word.slice(1);
}

/** The name of a component as a component is named: `icon-button` is `IconButton`. */
function pascalCase(name: string): string {
  return wordsOf(name)
    .map((word: string) => capitalized(word))
    .join("");
}

/** `names` in the order that the linter asks of imports and of keys: by the code of each letter. */
function sorted(names: readonly string[]): readonly string[] {
  return names.toSorted();
}

/** `name` as the key of an object: in quotes when it is no identifier. */
function keyOf(name: string): string {
  return /^[a-z]+$/u.test(name) ? name : `"${name}"`;
}

/**
 * The module that holds what draws the cases of each of `components`,
 * by the component's name. Each is the name of a folder of the binding,
 * whose cases the site imports as `@cases/<name>/<name>.cases.tsx`, only
 * once a page draws one of them: so a page loads the cases of the
 * components it shows, and no other.
 */
function casesModule(components: readonly string[]): string {
  const loaders = sorted(components).map(
    (name: string) => `  ${keyOf(name)}: dynamic(async () => {
    const { cases } = await import("@cases/${name}/${name}.cases.tsx");
    return drawerOf(cases);
  }),`,
  );
  return `"use client";

${WRITTEN_BY}
import type { Drawer } from "@/cases/drawer.tsx";
import { drawerOf } from "@/cases/drawer.tsx";
import dynamic from "next/dynamic";

/**
 * What draws a case of each component of the React binding, by the
 * component's name: every folder of the binding that holds a
 * \`<name>.cases.tsx\`. The cases of a component are a module of their
 * own, which a page loads when it draws one of them.
 */
const DRAWERS: Readonly<Record<string, Drawer>> = {
${loaders.join("\n")}
};

export { DRAWERS };
`;
}

/** The components under one heading of the site's navigation, each by the name of its page. */
interface ComponentGroup {
  readonly components: readonly string[];
  readonly name: string;
}

/** The pages of `group`, as a group of the navigation holds them. */
function groupOf(group: ComponentGroup): string {
  const pages = group.components.map(
    (name: string) =>
      `      { Content: ${pascalCase(name)}, slug: "components/${name}" },`,
  );
  return `  {
    name: ${JSON.stringify(group.name)},
    pages: [
${pages.join("\n")}
    ],
  },`;
}

/**
 * The module that holds the page of each component, under the heading
 * of its group, in the order of `groups`: the names of the pages of
 * `docs/components`, as the site's navigation lists them.
 */
function pagesModule(groups: readonly ComponentGroup[]): string {
  const byImport = new Map(
    groups
      .flatMap((group: ComponentGroup) => group.components)
      .map((name: string) => [pascalCase(name), name] as const),
  );
  const imports = sorted([...byImport.keys()]).map(
    (imported: string) =>
      `import ${imported} from "@docs/components/${byImport.get(imported) ?? ""}.md";`,
  );
  return `${WRITTEN_BY}
import type { DocGroup } from "@/docs/doc-page.ts";

${imports.join("\n")}

/**
 * The pages of the components, each group under its heading, in the
 * order that \`components-order.ts\` gives them.
 */
const COMPONENT_GROUPS: readonly DocGroup[] = [
${groups.map((group: ComponentGroup) => groupOf(group)).join("\n")}
];

export { COMPONENT_GROUPS };
`;
}

/**
 * What is wrong with `order`, the names that the groups of the site list
 * by hand, one group after another, beside `held`, the names that the
 * disk holds, each of a page of a component or of an icon, as `kind`
 * says: each is named once, and each name is one of them. None when the
 * two agree.
 */
function orderProblems(
  order: readonly string[],
  held: readonly string[],
  kind: "icon" | "page",
): readonly string[] {
  return [
    ...held
      .filter((name: string) => !order.includes(name))
      .map((name: string) => `the ${kind} ${name} is not in the order`),
    ...order
      .filter((name: string) => !held.includes(name))
      .map((name: string) => `the order names ${name}, which has no ${kind}`),
    ...order
      .filter((name: string, at: number) => order.indexOf(name) !== at)
      .map((name: string) => `the order names ${name} twice`),
  ];
}

/**
 * The module that holds each of `icons`, after the name of its module, for
 * the page that shows them all.
 */
function iconsModule(icons: readonly string[]): string {
  const names = sorted(icons);
  const imports = new Map([
    ["ReactNode", 'import type { ReactNode } from "react";'],
    [
      "IconProps",
      `import type { IconProps } from "@lynstack/gom-react/icons/${names[0] ?? ""}";`,
    ],
    ...names.map((name: string): readonly [string, string] => {
      const component = `${pascalCase(name)}Icon`;
      return [
        component,
        `import { ${component} } from "@lynstack/gom-react/icons/${name}";`,
      ];
    }),
  ]);
  const lines = sorted([...imports.keys()]).map(
    (imported: string) => imports.get(imported) ?? "",
  );
  const entries = names.map(
    (name: string) => `  ["${name}", ${pascalCase(name)}Icon],`,
  );
  return `${WRITTEN_BY}
${lines.join("\n")}

/** Each icon of the React binding, after the name of its module, in the order of the alphabet. */
const ICONS: readonly (readonly [string, (props: IconProps) => ReactNode])[] = [
${entries.join("\n")}
];

export { ICONS };
`;
}

export { casesModule, iconsModule, orderProblems, pagesModule };
export type { ComponentGroup };
