# Styling

The components are styled by their recipes. You place them with
`className`, and when you need a different element or a part the
component does not expose, you use the recipe itself.

```tsx
import { buttonRecipe } from "@lynstack/gom-react/button";

export function DocsLink() {
  return (
    <a className={buttonRecipe({ variant: "primary" })} href="/docs">
      Read the docs
    </a>
  );
}
```

## `className` is for layout

Every component takes `className`. Use it for what the component leaves
to you: margin, width, `flex-1`, a place in a grid.

```tsx
import { Button } from "@lynstack/gom-react/button";
import { TextField } from "@lynstack/gom-react/text-field";

export function Search() {
  return (
    <form className="flex items-end gap-2">
      <TextField className="flex-1" label="Search" name="q" type="search" />
      <Button className="shrink-0" type="submit">
        Search
      </Button>
    </form>
  );
}
```

Do not use it to change what the component already sets, such as its
color, padding, height or radius. The library does not use
tailwind-merge, so nothing removes the component's own class when you
add a competing one: both are in the stylesheet, and which one wins
depends on their order there, not on the order in `className`. A class
that seems to work today can stop working after an upgrade.

When you need a different look:

- **A variant or a size**: pass the prop (`variant`, `size`, `padding`).
- **A color, the radius or the font for the whole app**:
  [Theming](theming.md).
- **Something a prop does not offer**: build it from the recipe, below,
  or [open an issue](https://github.com/lynstack/gom/issues) for a new
  option.

## Recipes

A recipe is a function from a component's variants to its class names.
Each component's recipe is exported beside it, from the same path, and
it runs anywhere, a server component included.

A component of one element has a recipe that returns a string:

```ts
import { buttonRecipe } from "@lynstack/gom-react/button";

buttonRecipe({ size: "lg", variant: "primary" });
// "inline-flex cursor-pointer items-center …"
```

A component with parts has a recipe that returns one string for each
part, under the names [Ark UI](https://ark-ui.com/docs) uses (`root`,
`trigger`, `content`, …). The component's page lists them under
Anatomy.

```ts
import { tabsRecipe } from "@lynstack/gom-react/tabs";

const classNames = tabsRecipe({ orientation: "vertical" });
// classNames.root, classNames.list, classNames.trigger, …
```

To add layout classes of your own, pass `className`, or `classNames`
with one entry for each part:

```ts
import { buttonRecipe } from "@lynstack/gom-react/button";
import { tabsRecipe } from "@lynstack/gom-react/tabs";

buttonRecipe({ className: "w-full", variant: "primary" });
tabsRecipe({ classNames: { root: "max-w-xl" } });
```

### A link that looks like a button

`Button` renders a `<button>`. For navigation, put `buttonRecipe` on
your own `<a>`, as at the top of this page, or on your router's link
component, through its `className`. The recipe shows the element as
disabled when it has `aria-disabled="true"`.

### On Ark UI's parts

When a component does not offer what you need from the underlying Ark UI
component, use Ark UI's parts with the recipe. Here, tabs that mount a
panel only when it is first shown (`lazyMount`):

```tsx
"use client";

import { Tabs } from "@ark-ui/react/tabs";
import { tabsRecipe } from "@lynstack/gom-react/tabs";

const classNames = tabsRecipe();

export function LazyTabs() {
  return (
    <Tabs.Root className={classNames.root} defaultValue="usage" lazyMount>
      <Tabs.List aria-label="Reports" className={classNames.list}>
        <Tabs.Trigger className={classNames.trigger} value="usage">
          Usage
          <span className={classNames.indicator} />
        </Tabs.Trigger>
        <Tabs.Trigger className={classNames.trigger} value="billing">
          Billing
          <span className={classNames.indicator} />
        </Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content className={classNames.content} value="usage">
        Usage this month.
      </Tabs.Content>
      <Tabs.Content className={classNames.content} value="billing">
        Invoices.
      </Tabs.Content>
    </Tabs.Root>
  );
}
```

Your app then depends on Ark UI directly:

- Install `@ark-ui/react` in the range the library uses, `^5.40.3`, so
  that your package manager keeps one copy.
- A recipe styles a part by the attributes the component sets on it,
  such as `aria-selected`, `data-state` and `disabled`. The comment
  above each recipe in the
  [source](https://github.com/lynstack/gom/tree/main/packages/core/src)
  says which. Read it, and the component's own source, before you build
  on a recipe: the classes are the component's, and they expect its
  structure.
- The behavior the component adds on top of Ark UI (focus management,
  announcements, the names it requires) is not in the recipe.

## Your own elements

The tokens are Tailwind colors in your app: `bg-card`,
`text-muted-foreground`, `border-border`, `outline-ring`. An element
built with them follows the theme and
[dark mode](dark-mode.md) with no `dark:` class.

```tsx
<section className="rounded-2xl border border-border bg-card p-4">
  <p className="text-sm text-muted-foreground">Last saved 2 minutes ago</p>
</section>
```

A tint is an opacity of a token (`bg-primary/10`), not a new color.

## Limitations

- No `asChild` or `as` prop: a component renders its own element. Use
  the recipe for another element.
- No `unstyled` mode, and no way to replace a component's class names.
- Tailwind's `prefix()` is not supported
  ([Installation](../start/installation.md#what-the-stylesheet-sets)).
