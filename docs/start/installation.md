# Installation

Install one package, import its stylesheet and a theme after Tailwind
CSS, load the font, and render a component. This page gives each step
for Next.js (App Router) and for Vite.

## Requirements

- **React 19.**
- **Tailwind CSS 4.3.5 or later**, set up with its plugin for your
  bundler. 4.3.5 is the version the library is tested with: an earlier
  4.x release is not checked. Your build writes the components' styles: the package ships
  no compiled CSS.
- **A bundler** that reads ES modules and replaces
  `process.env.NODE_ENV`, as Next.js and Vite do. The packages are ESM
  only: there is no CommonJS build.
- **TypeScript 5.9 or later**, if you use TypeScript. The types of
  [`@lynstack/class-recipe`](https://lynstack.github.io/recipe/class-recipe/),
  which the recipes are written with, need it. Set `moduleResolution` to
  `bundler`, `node16` or `nodenext`.
- **A supported browser**: [Browser support](../guides/browser-support.md).

## 1. Install the packages

```sh
pnpm add @lynstack/gom-react
```

It holds the components, the stylesheet and the themes. React, React DOM
and Tailwind CSS are peer dependencies: your app installs them.

## 2. Set up Tailwind CSS

Follow Tailwind's own guide for your bundler, up to the step that
imports `tailwindcss`:

- **Next.js**: [Install Tailwind CSS with Next.js](https://tailwindcss.com/docs/installation/framework-guides/nextjs),
  which adds the `@tailwindcss/postcss` plugin in `postcss.config.mjs`.
- **Vite**: [Installing Tailwind CSS with Vite](https://tailwindcss.com/docs/installation/using-vite),
  which adds the `@tailwindcss/vite` plugin in `vite.config.ts`.

## 3. Import the stylesheet and a theme

In your app's global stylesheet (`app/globals.css` in Next.js,
`src/index.css` in Vite), import the library's stylesheet and one theme,
after Tailwind and in this order:

```css
@import "tailwindcss";
@import "@lynstack/gom-react/styles.css";
@import "@lynstack/gom-react/themes/teal.css";
```

- `styles.css` defines the tokens and tells Tailwind where the
  components' class names are (`@source`), so that your build writes
  each utility once. It also changes a few things for your whole app:
  [What the stylesheet sets](#what-the-stylesheet-sets).
- A theme gives each color token its value for light and for dark mode.
  Import exactly one: `teal`, `jade`, `violet`, or
  [your own](../guides/theming.md).

## 4. Load the font and set up the document

The default font is Be Vietnam Pro in weights 400, 500 and 600. Install
its files, or [use another font](#use-another-font):

```sh
pnpm add @fontsource/be-vietnam-pro
```

Each import below declares one weight: three `@font-face` rules, for the
Latin, Latin Extended and Vietnamese subsets, each with a
`unicode-range`, so the browser downloads a file only when the page has
its characters, and `font-display: swap`.

The same file mounts the one `Toaster` your app needs, and sets dark
mode before the first paint.

### Next.js

`app/layout.tsx`:

```tsx
import "./globals.css";
import "@fontsource/be-vietnam-pro/400.css";
import "@fontsource/be-vietnam-pro/500.css";
import "@fontsource/be-vietnam-pro/600.css";

import type { ReactNode } from "react";
import { Toaster } from "@lynstack/gom-react/toast";

const colorSchemeScript = `(() => {
  let stored = null;
  try {
    stored = localStorage.getItem("color-scheme");
  } catch {}
  const dark =
    stored === "dark" ||
    (stored !== "light" && matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.classList.toggle("dark", dark);
})();`;

export default function RootLayout(props: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script>{colorSchemeScript}</script>
      </head>
      <body>
        {props.children}
        <Toaster
          clearLabel="Clear all"
          closeLabel="Close"
          label="Notifications"
        />
      </body>
    </html>
  );
}
```

`suppressHydrationWarning` is needed on `<html>`: the script adds the
`dark` class before React hydrates, so the element differs from what the
server rendered.

### Vite

`index.html`, with the script in the `<head>`, before the app's module:

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <script>
      (() => {
        let stored = null;
        try {
          stored = localStorage.getItem("color-scheme");
        } catch {}
        const dark =
          stored === "dark" ||
          (stored !== "light" &&
            matchMedia("(prefers-color-scheme: dark)").matches);
        document.documentElement.classList.toggle("dark", dark);
      })();
    </script>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

`src/main.tsx`:

```tsx
import "./index.css";
import "@fontsource/be-vietnam-pro/400.css";
import "@fontsource/be-vietnam-pro/500.css";
import "@fontsource/be-vietnam-pro/600.css";

import { StrictMode } from "react";
import { Toaster } from "@lynstack/gom-react/toast";
import { createRoot } from "react-dom/client";

import { SignUp } from "./sign-up.tsx";

const root = document.getElementById("root");
if (root !== null) {
  createRoot(root).render(
    <StrictMode>
      <main className="mx-auto max-w-sm p-6">
        <SignUp />
      </main>
      <Toaster
        clearLabel="Clear all"
        closeLabel="Close"
        label="Notifications"
      />
    </StrictMode>,
  );
}
```

### What these lines do

- **Dark mode.** The tokens take their dark values under a `dark` class
  on `<html>`. The script sets it from the user's stored choice, or from
  the system setting. [Dark mode](../guides/dark-mode.md) has the toggle
  that stores the choice.
- **`Toaster`.** Mount it once, at the end of `<body>`: every toast that
  [`toast()`](../components/toast.md) shows appears in it. Its three
  props are the text a screen reader reads, in your app's language.
- **`mountAnnouncer`.** You do not need to call it. `Toaster` and
  `Banner` mount the announcer's live regions themselves. Call
  `mountAnnouncer()` from `@lynstack/gom-react/announce` once when your
  app starts in the browser only if your own code calls `announce()`
  without them: a screen reader can miss text put in a live region that
  has only just been added.

### Use another font

`--font-sans` names the font, and falls back to the system's
(`ui-sans-serif, system-ui, sans-serif`). With no font loaded the
components render in the system font: nothing breaks, and the line
heights stay the same.

To use your own font, load it as you do today and set `--font-sans`
after the library's stylesheet:

```css
@theme {
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
}
```

With [`next/font`](https://nextjs.org/docs/app/api-reference/components/font),
give the font a `variable`, put that class on `<html>`, and point
`--font-sans` at it:

```tsx
import { Be_Vietnam_Pro } from "next/font/google";

const font = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  variable: "--font-app",
  weight: ["400", "500", "600"],
});

// <html lang="en" className={font.variable} suppressHydrationWarning>
```

```css
@theme inline {
  --font-sans: var(--font-app), ui-sans-serif, system-ui, sans-serif;
}
```

The components use weights 400, 500 and 600. A font for a Vietnamese
app needs the Vietnamese subset
([Typography](../foundations/typography.md)).

## 5. Render a component

A component is imported by its own path, so your app loads only what it
imports. `sign-up.tsx`, beside the layout or `main.tsx`:

```tsx
"use client";

import { Button } from "@lynstack/gom-react/button";
import { TextField } from "@lynstack/gom-react/text-field";
import { toast } from "@lynstack/gom-react/toast";
import { useState } from "react";

export function SignUp() {
  const [email, setEmail] = useState("");
  const invalid = email !== "" && !email.includes("@");

  return (
    <form
      className="grid gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        toast({ title: "Check your inbox", variant: "success" });
      }}
    >
      <TextField
        description="We only use it to sign you in."
        error={
          invalid ? "Enter an email address, like sam@example.com." : undefined
        }
        label="Email"
        onValueChange={setEmail}
        type="email"
        value={email}
      />
      <Button type="submit" variant="primary">
        Sign up
      </Button>
    </form>
  );
}
```

In Next.js, render it from `app/page.tsx`:

```tsx
import { SignUp } from "./sign-up.tsx";

export default function Page() {
  return (
    <main className="mx-auto max-w-sm p-6">
      <SignUp />
    </main>
  );
}
```

`"use client"` matters in Next.js only: see
[Server components](#server-components).

## 6. Check that it works

Open the page. You should see:

- A filled teal button, 40 px tall, and a labeled input, both in Be
  Vietnam Pro on a cool off-white page.
- A focus ring on each as you press <kbd>Tab</kbd>.
- The same page in dark colors when your system is in dark mode, with no
  flash of light first.
- The error under the field when you type `sam`, and a toast when you
  submit `sam@example.com`.

If the components have no styles, see
[Troubleshooting](#troubleshooting).

Both paths on this page were built and opened in Chromium as written:
Next.js 16 with Turbopack, and Vite 8 with `@tailwindcss/vite`. The
Next.js build used the `@tailwindcss/turbopack` loader, as this site
does; the `@tailwindcss/postcss` plugin of Tailwind's guide reads the
same stylesheet and was not part of that run.

## Server components

In Next.js, a file that passes a function to a component must be a
client component: it starts with `"use client"`. Most controls take a
function (`onClick`, `onValueChange`, `onCheckedChange`,
`onOpenChange`), so the file that renders them is usually one.

A server component can render, with no directive of its own:

- `Badge`, `Card`, `Skeleton` and `Spinner`, which never run in the
  browser.
- Any other component while every prop is serializable: a `Button` that
  submits a form, an uncontrolled `TextField` with a `name`, an
  `Avatar`, the `Toaster`.
- Any recipe, such as `buttonRecipe` on a link.

[Server-side rendering](../guides/server-rendering.md) has the details.

## Troubleshooting

| What you see                                                              | Cause and fix                                                                                                                                           |
| ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Components look like bare HTML: no padding, no layout                     | Tailwind writes none of their classes. Import `@lynstack/gom-react/styles.css` after `tailwindcss`, in a stylesheet that your Tailwind plugin processes |
| Layout is right, but colors are missing or transparent                    | No theme is imported. Import one, such as `@lynstack/gom-react/themes/teal.css`, after `styles.css`                                                     |
| No styles, and your stylesheet uses `@import "tailwindcss" prefix(tw)`    | Tailwind's `prefix()` is not supported: the components' class names carry no prefix, so Tailwind writes nothing for them                                |
| `Cannot find module '@lynstack/gom-react/button'` from TypeScript         | `moduleResolution` is `node` (or `node10`), which does not read `exports`. Set it to `bundler`, `node16` or `nodenext`                                  |
| "Event handlers cannot be passed to Client Component props" in Next.js    | A server component passes a function to a component. Add `"use client"` to the file that renders it                                                     |
| A hydration warning about the `class` of `<html>`                         | Add `suppressHydrationWarning` to `<html>`: the dark mode script changes its class before React hydrates                                                |
| `toast()` shows nothing, and the console warns that there is no `Toaster` | Mount one `Toaster`, in the layout                                                                                                                      |
| A flash of light colors before dark mode                                  | The script runs too late. Put it inline in the `<head>`, not in a component or an effect                                                                |
| Text is in the system font                                                | The font's CSS is not imported, or `--font-sans` names a font that is not loaded                                                                        |
| Your own `dark:` classes stopped following the system setting             | The stylesheet makes `dark:` follow the `dark` class: [What the stylesheet sets](#what-the-stylesheet-sets)                                             |

## What the stylesheet sets

The library's stylesheet is more than the components' classes. Importing
it sets these for your whole app, your own elements included:

- **Reduced motion.** For a user who asks for less motion
  (`prefers-reduced-motion: reduce`), every animation and transition of
  the page ends at once: `animation-duration: 0.01ms`,
  `animation-iteration-count: 1` and `transition-duration: 0.01ms`, each
  with `!important`, on `*`, `::before` and `::after`, in no layer. So
  your app's own animations and transitions end at once too, those of an
  inline style included. One that must still run says so with
  `!important`, as `duration-200!` does.
- **Dark mode.** The `dark` variant follows the `.dark` class
  (`@custom-variant dark (&:where(.dark, .dark *))`), and not the
  system's setting, which is Tailwind's default. Your app's own `dark:`
  classes follow [the class it sets](#4-load-the-font-and-set-up-the-document).
- **`color-scheme`.** `light` on `:root` and `dark` on `.dark`, so that
  what the browser renders itself, a scrollbar or a date picker, follows
  the color scheme.
- **The page's colors.** `body` takes the `background` token as its
  background and `foreground` as its color, in Tailwind's `base` layer:
  a utility, or a rule of your own outside that layer, wins over it.
- **The font.** `--font-sans` starts with `"Be Vietnam Pro"`, then the
  system's own. Tailwind's base styles give the page that family, so all
  of your app's text takes it, until you
  [name your own](#use-another-font) in `--font-sans`.
- **Corners.** `--radius` is `0.75rem` on `:root`, and the scale from
  `--radius-xs` to `--radius-4xl` is computed from it, in place of
  Tailwind's. So your app's own `rounded-*` classes change:

  | Class         | Tailwind | With Gốm |
  | ------------- | -------- | -------- |
  | `rounded-xs`  | 2 px     | 4 px     |
  | `rounded-sm`  | 4 px     | 8 px     |
  | `rounded-md`  | 6 px     | 10 px    |
  | `rounded-lg`  | 8 px     | 12 px    |
  | `rounded-xl`  | 12 px    | 14 px    |
  | `rounded-2xl` | 16 px    | 16 px    |
  | `rounded-3xl` | 24 px    | 20 px    |
  | `rounded-4xl` | 32 px    | 24 px    |

- **Shadows.** `shadow-raised`, `shadow-float` and `shadow-modal`, one for
  each height over the page ([Elevation](../foundations/elevation.md)).
  Tailwind's own, such as `shadow-lg`, stay as they are.
- **Colors.** Each [color token](../foundations/color.md) is a Tailwind
  color, under shadcn/ui's names: `bg-card`, `text-muted-foreground`,
  `border-input`. The theme gives each its value, on `:root` and on
  `.dark`. Tailwind's own colors stay.
- **Animations.** Twenty-three `--animate-*` values, such as
  `animate-dialog-in` and `animate-spinner`, with their keyframes, whose
  names are global to the page and start with `gom-`, so that they meet
  none of your own: `gom-dialog-in`, `gom-dialog-out`, `gom-scrim-in`,
  `gom-scrim-out`, `gom-sheet-in`, `gom-sheet-out`, `gom-accordion-in`,
  `gom-accordion-out`, `gom-spinner-turn`, `gom-skeleton-pulse` and
  `gom-data-table-busy`.
- **Layers.** `--z-overlay` (50) is the `z-index` of every overlay, and
  `--z-toast` (60) that of the toasts. If your app has a fixed header or
  bar with a higher `z-index`, set both on `:root`, and keep
  `--z-toast` above `--z-overlay`.

It sets nothing else: Tailwind's base styles, spacing, breakpoints and
type sizes are as Tailwind has them. And it reads no file of your
app: its `@source` names the library's own built modules.

Tailwind's `prefix()` is not supported. With a prefix, as in
`prefix(tw)`, Tailwind writes a utility only for a class that carries
it, and the components' class names carry none, so they get no CSS.
