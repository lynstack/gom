# Server-side rendering

The components render on the server and hydrate in the browser. This
page says which run where, in a framework with React Server Components
such as Next.js (App Router), and what to know about hydration.

```tsx
import { Badge } from "@lynstack/gom-react/badge";
import { Card } from "@lynstack/gom-react/card";
import { buttonRecipe } from "@lynstack/gom-react/button";

import { LikeButton } from "./like-button.tsx";

export default function Page() {
  return (
    <Card className="max-w-sm">
      <Badge variant="success">Published</Badge>
      <p className="mt-2">Rendered on the server.</p>
      <div className="mt-4 flex gap-2">
        <a className={buttonRecipe()} href="/posts">
          All posts
        </a>
        <LikeButton />
      </div>
    </Card>
  );
}
```

This page is a server component. It renders two components and a recipe
directly, and one client component of its own:

```tsx
"use client";

import { ToggleButton } from "@lynstack/gom-react/toggle-button";
import { useState } from "react";

export function LikeButton() {
  const [liked, setLiked] = useState(false);

  return (
    <ToggleButton label="Like" onPressedChange={setLiked} pressed={liked} />
  );
}
```

## `"use client"`

Each component that holds state, handles an event or uses Ark UI is
marked `"use client"` in the package. You do not add the directive to
import one: a server component can import and render it.

What decides whether **your** file needs `"use client"` is what it
passes:

- **A function prop** (`onClick`, `onValueChange`, `onCheckedChange`,
  `onOpenChange`, `onSelect`) cannot cross from a server component to a
  client component. A file that passes one is a client component.
  Controlled components need one, so `Checkbox`, `RadioGroup`,
  `SegmentedControl`, `Switch`, `ToggleButton`, `Tabs`, `Dialog`,
  `Sheet`, `Menu` and `SplitButton` are rendered from client components.
- **Hooks** (`useState`, `useRef`) run in client components only.
- **Serializable props** cross freely: strings, numbers, booleans, JSX.
  So a server component can render a `Button` that submits a form, an
  uncontrolled `TextField` or `Textarea`, an `Avatar`, a `Banner` with
  no close button, a `StatusScreen`, a `Tooltip` around a server-rendered
  element, and the `Toaster`. A server action is the one function that
  can be passed, as a form's `action` ([Forms](forms.md#server-actions)).

`Badge`, `Card`, `Kbd`, `ProgressBar`, `Skeleton` and `Spinner` have no
directive: they are plain functions of their props, and add no
JavaScript to the browser when a server component renders them.
`AvatarGroup` and `Pagination` have none either, but the avatars and the
buttons in them do.

## Recipes on the server

A recipe is a plain function with no directive, and each component's
path exports it from a module that has none either. So a server
component can call `buttonRecipe()` from `@lynstack/gom-react/button`
without pulling the `Button` component into the browser's bundle.

`toast()` and `dismissToast()` run in the browser: call them from an
event handler or an effect. `announce()` and `mountAnnouncer()` do
nothing on the server.

## Hydration

- **Ids are stable.** Labels, descriptions and errors are linked by ids
  from React's `useId`, which match between the server and the browser.
  Pass your own `id` only when your code needs one.
- **Overlays are not in the server's HTML.** A dialog, a sheet, a menu,
  a popover and a tooltip mount when they first open. The `Toaster`
  renders nothing on the server.
- **Dark mode** is set by an inline script before hydration, so
  `<html>` needs `suppressHydrationWarning`
  ([Dark mode](dark-mode.md#set-it-before-the-first-paint)).
- **Controlled values must match.** A value read from the browser only
  (`localStorage`, the viewport, the time) is not known on the server:
  render with a fixed value and set the real one in an effect.

## What is tested

This site is built with Next.js 16 (App Router): every page and every
state of every component is rendered on the server at build time, then
hydrated. The browser tests fail when a page logs a hydration mismatch
or any other error or warning.

Not tested: streaming with Suspense around the components, React Router
(framework mode), TanStack Start and Astro.
