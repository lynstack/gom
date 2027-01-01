# Coding agents

A coding agent that writes your app reads the docs of the version you
have installed: they are in the package, with a skill that holds the
rules and names every component.

Add this to `AGENTS.md` at the root of your repository, which most
coding agents read:

```md
The controls of this app come from `@lynstack/gom-react`. Before you
write or change a screen, read
`node_modules/@lynstack/gom-react/skills/gom/SKILL.md`, then the page of
each component you use.
```

- If your repository has a `CLAUDE.md`, Claude Code reads that file and
  not `AGENTS.md`. Add a line to it that says `@AGENTS.md`, and it reads
  both.
- In a monorepo, put it in an `AGENTS.md` in the folder of the app that
  installs the package: the path starts there.

With pnpm 12, an agent can also find the skill by itself. The install
lists the package as awaiting approval for its `skills`, and until you
answer, it links nothing and still succeeds. Approve it, and pnpm links
the skill into the folders your agents read, such as `.claude/skills`
([Agent skills](https://pnpm.io/agent-skills)):

```sh
pnpm approve @lynstack/gom-react
```

## What the package holds

| Path                  | Holds                                                                                                      |
| --------------------- | ---------------------------------------------------------------------------------------------------------- |
| `skills/gom/SKILL.md` | The rules below, every component with what it is for and its names, and every guide                        |
| `dist/docs`           | The page of each component, the guides and the foundations, as Markdown: `dist/docs/components/button.md`  |
| `dist/**/*.d.ts`      | The types. Every prop has a comment that says what it does, its unit, and what happens when it is left out |
| `CHANGELOG.md`        | What changed in each version, and what an app changes when it updates                                      |

Nothing there reaches your app's bundle or its stylesheet.

## The rules

What an agent gets wrong most easily, because other libraries differ. The
skill and `llms.txt` hold this same list.

- Import each component from its own path, such as
  `@lynstack/gom-react/button`. The package has no root entry.
- Look for a component before you build a control by hand, and read its
  page before you use it. Do not guess a prop from another library.
- In Next.js, start a file that passes a function to a component, such as
  `onClick` or `onValueChange`, with `"use client"`.
- Pass every text as a prop, in the language of the app. The components
  hold no words, so the types require a label where a screen reader needs
  one.
- Use `className` for layout only: a margin, a width, a place in a grid.
  To change a color, a height or a padding, pass `variant`, `size` or
  another prop. Nothing merges classes, so a class that competes with the
  component's own may lose.
- A callback receives the value and not an event: `onValueChange(value)`,
  `onCheckedChange(checked)`, `onOpenChange(open)`. Only `onClick` and
  `onEscapeKeyDown` receive the browser's event.
- While a request is on its way, pass `busy` and not `disabled`, so that
  the button keeps its focus. Say in its text that it is working, since
  `busy` changes no text and shows no spinner.
- Color your own elements with the tokens, such as `bg-card`,
  `text-muted-foreground` and `border-border`. They follow the theme and
  dark mode, so write no raw color and no `dark:` color.
- For a link that looks like a button, put `buttonRecipe` on your own
  `<a>` or on your router's link. No component takes `asChild` or `as`.
- Mount one `Toaster` in the layout, and call `toast()` from a handler.

## On the web

For an agent that reads the site, which shows the latest stable version:

- [`llms.txt`](https://lynstack.github.io/gom/llms.txt) holds the rules,
  then every page with what it says first.
- Each page is also plain Markdown, at its address with no theme and with
  `.md`: `https://lynstack.github.io/gom/docs/components/button.md`. The
  page you see names it in a `<link rel="alternate">`, and **Copy page as
  Markdown** copies it.
- The Markdown of a component is its guide. Its spec, which only matters
  to who changes the component, is beside it, at `button.spec.md`.

## Check what it wrote

The types refuse an unknown variant and a control with no label, so run
your type check first. Then look for what they cannot see:

- A `className` that sets a color, a height or a padding of a component
  ([Styling](../guides/styling.md#classname-is-for-layout)).
- A raw color, such as `bg-white` or `text-gray-500`, on your own
  elements ([Styling](../guides/styling.md#your-own-elements)).
- A control built by hand, such as a `<select>`, where there is a
  component.
- A failed request that leaves a button `busy`
  ([Patterns](../guides/patterns.md)).
