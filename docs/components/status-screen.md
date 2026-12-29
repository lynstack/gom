# StatusScreen

A status screen is a full-page state that replaces the content of a
page when the page has nothing to show: not found, gone, locked, or
failed to load. It says what happened and what to do next, in the same
layout every time: an icon, the page heading, a description, the
actions, and below them any content your app preserved for the user.

<Import of="status-screen">

```tsx
import { StatusScreen } from "@lynstack/gom-react/status-screen";
```

</Import>

<Views>

<Guide>

<Example name="status-screen/not-found">

```tsx
import type { ReactElement, ReactNode } from "react";
import { StatusScreen } from "@lynstack/gom-react/status-screen";
import { buttonRecipe } from "@lynstack/gom-react/button";

/** A broken link, your own icon, 24 px. */
function cutLinkIcon(): ReactElement {
  return (
    <svg
      className="size-6"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      viewBox="0 0 24 24"
    >
      <path d="M9.5 6.5 11 5a4.25 4.25 0 0 1 6 6l-1.5 1.5" />
      <path d="M14.5 17.5 13 19a4.25 4.25 0 0 1-6-6l1.5-1.5" />
      <path d="m4.5 4.5 15 15" />
    </svg>
  );
}

/** A page that was not found: what happened, and a link styled as a button that leads forward. */
function StatusScreenNotFound(): ReactNode {
  return (
    <StatusScreen
      actions={
        <a className={buttonRecipe({ variant: "primary" })} href="#usage">
          Write a note
        </a>
      }
      description="This address leads to no note. Check the link, or start a new one."
      icon={cutLinkIcon()}
      title="Nothing here"
    />
  );
}

export { StatusScreenNotFound };
```

</Example>

## Anatomy

A status screen has six parts. You write one component,
`<StatusScreen>`: the parts come from the props you pass. The screen
below has every part. The description, the actions and the preserved
content are rendered only when you pass them.

<Anatomy of="status-screen" example="status-screen/kept">

| Part          | From             | Element | Description                                                                                      |
| ------------- | ---------------- | ------- | ------------------------------------------------------------------------------------------------ |
| `root`        | `<StatusScreen>` | `div`   | The column, centered in its container, 576 px wide at most.                                      |
| `indicator`   | `icon`           | `span`  | The circle that holds your own icon. It is hidden from screen readers.                           |
| `title`       | `title`          | `h1`    | What happened, in a few words: the heading of the page.                                          |
| `description` | `description`    | `p`     | What the user needs to know, and what to do next. Rendered when you pass `description`.          |
| `action`      | `actions`        | `div`   | The container of your own buttons, or of your form. Rendered when you pass `actions`.            |
| `body`        | `children`       | `div`   | The container of the content your app preserved for the user. Rendered when you pass `children`. |

```tsx
<StatusScreen
  icon={…}
  variant="…"
  title="…"
  description="…"
  actions={…}
>
  …
</StatusScreen>
```

</Anatomy>

## Usage

```tsx
import { Button } from "@lynstack/gom-react/button";
import { StatusScreen } from "@lynstack/gom-react/status-screen";
import type { ReactElement } from "react";

function LoadFailed({
  icon,
  onRetry,
}: {
  icon: ReactElement;
  onRetry: () => void;
}) {
  return (
    <main className="flex min-h-dvh flex-col">
      <StatusScreen
        actions={
          <Button onClick={onRetry} variant="primary">
            Try again
          </Button>
        }
        description="The connection was lost. Check your network, then try again."
        icon={icon}
        title="Couldn't load this note"
        variant="destructive"
      />
    </main>
  );
}
```

- Render it in the page's `<main>`, in place of the content. Its
  `title` is the page heading, an `<h1>`: a page shows one status
  screen, and no other heading of that level.
- In a flex column that gives it the remaining space, as the `<main>`
  above does, it grows to that space and centers itself in it. Anywhere
  else it is rendered where you place it, with 64 px of padding above
  and below.
- The `title` says what happened in a few words. The `description` says
  what the user needs to know and what to do next.
- `icon` is your own icon, 24 px. It is decorative: the title says what
  it shows.
- `variant` sets the color of the circle: `neutral` for a plain fact,
  `primary` for something the user must do, `destructive` for a
  failure. The icon and the title say it too, so color is never the
  only signal.
- `actions` holds what the user can do next: your own
  [Button](button.md)s of size `md`, the primary action first with
  `variant="primary"`, the other with `variant="secondary"`. A link
  that leads elsewhere takes the classes of `buttonRecipe`. A form, a
  [TextField](text-field.md) with its submit button, goes there too.
- Content your app preserved for the user, such as text they typed and
  could not save, is the screen's `children`: it is rendered below the
  actions, at the full width of the screen.
- A `description`, `actions` or `children` that is conditional, such as
  `actions={canRetry && <Button>…</Button>}`, renders nothing when the
  condition is false: a value that React renders nothing for (`false`,
  `null` or `""`) means no description, no actions and no preserved
  content.
- When the screen replaces what the user was interacting with, its
  title receives focus: [Focus management](#focus-management).
- StatusScreen ships no built-in text: every string is a prop, so
  localization (i18n) stays in your app.

### When to use

- When a whole page has no content to show: nothing exists at this
  URL (404), the content was deleted or has expired, it is locked
  until the user does something, or it failed to load.

### When not to use

- While the page still shows its content, report a failure in a
  [Banner](banner.md).
- For an empty part of a page, such as a list with no items yet. That
  part has its own heading, and must not take an `<h1>` or focus
  ([Limitations](#limitations)).
- For a question the user must answer, use a [Dialog](dialog.md). A
  status screen covers nothing: it is the page.
- For a page that is loading, use [Skeleton](skeleton.md)s or a
  [Spinner](spinner.md).

### Do and don't

<Rules>

<Do example="status-screen/failed">

**Do** say what happened and what to do about it, and offer the action
that does it, with a second way forward next to it.

</Do>

<Dont example="status-screen/dead-end">

**Don't** leave the user at a dead end. "Something went wrong" tells
them nothing they can act on, and with no action the only way forward
is the browser's own controls.

</Dont>

</Rules>

## Examples

### Variants

The `variant` prop sets the meaning of the screen, by the color of the
circle.

| Variant       | Use it for                                               | The circle                                      |
| ------------- | -------------------------------------------------------- | ----------------------------------------------- |
| `neutral`     | A plain fact: nothing here, gone, expired                | `muted`, with a `muted-foreground` icon         |
| `primary`     | Something the user must do before the page shows: locked | `primary` at 10%, with a `primary` icon         |
| `destructive` | A failure                                                | `destructive` at 10%, with a `destructive` icon |

### A failure

Two actions are 8 px apart, the primary one first. Where they do not
fit on one line, each takes a line of its own.

<Example name="status-screen/failed">

```tsx
"use client";

import type { ReactElement, ReactNode } from "react";
import { Button } from "@lynstack/gom-react/button";
import { StatusScreen } from "@lynstack/gom-react/status-screen";
import { useState } from "react";

/** A warning sign, your own icon, 24 px. */
function warningIcon(): ReactElement {
  return (
    <svg
      className="size-6"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      viewBox="0 0 24 24"
    >
      <path d="M12 4 21 19.5H3L12 4Z" />
      <path d="M12 10v4.5M12 17v.01" />
    </svg>
  );
}

/** A failure: what happened, what to do about it, the action that does it, and a second way forward. */
function StatusScreenFailed(): ReactNode {
  const [trying, setTrying] = useState(false);
  return (
    <StatusScreen
      actions={
        <>
          <Button
            busy={trying}
            onClick={() => {
              setTrying(true);
            }}
            variant="primary"
          >
            Try again
          </Button>
          <Button variant="secondary">Write a note</Button>
        </>
      }
      description="The connection was lost. Check your network, then try again."
      icon={warningIcon()}
      title="Couldn't load this note"
      variant="destructive"
    />
  );
}

export { StatusScreenFailed };
```

</Example>

### A form as the action

What the user must do before the page shows can be a form: `actions`
takes it whole. The field is your own, with its own label.

<Example name="status-screen/locked">

```tsx
"use client";

import type { ReactElement, ReactNode, SyntheticEvent } from "react";
import { Button } from "@lynstack/gom-react/button";
import { PasswordField } from "@lynstack/gom-react/password-field";
import { StatusScreen } from "@lynstack/gom-react/status-screen";
import { useState } from "react";

/** A lock, your own icon, 24 px. */
function lockIcon(): ReactElement {
  return (
    <svg
      className="size-6"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      viewBox="0 0 24 24"
    >
      <rect height="9.5" rx="2" width="14" x="5" y="10.5" />
      <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" />
    </svg>
  );
}

/** Something the user must do before the page shows: the action is your own form, a field and its submit button. */
function StatusScreenLocked(): ReactNode {
  const [passphrase, setPassphrase] = useState("");
  return (
    <StatusScreen
      actions={
        <form
          className="grid w-full max-w-80 gap-3 text-start"
          onSubmit={(event: SyntheticEvent) => {
            event.preventDefault();
          }}
        >
          <PasswordField
            autoComplete="off"
            hideLabel="Hide passphrase"
            label="Passphrase"
            onValueChange={setPassphrase}
            showLabel="Show passphrase"
            value={passphrase}
          />
          <Button type="submit" variant="primary">
            Unlock
          </Button>
        </form>
      }
      description="Enter the passphrase that its owner gave you to read it."
      icon={lockIcon()}
      title="This note is locked"
      variant="primary"
    />
  );
}

export { StatusScreenLocked };
```

</Example>

### With preserved content

When the page fails over something the user created, render it below
the actions, so that nothing is lost with the page.

<Example name="status-screen/kept">

```tsx
import type { ReactElement, ReactNode } from "react";
import { Button } from "@lynstack/gom-react/button";
import { StatusScreen } from "@lynstack/gom-react/status-screen";

/** A warning sign, your own icon, 24 px. */
function warningIcon(): ReactElement {
  return (
    <svg
      className="size-6"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      viewBox="0 0 24 24"
    >
      <path d="M12 4 21 19.5H3L12 4Z" />
      <path d="M12 10v4.5M12 17v.01" />
    </svg>
  );
}

/** Content your app preserved for the user, rendered below the actions: the text they had typed, in your own card. */
function StatusScreenKept(): ReactNode {
  return (
    <StatusScreen
      actions={
        <>
          <Button variant="primary">Copy my words</Button>
          <Button variant="secondary">Try again</Button>
        </>
      }
      description="Your words are safe: they are below, as you left them."
      icon={warningIcon()}
      title="Couldn't show this note"
      variant="destructive"
    >
      <section className="rounded-2xl border border-border bg-card px-4 py-3 text-card-foreground">
        <h2 className="text-xs/4.5 font-medium text-muted-foreground">
          Your words
        </h2>
        <p className="mt-1 text-sm/6">
          Meet at the corner cafe at 8 on Saturday. Bring the drawings.
        </p>
      </section>
    </StatusScreen>
  );
}

export { StatusScreenKept };
```

</Example>

## Props

<Props of="StatusScreenProps">

| Prop          | Type                                      | Default     | Description                                                                                                                                                                                                                            |
| ------------- | ----------------------------------------- | ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `icon`        | `Readonly<ReactElement>`                  | Required    | Your own icon, 24 px, rendered in the circle. It is hidden from screen readers: the title says what happened.                                                                                                                          |
| `title`       | `ReactNode`                               | Required    | What happened, in a few words: the heading of the page, an `<h1>`. It receives focus when the screen appears after the page has loaded and nothing in the page has focus.                                                              |
| `description` | `ReactNode`                               | —           | What the user needs to know and what to do next: a sentence or two. When it is omitted, or a value React renders nothing for, such as `false` or `""`, the screen has no description.                                                  |
| `variant`     | `"neutral" \| "primary" \| "destructive"` | `"neutral"` | The meaning of the screen, shown by the color of the circle: `neutral` for a plain fact, `primary` for something the user must do, `destructive` for a failure.                                                                        |
| `actions`     | `ReactNode`                               | —           | What the user can do next: your own `Button`s, links styled as buttons, or a form. Put the primary action first. When it is omitted, or a value React renders nothing for, the screen has no actions.                                  |
| `children`    | `ReactNode`                               | —           | Content your app preserved for the user, such as the text they had typed, rendered below the actions at the full width of the screen. When it is omitted, or a value React renders nothing for, nothing is rendered below the actions. |
| `className`   | `string`                                  | —           | Classes for layout only: a position in a grid.                                                                                                                                                                                         |
| `id`          | `string`                                  | —           | The `id` of the screen's root element, a `<div>`. When omitted, it has none.                                                                                                                                                           |
| `ref`         | `Ref<HTMLDivElement>`                     | —           | A ref to the screen's root element, a `<div>`, to measure it or to find it. You do not need it to manage focus: the screen moves focus to its title itself.                                                                            |
| `data-*`      | `boolean \| number \| string`             | —           | Any `data-*` attribute, such as `data-testid`. It is set on the component's root element (for an overlay, the element that holds its content), and never replaces an attribute the component sets itself.                              |

</Props>

`StatusScreenVariant` is `"neutral" | "primary" | "destructive"`.

`statusScreenRecipe` takes `variant` and `classNames` and returns the
classes of each part.

## Keyboard interactions

| Key            | Action                                                              |
| -------------- | ------------------------------------------------------------------- |
| <kbd>Tab</kbd> | Moves focus to the first action. The title is not in the tab order. |

## Accessibility

The accessibility (a11y) of a status screen rests on its heading and on
where focus goes.

- **Role and name.** The root is a `<div>` with no role and no live
  region: it is the content of the page's `<main>`, which you write.
  The title is the page heading, an `<h1>`. The description and the
  actions follow it in reading order.
- **Icon.** The circle and its icon are hidden from screen readers
  (`aria-hidden="true"`).
- **What is announced.** Nothing through a live region. When the title
  receives focus, a screen reader reads it.
- **Focus ring.** The title is focusable by script only
  (`tabindex="-1"`). It shows the focus ring when focus arrived from
  the keyboard (`:focus-visible`), as a control does, and none after a
  pointer click.
- **Forced colors and motion.** In forced-colors mode the circle is
  rendered by its border. The screen fades in over 200 ms, and appears
  at once with reduced motion.
- **Pattern.** No pattern of the
  [ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/patterns/)
  applies: a status screen is page content with a heading.
- **Testing.** Tested in Chromium, WebKit and Firefox with Playwright
  and axe: where focus goes when the screen appears, by keyboard and by
  pointer, that the page does not scroll, and axe on every state in
  both themes and both color schemes. Not tested with a screen reader,
  and no test covers the behavior described for Safari below: a click
  on a button that stays in the page.

### Focus management

A status screen often appears after the page has loaded: the user
clicked a button, and the content that held the button was replaced by
the screen. The button is gone, and focus with it, so keyboard and
screen reader users would start again from the top of the page.

- When the screen appears after the page has loaded, and nothing in the
  page has focus, its title receives focus. A screen reader reads the
  title, and <kbd>Tab</kbd> moves on to the first action.
- An element that still has focus keeps it: a field in the screen's own
  actions that takes focus when it mounts, a link in the page header. Safari does
  not focus a button when it is clicked with a pointer, so there the
  title receives focus after such a click even when the button stays.
- The page does not scroll to the title (`preventScroll`). Otherwise a
  link to another page, which Safari does not focus either, would make
  the new page jump to a screen far down it.
- A server-rendered screen does not take focus when the page hydrates.
  It is read where it stands, as any page is when it loads.

[Icons](../guides/icons.md) has the icon size for each component.
[Accessibility](../guides/accessibility.md) says what is tested across
every component, and what is not.

### Limitations

- **Always the page heading.** The title is an `<h1>` and takes focus.
  There is no heading-level prop, so a status screen is not an empty
  state for a section of a page.
- **Three variants.** There is no `success` or `warning` variant.
- **Your own icon, always.** `icon` is required, and the library
  exports no icons.
- **No ids on the title and the description.** A field in `actions`
  cannot reference them with `aria-describedby`: use the field's own
  label and description. The `id` you pass goes to the root.
- **One size.** The layout is the same on a phone and on a desktop.

</Guide>

<Spec>

## Spec

This reference is for contributors who change the component: its
structure, and every value it is rendered with.

### Form

[Props](../architecture.md#props-or-parts): a status screen is one
thing, and the app composes nothing but what it passes. The recipe is
`@lynstack/gom-core/status-screen`, and the component
`@lynstack/gom-react/status-screen`.

It is built on no part of Ark UI, which has no similar component. What
moves focus to the title is the core's `takeLostFocus`
(`@lynstack/gom-core/focus`): plain TypeScript on the DOM.

### Parts

| Part           | Description                                                                |
| -------------- | -------------------------------------------------------------------------- |
| `StatusScreen` | The column, with its icon, its text, the actions and the preserved content |

`root`, `title` and `description` are the names Ark UI gives the
similar parts of its Toast, and `indicator` the one it gives the icon
of a state. `action` and `body` are the library's own, as a
[Banner](banner.md)'s are.

### Colors

| What            | `neutral`          | `primary`        | `destructive`        |
| --------------- | ------------------ | ---------------- | -------------------- |
| The circle      | `muted`            | `primary` at 10% | `destructive` at 10% |
| The icon        | `muted-foreground` | `primary`        | `destructive`        |
| The title       | `foreground`       | the same         | the same             |
| The description | `muted-foreground` | the same         | the same             |

- The screen has no fill of its own: it is rendered on the page.
- Each pair is one that the themes already measure
  ([Contrast](../foundations/color.md#contrast)).
- The circle has a 1 px border, transparent, which forced-colors mode
  renders.

### Size

| What                        | Value                                                        |
| --------------------------- | ------------------------------------------------------------ |
| The column                  | 576 px wide at most, centered in its container               |
| Padding                     | 64 px above and below, 16 px at each side                    |
| The circle                  | 48 px, with a 24 px icon                                     |
| The title                   | 16 px below the circle; 20 px on a 28 px line, at weight 600 |
| The description             | 8 px below the title; 14 px on a 20 px line; 448 px at most  |
| The actions                 | 24 px below the text; 8 px apart; centered; they wrap        |
| The preserved content       | 24 px below the actions; as wide as the column               |
| The focus ring of the title | 2 px in `ring`, offset by 2 px, with a corner of 6 px        |

- Everything but the preserved content is centered. The preserved
  content starts at the start, as the content of a page does.
- The title wraps in balanced lines (`text-balance`), and the
  description so that no word is left alone on its last line
  (`text-pretty`). A word longer than a line breaks.
- No Vietnamese diacritic (stacked tone mark) is clipped: nothing in a
  status screen clips. In a title of two lines, the marks over Ấ and
  under Ự are together 27.9 px tall in Be Vietnam Pro, and 29 px as
  Chromium measures them on Linux, 1 px more than the line: they
  overflow into the space around it.
- In a flex column that gives it the remaining space, it grows to that
  space and centers itself in it.

### States

| State               | What the user sees                                   |
| ------------------- | ---------------------------------------------------- |
| Appearing           | It fades in over 200 ms                              |
| The title, focused  | The focus ring, when focus arrived from the keyboard |
| With reduced motion | It appears at once                                   |

It is not a control, so hovered, pressed, selected, loading (`busy`),
disabled and invalid do not apply. Its actions are the app's own
controls, with their own states.

### Text

`title` and `description`, and the labels of the app's own actions. The
component ships no built-in text.

### Cases

Each [case](../development.md#what-checks-a-components-styles) is
rendered in both themes and both color schemes. The examples of this
page are in English, and the others in
[Vietnamese](../foundations/language.md#vietnamese):

- the examples of this page: `status-screen/not-found`,
  `status-screen/failed`, `status-screen/locked`, `status-screen/kept`,
  and `status-screen/dead-end`, which shows what not to do;
- one for each variant: `status-screen/neutral`,
  `status-screen/primary`, `status-screen/destructive`;
- `status-screen/title-alone` and `status-screen/two-actions`;
- `status-screen/stacked-accents`, in a container 320 px wide, with a
  title of two lines that starts with the Vietnamese diacritics
  (stacked tone marks) ẤỄỖỰ and two actions that do not fit on one
  line;
- `status-screen/long-word`, whose title and description each contain a
  word longer than a line;
- `status-screen/in-a-page`, under a header, in a column 440 px tall;
- `status-screen/appears`, where a button is replaced by the screen,
  and `status-screen/appears-under-a-header`, where the button stays.

The contract test (`apps/site/browser/status-screen.test.ts`) asserts
each color and measure, that the screen centers itself in the space a
page leaves it, that its title receives focus when the button the user
clicked is gone, with the ring for the keyboard and none for the
pointer, and without scrolling the page, that it leaves focus on a
button that stays and takes none when the page loads, that no diacritic
is clipped and that nothing is wider than 320 px, that it fades in and
appears at once with reduced motion, and that forced-colors mode
renders the circle.

</Spec>

</Views>
