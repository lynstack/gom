/**
 * Where the repository keeps what belongs to one component, each as a
 * path from the root with forward slashes: a folder for each component
 * in the core and in the binding, and a page in the docs. A script, the
 * site and the lists they write all read the layout here, so that it is
 * stated once.
 */

/** The sources of the core, which hold the recipes. */
const CORE = "packages/core/src";

/** The sources of the React binding, which hold the components, their cases and their examples. */
const BINDING = "packages/react/src";

/** The icons of the React binding: a module for each, named for its icon. */
const ICONS = `${BINDING}/icons`;

/** The pages of the components: one for each. */
const COMPONENT_PAGES = "docs/components";

/** The module that holds the recipe of the component `name`, `button`. */
function recipeFileOf(name: string): string {
  return `${CORE}/${name}/${name}.ts`;
}

/** The module that holds the component `name`. */
function componentFileOf(name: string): string {
  return `${BINDING}/${name}/${name}.tsx`;
}

/**
 * The modules that can hand on the component `name` to an app, the first
 * that exists being the one that does: its entry, or its own file when
 * it has none.
 */
function entryFilesOf(name: string): readonly string[] {
  return [`${BINDING}/${name}/${name}.entry.ts`, componentFileOf(name)];
}

/** The module that holds the cases of the component `name`. */
function casesFileOf(name: string): string {
  return `${BINDING}/${name}/${name}.cases.tsx`;
}

/** The folder of the examples of the component `name`. */
function examplesFolderOf(name: string): string {
  return `${BINDING}/${name}/examples`;
}

/** The file of the example `example` of the component `name`: `sizes` of `button`. */
function exampleFileOf(name: string, example: string): string {
  return `${examplesFolderOf(name)}/${example}.tsx`;
}

/** The module `module`, with no JSX, that the examples of the component `name` import: `words` of `data-table`. */
function exampleModuleFileOf(name: string, module: string): string {
  return `${examplesFolderOf(name)}/${module}.ts`;
}

/** The module of the icon `name`, `chevron-down`. */
function iconFileOf(name: string): string {
  return `${ICONS}/${name}.tsx`;
}

/** The page of the component `name` in the docs. */
function pageFileOf(name: string): string {
  return `${COMPONENT_PAGES}/${name}.md`;
}

/**
 * The files that the built module `built` of a package can be built
 * from, `./dist/button/button.entry.js` as its `exports` names it, each
 * by its path from the package: the build writes a module of `src` at
 * the same place in `dist`.
 */
function sourceFilesOf(built: string): readonly string[] {
  const module = built.replace(/^\.\/dist\//u, "").replace(/\.js$/u, "");
  return [`src/${module}.ts`, `src/${module}.tsx`];
}

export {
  BINDING,
  COMPONENT_PAGES,
  CORE,
  ICONS,
  casesFileOf,
  componentFileOf,
  entryFilesOf,
  exampleFileOf,
  exampleModuleFileOf,
  examplesFolderOf,
  iconFileOf,
  pageFileOf,
  recipeFileOf,
  sourceFilesOf,
};
