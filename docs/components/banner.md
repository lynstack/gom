# Banner

A banner is an inline message in the flow of the page, placed next to
the content it is about: information, a success, a warning or a
failure. It stays until it is no longer true or the user dismisses it,
and it can offer an action. It is also known as an inline alert or a
callout.

<Import of="banner">

```tsx
import { Banner } from "@lynstack/gom-react/banner";
```

</Import>

<Views>

<Guide>

<Example name="banner/variants">

```tsx
import { Banner } from "@lynstack/gom-react/banner";
import type { ReactNode } from "react";

/** Each variant, which sets the meaning of the message. */
function BannerVariants(): ReactNode {
  return (
    <div className="grid w-full max-w-xl gap-3">
      <Banner>You are viewing the version of March 12.</Banner>
      <Banner variant="success">The invitation was sent to 3 people.</Banner>
      <Banner variant="warning">You have used 90% of your storage.</Banner>
      <Banner variant="destructive">
        This file was deleted from the server.
      </Banner>
    </div>
  );
}

export { BannerVariants };
```

</Example>

## Anatomy

A banner has nine parts. You write one component, `<Banner>`, with its
message: the other parts come from the props you pass, or are rendered
by the component. The banner below has every part. The title, the
actions and the close button are rendered only when you pass them.

<Anatomy of="banner" example="banner/closed">

| Part           | From         | Element  | Description                                                                                             |
| -------------- | ------------ | -------- | ------------------------------------------------------------------------------------------------------- |
| `root`         | `<Banner>`   | `div`    | The box or the strip, as wide as its container, in the color of its variant.                            |
| `indicator`    | `icon`       | `span`   | The icon of the variant, rendered by the component, or your own icon. It is hidden from screen readers. |
| `body`         |              | `div`    | The text, with the actions below it or at its end.                                                      |
| `words`        |              | `div`    | The title and the message: the text that is announced when the banner has `announce`.                   |
| `title`        | `title`      | `p`      | A few words that summarize the message. Rendered when you pass `title`.                                 |
| `message`      | `children`   | `div`    | The message.                                                                                            |
| `action`       | `actions`    | `div`    | The container of your own buttons. Rendered when you pass `actions`.                                    |
| `closeTrigger` | `closeLabel` | `button` | The close button, whose accessible name is `closeLabel`. Rendered when you pass `onClose`.              |
| `icon`         |              | `svg`    | The cross inside the close button, rendered by the component.                                           |

```tsx
<Banner
  variant="…"
  layout="…"
  icon={…}
  title="…"
  actions={…}
  closeLabel="…"
  onClose={…}
>
  …
</Banner>
```

</Anatomy>

## Usage

```tsx
import { Banner } from "@lynstack/gom-react/banner";
import { Button } from "@lynstack/gom-react/button";

function SaveFailed({ onRetry }: { onRetry: () => void }) {
  return (
    <Banner
      actions={
        <Button onClick={onRetry} size="sm" variant="outline">
          Try again
        </Button>
      }
      title="Not saved"
      variant="destructive"
    >
      The connection was lost. Your changes are still on this device.
    </Banner>
  );
}
```

- The message is the banner's `children`: a sentence or two, which may
  contain a link. An optional `title` above it summarizes the message
  in a few words.
- The default variant is `neutral`, so a color is always an explicit
  choice. The banner renders an icon for each variant, so color is
  never the only signal. Pass your own as `icon` when another icon says
  more, such as a lock.
- Place the banner above the content it is about: at the top of a card,
  a form or a list. It is as wide as its container.
- For a message about the whole page, use `layout="strip"`: a band
  from edge to edge, under the page header. Pass the width of your
  page's column as `column`, and its content lines up with the page.
- An action is your own [Button](button.md) with `variant="outline"`
  and `size="sm"`, passed in `actions`. Usually one. Pass two or three
  when the user has more than one way forward, and never more.
- A dismissible banner takes `onClose` and `closeLabel` together. It
  does not hide itself: remove it from the page when `onClose` is
  called. A component of yours that wraps a banner takes `BannerProps`
  and spreads them whole, so that the two props stay together.
- A `title` or `actions` that is conditional, such as
  `title={failed && "Not saved"}`, renders nothing when the condition
  is false: a value that React renders nothing for (`false`, `null` or
  `""`) means no title and no actions.
- A banner that is in the page when it loads is read where it stands.
  A banner that appears later, in response to a user action or an
  event, takes `announce`, so that screen readers announce it.
- Banner ships no built-in text: every visible or announced string is
  a prop, so localization (i18n) stays in your app.

### When to use

- For a message about a part of the page that stays true for a while:
  a save that failed, a link that expires, a storage limit that is
  near.
- For a message about the whole page, as a strip under its header.

### When not to use

- For feedback that goes away by itself, such as "Copied", use a
  [Toast](toast.md). A banner stays in the flow of the page.
- For a word or two next to a name, use a [Badge](badge.md).
- For what is wrong with one value of a form, use the `error` of its
  [TextField](text-field.md). A banner says what is wrong with the
  whole form, or with what was submitted.
- For a question the user must answer before they continue, use a
  [Dialog](dialog.md). The action of a banner is optional.
- For your app's own content, use a [Card](card.md). A banner holds a
  message.

### Do and don't

<Rules>

<Do example="banner/with-action">

**Do** say what happened and what to do about it, and offer the one
action that does it.

</Do>

<Dont example="banner/passing">

**Don't** show short-lived feedback in a banner, such as "Copied". It
pushes the page down and stays there: use a [Toast](toast.md).

</Dont>

</Rules>

## Examples

### Variants

The `variant` prop sets the meaning of the message. The names are the
same as a [Badge](badge.md)'s. The example
at the top of this page shows each.

| Variant       | Use it for                                          | Icon                |
| ------------- | --------------------------------------------------- | ------------------- |
| `neutral`     | Information that is neither good nor bad            | An "i" in a circle  |
| `success`     | Something that succeeded                            | A check in a circle |
| `warning`     | Something to notice or act on that is not a failure | A "!" in a triangle |
| `destructive` | Something that failed, or was deleted               | A "!" in an octagon |

### With a title

A title summarizes a message of more than one sentence in a few words.

<Example name="banner/with-title">

```tsx
import { Banner } from "@lynstack/gom-react/banner";
import type { ReactNode } from "react";

/** A title over a message of more than one sentence. */
function BannerWithTitle(): ReactNode {
  return (
    <Banner
      className="w-full max-w-xl"
      title="The link expires soon"
      variant="warning"
    >
      This shared link stops working in 2 days. People who have it will no
      longer be able to open the note.
    </Banner>
  );
}

export { BannerWithTitle };
```

</Example>

### With an action

The action is your own button, with `variant="outline"` and
`size="sm"`. It sits at the end of the first line, and below the text
where the banner is narrow.

<Example name="banner/with-action">

```tsx
"use client";

import { Banner } from "@lynstack/gom-react/banner";
import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { useState } from "react";

/** How long this save takes to fail again. Yours ends when your server answers. */
const TAKES_MS = 1500;

/** What failed, what happened to the user's work, and the one action that retries. */
function BannerWithAction(): ReactNode {
  const [saving, setSaving] = useState(false);
  return (
    <Banner
      actions={
        <Button
          busy={saving}
          onClick={() => {
            setSaving(true);
            setTimeout(() => {
              setSaving(false);
            }, TAKES_MS);
          }}
          size="sm"
          variant="outline"
        >
          {saving ? "Saving…" : "Try again"}
        </Button>
      }
      className="w-full max-w-xl"
      title="Not saved"
      variant="destructive"
    >
      The connection was lost. Your changes are still on this device.
    </Banner>
  );
}

export { BannerWithAction };
```

</Example>

### With several actions

When the user has more than one way forward, pass two or three buttons
in `actions`. They are 8 px apart, in the order you pass them. At the
end of the line they take at most half of it, and buttons too long for
that half wrap.

<Example name="banner/with-actions">

```tsx
import { Banner } from "@lynstack/gom-react/banner";
import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";

/** A banner with two ways forward: the buttons are in a fragment, in the order they show. */
function BannerWithActions(): ReactNode {
  return (
    <Banner
      actions={
        <>
          <Button size="sm" variant="outline">
            Try again
          </Button>
          <Button size="sm" variant="outline">
            Copy their text
          </Button>
        </>
      }
      className="w-full max-w-xl"
      title="3 notes are waiting"
      variant="warning"
    >
      They could not be added to this page.
    </Banner>
  );
}

export { BannerWithActions };
```

</Example>

### Dismissible

A banner that the user can dismiss once they have read it takes
`onClose`, and `closeLabel`, the accessible name of its close button.
Whether the banner shows is state in your app. This example also has
an action, so it shows every part of a banner.

<Example name="banner/closed">

```tsx
"use client";

import { Banner } from "@lynstack/gom-react/banner";
import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { useState } from "react";

/**
 * A dismissible banner with every part a banner has: a title, a
 * message, one action and the close button. Your app removes it in
 * `onClose`, and here offers to show it again.
 */
function BannerClosed(): ReactNode {
  const [shown, setShown] = useState(true);
  if (!shown) {
    return (
      <Button
        onClick={() => {
          setShown(true);
        }}
        variant="outline"
      >
        Show it again
      </Button>
    );
  }
  return (
    <Banner
      actions={
        <Button size="sm" variant="outline">
          Renew
        </Button>
      }
      className="w-full max-w-xl"
      closeLabel="Close"
      onClose={() => {
        setShown(false);
      }}
      title="The link expires soon"
      variant="warning"
    >
      This shared link stops working in 2 days.
    </Banner>
  );
}

export { BannerClosed };
```

</Example>

### A strip

With `layout="strip"` the banner is a band across its container, with
no rounded corners and a border at the bottom only. Use it under the
page header, for a message about the whole page. Its parts are laid
out as in a box.

<Example name="banner/strip">

```tsx
import { Banner } from "@lynstack/gom-react/banner";
import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";

/** A strip under the header of a page, for a message about the whole page. */
function BannerStrip(): ReactNode {
  return (
    <div className="w-full max-w-xl overflow-hidden rounded-2xl border border-border bg-background text-sm">
      <div className="border-b border-border bg-card px-4 py-3.5 font-semibold text-card-foreground">
        Meeting notes
      </div>
      <Banner
        actions={
          <Button size="sm" variant="outline">
            Upgrade
          </Button>
        }
        layout="strip"
        variant="warning"
      >
        You have used 90% of your storage.
      </Banner>
      <p className="p-4 text-muted-foreground">The page starts here.</p>
    </div>
  );
}

export { BannerStrip };
```

</Example>

### A strip in a page with a column

The fill of a strip goes from edge to edge. On a page whose content sits
in a centered column, pass the width of that column as `column`, a CSS
length: `"72rem"`, or a variable of your theme such as
`"var(--container-page)"`. The content of the strip then starts where the
content of the page does, in a column that has 16 px of padding at each
side.

```tsx
<Banner column="72rem" layout="strip" variant="warning">
  You have used 90% of your storage.
</Banner>
```

### With your own icon

Pass your own icon as `icon` to replace the icon of the variant: 20 px
at most, rendered in `currentColor`. A smaller one is centered in those
20 px. It is hidden from screen readers, so the
text must carry its meaning.

<Example name="banner/with-icon">

```tsx
import type { ReactElement, ReactNode } from "react";
import { Banner } from "@lynstack/gom-react/banner";

/** A lock, your own icon, in place of the icon of the variant. */
function lockIcon(): ReactElement {
  return (
    <svg
      className="size-5"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      viewBox="0 0 20 20"
    >
      <rect height="7.75" rx="2" width="11.5" x="4.25" y="9" />
      <path d="M7 9V6.75a3 3 0 0 1 6 0V9" />
    </svg>
  );
}

/** A banner with your own icon: its text carries the meaning of the icon. */
function BannerWithIcon(): ReactNode {
  return (
    <Banner className="w-full max-w-xl" icon={lockIcon()} title="Encrypted">
      Only people who have the passphrase can read this note.
    </Banner>
  );
}

export { BannerWithIcon };
```

</Example>

### Announced

A banner that appears after the page has loaded is not announced to
screen readers unless it takes `announce`. Use `polite` for a message
that can wait until the screen reader finishes speaking, and
`assertive` for a failure the user must know about now.

<Example name="banner/announced">

```tsx
"use client";

import { Banner } from "@lynstack/gom-react/banner";
import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { useState } from "react";

/** A banner that appears when a save fails, and is announced to screen readers at once. */
function BannerAnnounced(): ReactNode {
  const [failed, setFailed] = useState(false);
  return (
    <div className="grid w-full max-w-xl gap-3">
      {failed && (
        <Banner announce="assertive" title="Not saved" variant="destructive">
          The connection was lost. Your changes are still on this device.
        </Banner>
      )}
      <Button
        className="justify-self-start"
        onClick={() => {
          setFailed(true);
        }}
        variant="primary"
      >
        Save
      </Button>
    </div>
  );
}

export { BannerAnnounced };
```

</Example>

## Props

<Props of="BannerProps">

| Prop         | Type                                                   | Default     | Description                                                                                                                                                                                                                                                                                                                            |
| ------------ | ------------------------------------------------------ | ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `children`   | `ReactNode`                                            | Required    | The message: a sentence or two, which may contain a link.                                                                                                                                                                                                                                                                              |
| `variant`    | `"neutral" \| "success" \| "warning" \| "destructive"` | `"neutral"` | The meaning of the message, shown by its color and its icon.                                                                                                                                                                                                                                                                           |
| `layout`     | `"box" \| "strip"`                                     | `"box"`     | Its shape: a `box` in the content, or a `strip` that spans its container from edge to edge, under a header.                                                                                                                                                                                                                            |
| `column`     | `string`                                               | —           | For a `strip`: the width of the page's column, any CSS length, such as `72rem` or `var(--container-page)`. The fill still goes from edge to edge, and the content lines up with a centered column of that width that has 16 px of padding at each side. When omitted, the content goes from edge to edge too. A `box` does not use it. |
| `icon`       | `Readonly<ReactElement>`                               | —           | Your own icon, 20 px at most, in place of the icon of the variant. It is hidden from screen readers: the text carries the meaning. When omitted, the banner renders the icon of its variant. A banner always has an icon.                                                                                                              |
| `title`      | `ReactNode`                                            | —           | A few words that summarize the message, shown above it. It is a paragraph, not a heading. When it is omitted, or a value React renders nothing for, such as `false` or `""`, the banner has no title.                                                                                                                                  |
| `actions`    | `ReactNode`                                            | —           | What the user can do about the message: your own `Button`s, each with `variant="outline"` and `size="sm"`. Usually one, and three at most. When it is omitted, or a value React renders nothing for, the banner has no actions.                                                                                                        |
| `onClose`    | `() => void`                                           | —           | Called when the user clicks the close button, so that your app removes the banner: the banner does not hide itself. Pass it together with `closeLabel`, never alone. When omitted, the banner has no close button.                                                                                                                     |
| `closeLabel` | `string`                                               | —           | The accessible name of the close button. Pass it together with `onClose`, never alone.                                                                                                                                                                                                                                                 |
| `announce`   | `"assertive" \| "polite"`                              | —           | Announces the title and the message to screen readers when the banner appears and when they change: `polite` waits for the screen reader to finish speaking, `assertive` interrupts it. When omitted, nothing is announced: the banner is read where it stands in the page.                                                            |
| `className`  | `string`                                               | —           | Classes for layout only: a margin, a width, or a position in a grid.                                                                                                                                                                                                                                                                   |
| `id`         | `string`                                               | —           | The `id` of the banner's root element, a `<div>`. When omitted, it has none.                                                                                                                                                                                                                                                           |
| `ref`        | `Ref<HTMLDivElement>`                                  | —           | A ref to the banner's root element, a `<div>`, to scroll it into view or to measure it. The banner itself never receives focus.                                                                                                                                                                                                        |
| `data-*`     | `boolean \| number \| string`                          | —           | Any `data-*` attribute, such as `data-testid`. It is set on the component's root element (for an overlay, the element that holds its content), and never replaces an attribute the component sets itself.                                                                                                                              |

</Props>

`BannerProps` is `BannerBaseProps`, every prop above, combined with
`BannerCloseProps`, the rule that `onClose` and `closeLabel` are passed
together or not at all. Both types are exported: a component of yours
that is never dismissed takes `BannerBaseProps` without the two, and
one that adds a close button of its own takes `BannerCloseProps` next
to its own props.

`bannerRecipe` takes `variant`, `layout` and `classNames`, and returns
the classes of each part of a banner.

## Keyboard interactions

| Key                                | Action                                                                            |
| ---------------------------------- | --------------------------------------------------------------------------------- |
| <kbd>Tab</kbd>                     | Moves focus to each action, in the order you pass them, then to the close button. |
| <kbd>Enter</kbd>, <kbd>Space</kbd> | On the close button: calls `onClose`. On an action: activates your button.        |
| <kbd>Escape</kbd>                  | Does nothing: a banner is part of the page, not an overlay.                       |

The banner itself is not focusable, and it does not move focus when it
appears.

## Accessibility

The accessibility (a11y) of a banner is mostly about how its message
reaches screen readers.

- **Role and name.** The banner is a `<div>` with no role. A screen
  reader reads the title, the message, the actions and the close
  button, in that order, where the banner stands in the page. The close
  button's accessible name is `closeLabel`.
- **Icons.** The icon of the variant and your own icon are hidden from
  screen readers (`aria-hidden="true"`). The text carries the meaning:
  "Not saved", not a color or a shape.
- **What is announced.** A banner that is in the page when it loads is
  not announced: the page is read from its start. A banner that appears
  later is announced when it takes `announce`. The title and the
  message are announced, without the buttons, and announced again when
  their text changes. A server-rendered banner with `announce` is not
  announced when the page hydrates.
- **Live region.** The announcement goes through the library's
  announcer ([Announcing a change](../foundations/states.md#announcing-a-change)),
  two visually hidden live regions appended to `<body>`, and not
  through a role on the banner. A modal dialog hides the live regions
  of the page behind it from screen readers, and the announcer's stay
  reachable. This meets WCAG 2.2
  [4.1.3 Status Messages](https://www.w3.org/TR/WCAG22/#status-messages).
- **Focus management.** The banner never receives focus and never moves
  it, when it appears or when it is removed. When the user dismisses a
  banner, the close button is removed while it has focus: if the user
  would lose their place, move focus to the content the banner was
  above.
- **Pattern.** The APG
  [Alert pattern](https://www.w3.org/WAI/ARIA/apg/patterns/alert/)
  describes the same behavior, a message that does not move focus, with
  `role="alert"` on the message itself. A banner does not put that role
  on its root: its text reaches screen readers through the announcer.
- **Motion and forced colors.** The banner does not animate, so reduced
  motion changes only the close button's press effect. In forced-colors
  mode a box is rendered by its border, and a strip by its bottom
  border.
- **Testing.** Tested in Chromium, WebKit and Firefox with Playwright and axe: the content
  of the announcer's live regions after a banner appears, the tab
  order, the close button by pointer and by keyboard, and axe on every
  state in every theme and both color schemes. Not tested with a screen
  reader.

[Icons](../guides/icons.md) has the icon size for each component.
[Accessibility](../guides/accessibility.md) says what is tested across
every component, and what is not.

### Limitations

- **No auto-dismiss.** A banner never hides itself. For a message that
  goes away, use a [Toast](toast.md).
- **No enter or exit animation.** A banner appears and is removed at
  once, and pushes down the content after it. If it can appear while
  the user types, place it above the field, or reserve its space.
- **Always an icon.** `icon` takes an element: a banner cannot be
  rendered without an icon.
- **No exported icons.** The four variant icons and the cross are
  internal. Pass your own icon when you need another.
- **Outline actions only, three at most.** Only the `outline` button
  variant is measured for contrast on the fill of every banner. A
  banner holds no form.
- **Four variants.** There is no variant in your app's `primary` color.
- **One size.** There is no `size` prop.
- **A strip aligns to a centered column only**, one with 16 px of
  padding at each side. For another layout, place the strip inside the
  column of your page.
- **No role on the root.** Assistive technology that looks for
  `role="alert"` or `role="status"` on the banner itself does not find
  one.

</Guide>

<Spec>

## Spec

This reference is for contributors who change the component: its
structure, and every value it is rendered with.

### Form

[Props](../architecture.md#props-or-parts): a banner is one thing. Its
message is its content, and its title, its actions and the name of its
close button are props, so that a close button with no accessible name
fails to compile. A box and a strip are one component, by `layout`:
they have the same parts and differ by their shape alone. The recipe is
`@lynstack/gom-core/banner`, and the component
`@lynstack/gom-react/banner`.

It is built on no part of Ark UI: a `<div>` and a `<button>` are native
elements ([TypeScript and React](../conventions.md#typescript-and-react)).

### Parts

| Part     | Description                                                                               |
| -------- | ----------------------------------------------------------------------------------------- |
| `Banner` | The box or the strip, with its icon, its text, the app's own actions and the close button |

- The icon of the variant is rendered by the component, one shape for
  each variant, so that a banner differs from another without its
  color, and the same meaning has the same icon in every app. It is
  hidden from screen readers.
- The app's own icon is rendered in the same place, a `<span>` of 20 px
  that is hidden from screen readers, in the color of the variant's
  icon. Color is then not the only signal only when that icon is a
  status icon: an icon for the subject of the banner, such as a lock,
  leaves the meaning to the text.
- The part that holds the variant's icon is `indicator`, and `icon` is
  the cross, as in a dialog's recipe: the prop `icon` fills
  `indicator`.
- The title is a `<p>` at weight 600, and not a heading: the component
  cannot know where a banner stands in the outline of a page.
- An action is the app's own [Button](button.md), `outline` and `sm`:
  its fill is `card`, so its label and its border have their contrast
  on its own fill on every variant. The banner gives the actions a
  container, and sets them 8 px apart, in the order the app passes
  them: nothing else.
- The close button is rendered by the component, as a dialog's is, and
  named by the app. It follows the actions in the DOM, so that
  <kbd>Tab</kbd> reaches them first.
- Shared code: the names and the colors of the variants are a badge's
  (`tone-parts.ts` of the core), and the close button and its cross are
  a dialog's (`close-parts.ts` of the core, `close-icon.tsx` of the
  React package).
- No animation changes the banner's size: it would change a size over
  time, which [no component does](../foundations/motion.md#what-may-change).

### Size

One size, with no `size` prop.

| What    | A box                                                                                                                                                    | A strip                                                                |
| ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| Shape   | As wide as its container, with a 1 px border all round: 46 px tall on one line                                                                           | As wide as its container, with a 1 px border at the bottom: 45 px tall |
| Padding | 12 px above and below, 16 px at each side                                                                                                                | The same                                                               |
| Corner  | 14 px, a popover's                                                                                                                                       | None                                                                   |
| Icon    | 20 px, level with the first line, 12 px before the text                                                                                                  | The same                                                               |
| Title   | 14 px on a 20 px line, at weight 600                                                                                                                     | The same                                                               |
| Message | 14 px on a 20 px line, at weight 400, 2 px below the title                                                                                               | The same                                                               |
| Action  | 12 px below the text. Where the banner's content has 448 px: at the end of the first line, 16 px after the text, centered on that line                   | The same                                                               |
| Close   | A square of 32 px with a corner of 10 px and a cross of 16 px, 8 px from the end of the banner, centered on the first line, 12 px after what precedes it | The same                                                               |

- A strip spans its container from edge to edge: the app places it
  directly under a header, with no margin around it. Its text starts at
  the start, 16 px in, and is not centered.
- With `column` the padding at each side of a strip is what the column
  leaves of its width, and 16 px more: the content is as wide as that of
  a column of that width. The component passes the width as the variable
  `--banner-column`, which the recipe reads. In a strip narrower than
  the column the padding is 16 px.
- The layout follows the banner's own width, by a container query
  (`@md:`), and not the viewport's: a banner in a narrow card on a wide
  page has its action below its text. So it is a block, as wide as its
  container. In a row or a column that does not stretch it, it has no
  width of its own, and the app gives it one with `className`. The
  recipes' test reads a container query as any other variant.
- At the end of the line, negative margins on the action take back the
  height it has over the line, so a banner of one line with an action
  is 46 px tall too.
- Several actions sit in a row, 8 px apart. At the end of the line they
  take half of it at most, which leaves the text the other half:
  buttons too long for it wrap, from the end, 8 px below one another.
  Below the text they start where the text does, and wrap the same way.
- On touch screens (`pointer: coarse`) the close button is 44 px, 4 px
  from the end of the banner and 8 px after what precedes it, and fills
  the height of a banner of one line. The action is the app's button,
  44 px tall there, and at the end of a line its margins take back
  12 px above and below.
- At 320 px the text wraps, and the action sits below it, in a box and
  in a strip. Nothing scrolls horizontally.
- A word too long for its line breaks. No Vietnamese diacritic (stacked
  tone mark) is clipped, on any line: nothing in a banner clips. In a
  title, the marks over Ấ and under Ự are together 1 px taller than its
  line, and overflow into the padding around it.
- The cross is a dialog's, drawn on 20 px and shown at 16 px. Its
  stroke does not scale with it, and stays 1.5 px wide.
- An app positions a banner with `className`, which
  [adds only layout](../conventions.md#classes).

### Colors

The default is `neutral`, so that a color is an explicit choice.

| Variant       | Fill of a box                   | Fill of a strip                            | Text, icon and cross                              |
| ------------- | ------------------------------- | ------------------------------------------ | ------------------------------------------------- |
| `neutral`     | None, with a border in `border` | `muted`, with a bottom border in `border`  | `foreground`, with the icon in `muted-foreground` |
| `success`     | `success`                       | `success`, with the same border            | `success-foreground`                              |
| `warning`     | `warning`                       | `warning`, with the same border            | `warning-foreground`                              |
| `destructive` | `destructive` at 10%            | `destructive` at 10%, with the same border | `destructive`                                     |

| What           | Value                                           |
| -------------- | ----------------------------------------------- |
| Close, hovered | `accent`, with the cross in `accent-foreground` |
| Close, focused | The focus ring, in `ring`                       |

- These are a badge's colors, and each pair of text on a fill is one
  that the themes already measure for contrast. The tint is measured
  over the page, a card and a popover, which are the surfaces a banner
  is rendered on.
- A neutral strip has a fill, `muted`, which separates the band from
  the page and from the header above it: a bottom border alone would
  read as a divider of the page. `foreground` and `muted-foreground`
  are measured on `muted` already. It is also the quiet strip for
  something in progress, with the app's own icon.
- One pair is specific to the banner: the focus ring of the close
  button is rendered on the fill of the banner, and `ring` is otherwise
  measured on the three surfaces alone. The build adds `ring` on
  `success`, on `warning`, on `muted` and on `destructive` at 10% to
  the measured pairs, at 3:1. Measured with the core's color
  functions, the lowest of them is 4.89:1, in teal light on the
  tint over the page.
- `neutral` has a border and no fill, and the other three a fill and no
  visible border, as a badge has. The border of their box is present
  and transparent, so that forced-colors mode renders every box as a
  box.
- The bottom border of a strip is in `border` on every variant: a pale
  fill next to a pale page would else end in no line.
- A banner is not an overlay, so it has no shadow
  ([Design principles](../foundations/design-principles.md)).
- Color is not the only signal: each variant has its icon, and a banner
  always has text. The app's own icon is rendered in the color of the
  variant's icon.

### States

Of the [states](../foundations/states.md), those that apply:

| State                      | What the user sees                               | What happens                            |
| -------------------------- | ------------------------------------------------ | --------------------------------------- |
| At rest                    | The banner, its icon and its text                | Nothing                                 |
| Close, hovered             | A fill in `accent` under the cross, over 150 ms  | Nothing                                 |
| Close, focused             | The [focus ring](../foundations/states.md#focus) | Nothing                                 |
| Close, pressed             | The button scales to 0.97 over 120 ms            | `onClose` is called                     |
| Appearing, with `announce` | The banner, at once                              | Its title and its message are announced |

- **A banner does not hide itself.** `onClose` asks, and the app
  removes the banner from the page. So the app also knows that it was
  dismissed, and does not show it again.
- **A banner moves no focus**, when it appears or when it is removed.
  The close button is removed while it has focus, and where focus goes
  then is the app's decision.
- **A banner pushes down what follows it** when it appears, at once.
  An app that shows one while the user types places it above the
  field, out of the way of the caret, or reserves its space.
- With reduced motion the close button does not scale when pressed.
  Nothing else animates.
- In forced-colors mode a box is rendered by its border, a strip by its
  bottom border, and the close button by its cross and, when focused,
  its ring.
- Selected, loading (`busy`), disabled, invalid, empty and failed do
  not apply to the banner. A banner that is no longer true is removed
  from the page, and an action that is in progress is `busy` on the
  app's own button.

### Announcing

What a banner announces to screen readers, and when:

| The banner                                        | `announce`  | A screen reader                                       |
| ------------------------------------------------- | ----------- | ----------------------------------------------------- |
| Is in the page when it loads                      | Omitted     | Reads it where it stands                              |
| Appears, and can wait: saved, something new       | `polite`    | Announces its text after it finishes speaking         |
| Appears, and cannot wait: a failure, work at risk | `assertive` | Announces its text at once, interrupting what it says |

- **The root has no role**, neither `status` nor `alert`. Its text is
  announced by the announcer of the core, the one way to announce
  ([Announcing a change](../foundations/states.md#announcing-a-change)):
  a Toast uses it too.
- There are three reasons. An open dialog or sheet hides the page's
  live regions from screen readers, and a banner that appears behind
  one, when a save fails, must still be announced. A role on the root
  would announce its buttons with its text, and announce all of it
  again when a button enters the loading state. And the text is then
  announced once, by one mechanism, whether a banner or a toast holds
  it.
- What is announced is the text of the `words` part: the title, then
  the message, as one line with a space between them. It is announced
  when the banner appears, and again when that text changes, and not
  when the banner renders again with the same text. So a title reads
  well before its message: "Not saved", then the sentence.
- A banner that is given `announce` after it was rendered without it
  announces its text then.
- `assertive` is for what the user must know now. A screen reader stops
  speaking for it, so a banner that only reports a success is `polite`.
- A server-rendered banner with `announce` is not announced when the
  page loads: the page is read from its start. The announcer announces
  what it is given, so the banner tells the two cases apart itself: it
  announces nothing for what it hydrates, and mounts the announcer's
  regions when it renders. It tells them apart by asking React, which
  renders once as the server did when it hydrates a page
  (`taken-over.ts` of the React package). In an app that renders in the
  browser only, a banner of the first render is announced.
- This meets [Status Messages](https://www.w3.org/TR/WCAG22/#status-messages)
  of WCAG, which asks that a message that receives no focus reach
  screen readers through a role or a property: the announcer's own
  regions carry them. The [alert pattern](https://www.w3.org/WAI/ARIA/apg/patterns/alert/)
  is the same idea with the role on the message itself.
- What a test reads of what was announced is `said` (`said.ts` of the
  React package).

### Text

`title`, the message, and `closeLabel`. The component ships no built-in
text. The label of an action is the app's own button's.

### Cases

Each [case](../development.md#what-checks-a-components-styles) is
rendered in every theme and both color schemes. The examples of this
page are in English, and the others in
[Vietnamese](../foundations/language.md#vietnamese):

- the examples of this page: `banner/variants`, `banner/with-title`,
  `banner/with-action`, `banner/with-actions`, `banner/closed`,
  `banner/strip`, `banner/with-icon`, `banner/announced`, and
  `banner/passing`, what not to do;
- one for each variant, with a title, an action and the close button:
  `banner/neutral` to `banner/destructive`;
- one strip for each variant, the same: `banner/strip-neutral` to
  `banner/strip-destructive`;
- `banner/strip-in-column`, a strip over a page with a narrower column;
- `banner/stacked-accents`, with the Vietnamese diacritics (stacked
  tone marks) Ấ, Ễ, ỗ and ự in a title and in a message that wraps;
- `banner/long-word`, in a narrow column, with a word longer than its
  line, which breaks;
- `banner/in-a-card`, where the action sits below the text by the width
  of the card, not of the viewport;
- `banner/two-actions`, on one line at the end of the first,
  `banner/three-actions`, too long for half of a line, and
  `banner/three-actions-in-a-card`, with the same three below the text;
- `banner/announced-at-load`, a server-rendered banner with `announce`,
  of which nothing is announced.

The contract test (`apps/site/browser/banner.test.ts`) clicks the close
button, by pointer and by keyboard, and asserts its ring on each fill,
its 44 px on touch screens, where the action sits at 320 px, at a
desktop width and as the banner's own width crosses 448 px, where
several actions sit and wrap, and what the announcer's regions hold
once a banner has appeared, and once the browser has hydrated a
server-rendered one.

</Spec>

</Views>
