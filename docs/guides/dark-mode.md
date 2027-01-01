# Dark mode

Every color token has a value for light and a value for dark mode. Your
app picks the color scheme by setting one class, `dark`, on `<html>`.
The components need nothing else: none of them uses a `dark:` class.

```html
<html class="dark"></html>
```

## How it works

- A theme sets each variable twice: on `:root` for light, and on `.dark`
  for dark ([Theming](theming.md)).
- The library's stylesheet sets `color-scheme` to match, so the
  browser's own scrollbars, date pickers and form controls follow.
- It also makes Tailwind's `dark:` variant follow the `dark` class, not
  the system setting, so your own `dark:` classes stay in step with the
  components.

Set the class on `<html>`, not on a part of the page. Dialogs, menus,
popovers, tooltips and toasts render in a portal at the end of `<body>`,
outside any element further down that carries the class.

## Set it before the first paint

A page that sets the class after React has loaded flashes in light
first. So an inline script in the `<head>` sets it, from the user's
stored choice, or from the system setting when they have made none.
[Installation](../start/installation.md#4-load-the-font-and-set-up-the-document)
has the script and where it goes in Next.js and in Vite.

In a framework that renders on the server, add
`suppressHydrationWarning` to `<html>`: the script changes its class
before React hydrates.

## Let the user choose

A toggle flips the class and stores the choice under the key that the
script reads:

```tsx
"use client";

import { Button } from "@lynstack/gom-react/button";

function toggleColorScheme(): void {
  const dark = document.documentElement.classList.toggle("dark");
  try {
    localStorage.setItem("color-scheme", dark ? "dark" : "light");
  } catch {
    // Storage is blocked: the choice lasts until the page is reloaded.
  }
}

export function ColorSchemeToggle() {
  return (
    <Button onClick={toggleColorScheme} variant="ghost">
      Toggle dark mode
    </Button>
  );
}
```

The button renders the same on the server and in the browser, since it
shows no state. A control that shows the current choice, such as a
[SegmentedControl](../components/segmented-control.md) with Light, Dark
and System, reads it in the browser only: render it after hydration, or
the server's markup will not match.

- **Back to the system setting**: remove the stored key
  (`localStorage.removeItem("color-scheme")`) and set the class from
  `matchMedia("(prefers-color-scheme: dark)").matches`.
- **Follow the system while the page is open**: run the same lines from
  a `change` listener on that media query.

## One color scheme only

- **Always light**: never set the class. Leave the script out.
- **Always dark**: write `class="dark"` on `<html>` in your markup.

## Your own elements

Use the tokens, and your elements follow the color scheme with no
`dark:` class: `bg-card`, `text-muted-foreground`, `border-border`. For
what is not a color, such as a logo with two files, use `dark:`:

```tsx
<img alt="" className="dark:hidden" src="/logo-light.svg" />
<img alt="" className="hidden dark:block" src="/logo-dark.svg" />
```

## What is tested

Every state of every component is checked with axe in light and in dark,
in every theme, and the themes' contrast is measured in both color
schemes ([Accessibility](accessibility.md)).
