# Architecture

Gốm is a design system: one set of tokens, themes, recipes and
components, so that every app that installs it looks and behaves as one
family, and a fix made once reaches all of them.

## One design system

Apps of one family need the same controls: a button, a field, a menu, a
dialog. Built in each app, they drift apart: each app picks its own sizes,
corners, tokens and names, and a fix or an accessibility rule learned in
one never reaches another. So there is one design system, in a
repository of its own, which every app installs.

- Type, shape, sizes, motion and behavior are the same in every app. A
  product keeps its colors, as a theme, and its own components.
- An app installs the components. It does not copy them: copies drift.
- A change to a shared component is a release, and reaches every app.

## Terms

- **Token**: a named value of the design: a color, a size, a corner, a
  duration. In CSS it is a custom property that Tailwind turns into
  utilities (`--color-card` gives `bg-card`).
- **Scheme**: light or dark.
- **Theme**: one product's colors: a value for each color token in each
  scheme. `teal`, `jade` and `violet` are the library's.
- **Recipe**: a function from a component's variants to its class names,
  written with `cva` or `sva` of `@lynstack/class-recipe`.
- **Binding**: the components for one framework: Ark UI's parts for that
  framework, wearing the recipes.
- **Control**: a component that a person operates, such as a button, a
  field or a switch. A card or a badge only shows.
- **Case**: one named state of a component, drawn with fixed props, such
  as `button/primary-busy`.
- **Host**: the app that installs the library. Its Tailwind builds the
  stylesheet, it loads the fonts, and it owns every word.
- **Example**: a case that shows how an app uses a component, in a file
  of its own, which the component's page shows running above its code.
- **Site**: the app in this repository that draws the docs and every
  case, on a server first, as an app on Next.js does.

## The layers

Each layer uses only what is below it.

```text
apps        each app that installs it  words, fonts, a product's own tokens and components
bindings    @lynstack/gom-react     components: Ark UI parts wearing recipes
            @lynstack/gom-solid     later, on @ark-ui/solid
recipes     @lynstack/gom-core      variants to class names; utilities on the plain DOM
themes      @lynstack/gom-core      one file per theme: each color token, in both schemes
tokens      @lynstack/gom-core      names, sizes, corners, motion, type
```

Logic that is not Ark UI's (announcing a status, taking a dropped file,
giving focus somewhere sensible) lives in the core as plain TypeScript on
the DOM. A binding only adapts it to its framework's lifecycle. So a
second framework repeats the wiring of the parts, and nothing else.

The components are for React today, and a Solid app must be able to use
the same design system later, not a second one. Two things allow it: Ark UI
has the same parts, under the same names, for React and for Solid, and a
recipe is a plain function that returns class names, which no framework
owns. What keeps the bindings one design system, and not two that
drift, is shared and checked: the recipes are the same functions, and
the tests that drive the site are the same files, which each binding
must pass.

## The packages

| Folder           | Package               | Holds                                                                                                                                    |
| ---------------- | --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `packages/core`  | `@lynstack/gom-core`  | The tokens' stylesheet, the themes, the recipes and the DOM utilities.                                                                   |
| `packages/react` | `@lynstack/gom-react` | The components for React. It exports the core's recipes and stylesheet again, so an app installs and imports one package.                |
| `packages/solid` | `@lynstack/gom-solid` | Later: the same components for Solid.                                                                                                    |
| `apps/site`      | private               | The docs, and every component in every case, theme and scheme: what a person reads, and what the accessibility and contract tests drive. |

A package has one subpath per component (`@lynstack/gom-react/button`) and
no root export. A product's own pieces stay in the product: a player
bar, a waveform, an editor.

## From a prop to a pixel

1. The host's stylesheet imports the library's stylesheet and one theme.
   The library's stylesheet names its own files with `@source`, so the
   host's Tailwind writes every utility the components use, once.
2. A component passes its variants to its recipe, which returns class
   names. Nothing computes a style at run time.
3. A class reads a token. A token has a value for light on `:root` and
   one for dark on `.dark`, as in shadcn/ui, and the host sets that class
   ([Color](foundations/color.md#the-scheme)).

The library ships no compiled CSS. Compiled, there would be two builds,
each utility would be written twice, and the order of the layers would
have to be kept right in every host. So a host builds with Tailwind 4,
and the library's built files keep each class name whole, as a string
that Tailwind can find.

Nothing merges classes at run time either: no tailwind-merge, and no
runtime style library. Merging costs bytes, and time on every render,
and hides a conflict that a test would have shown. Every recipe is free
of conflicts instead, and is in the conflict test
([Classes](conventions.md#classes)).

## Props or parts

An app mostly wants a control whole: `<Switch checked={on} label="…" />`.
Now and then it wants to go deeper, and build from parts and hooks as
Ark UI offers them. Giving every component both forms would double what
is specified, drawn, tested and repeated for a second framework. The
parts and the hooks would carry Ark UI's own types into every app, so
that its next major version breaks them. And a coding agent guesses when
two ways look alike. So each component has one form, chosen by what it
is, and its page says which.

- **Props**, for a control that is one thing: a button, a switch. The
  app passes values and words, and composes nothing.
- **Parts**, for what holds the app's own content: a dialog, a sheet, a
  menu. A few parts, each wearing its recipe, with the library's own
  names and types.

What follows from it:

- To go deeper than a component allows, an app takes its recipe, which
  is exported beside it, and puts the classes on its own elements, or on
  Ark UI's parts. That app then depends on Ark UI itself, by its own
  choice.
- No hook is exported. An app drives a component by its props: `checked`
  with `onCheckedChange`, `open` with `onOpenChange`.
- A component that needs both forms is a design change, asked first.

## For the agents that use it

Much of the code that calls a component library is now written by a
coding agent. The interface a person sees comes first, and the interface an agent writes
against is designed with the same care:
[For the agents that use it](development.md#for-the-agents-that-use-it).

## Principles

They hold everywhere. A change that needs to break one is a change of the
design, agreed on first. Each names what keeps it today. What is planned
to keep it better, and is not built yet, is listed once:
[Planned](development.md#planned).

| Principle                                                                                                                   | Kept by                                                                                                                                                                          |
| --------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Each layer uses only what is below it, and the core imports no framework                                                    | The core's `package.json`, which lists no framework                                                                                                                              |
| A color in a component is a token, and no component writes `dark:`                                                          | The sources' test of the core, which reads every package (`sources.test.ts`)                                                                                                     |
| Every color token has a value in both schemes of every theme, at the contrast [Color](foundations/color.md#contrast) states | The themes' test over the token pairs, which reads any theme file (`themes.test.ts`)                                                                                             |
| Each CSS property of an element is set in one place                                                                         | The recipes' test, which reads every recipe on disk (`recipes.test.ts`)                                                                                                          |
| A component holds no words                                                                                                  | The lint rule `react/jsx-no-literals` on the components, which only cases and tests are spared                                                                                   |
| An app loads only the components it imports                                                                                 | `exports` with one entry for each subpath and no root entry                                                                                                                      |
| A public type changes only in a diff that someone read                                                                      | `api/<package>.d.ts`, which holds each entry with the modules of its package that it takes from, which only `pnpm api --update` writes and `pnpm check` compares (`scripts/api`) |
| A major version of Ark UI stays inside the library                                                                          | `pnpm api`, which fails for a public type taken from Ark UI (`scripts/api`), and Ark UI as a dependency of the binding, which no app installs                                    |
| Every component is drawn in every case, theme and scheme, and each drawing is checked                                       | The cases, with the accessibility and contract tests that drive them on the site                                                                                                 |
| The bindings look and behave alike                                                                                          | The tests written against the site's DOM (`apps/site/browser`), which each binding must pass                                                                                     |
| There is one way to do each thing, and a mistake fails to compile                                                           | The types, and the spec of each component, which names its one form                                                                                                              |
| A test passes or fails for what it tests, on any machine and in any order                                                   | The presets of `tooling/vitest-config`, each guard proven by a test that trips it ([Tests](development.md#tests))                                                                |
| A link in the docs points at what exists, and the docs stay true for a reader who has no agent                              | `scripts/docs`, run by `pnpm check`                                                                                                                                              |
