# Spinner

A spinner is an indeterminate loading indicator: a ring that spins
while work of unknown duration is in progress, such as a save, a check
or a connection. It always sits next to text that says what is loading.
It is decorative: it is not interactive, and it is hidden from screen
readers.

<Import of="spinner">

```tsx
import { Spinner } from "@lynstack/gom-react/spinner";
```

</Import>

<Views>

<Guide>

<Example name="spinner/beside-a-word">

```tsx
import type { ReactNode } from "react";
import { Spinner } from "@lynstack/gom-react/spinner";

/** A spinner before the text that says what is loading. It takes the color of that text. */
function SpinnerBesideAWord(): ReactNode {
  return (
    <p className="flex items-center gap-2 text-sm text-muted-foreground">
      <Spinner />
      Saving…
    </p>
  );
}

export { SpinnerBesideAWord };
```

</Example>

## Usage

```tsx
import { Button } from "@lynstack/gom-react/button";
import { Spinner } from "@lynstack/gom-react/spinner";

function SaveButton({
  saving,
  onSave,
}: {
  saving: boolean;
  onSave: () => void;
}) {
  return (
    <Button busy={saving} onClick={onSave} variant="primary">
      {saving && <Spinner />}
      {saving ? "Saving…" : "Save changes"}
    </Button>
  );
}
```

- Always pair a spinner with text that says what is loading:
  "Saving…", "Checking for changes…". The ring alone says only that
  something is in progress, and with reduced motion it does not spin.
- A spinner takes the color of the text around it (`currentColor`), so
  it has no variant: the label of a button on its fill, a muted line,
  the label of a badge.
- Place it where an icon would be, before the text, at the size of the
  icon it replaces, so that nothing shifts when it appears and
  disappears:

  | `size` | Width and height | Replaces the icon of                                  |
  | ------ | ---------------- | ----------------------------------------------------- |
  | `sm`   | 14 px            | A badge                                               |
  | `md`   | 16 px            | A button, an icon button of size `sm`, a line of text |
  | `lg`   | 20 px            | An icon button of size `md` or `lg`, a banner         |

- A spinner is hidden from screen readers. The text next to it is read
  where it stands, and your app
  [announces](../foundations/states.md#announcing-a-change) when the
  work finishes or fails.

### When to use

- For work the user started whose duration is unknown: in the button
  that started it, which is in the loading state (`busy`), in a badge,
  in a banner, or next to a line of text.

### When not to use

- For content that is loading in place, use a [Skeleton](skeleton.md),
  which keeps the layout of the content.
- For work whose progress is known, such as an upload, use a
  [ProgressBar](progress-bar.md).
- Without text. A spinner alone says nothing to a screen reader, and
  nothing on screen when motion is reduced.

### Do and don't

<Rules>

<Do example="spinner/in-a-button">

**Do** put the spinner where the button's icon was, and change the
label to say what is loading.

</Do>

<Dont example="spinner/alone">

**Don't** show a spinner with no text. The ring does not say what the
user is waiting for, and it does not spin with reduced motion.

</Dont>

</Rules>

## Examples

### In a button

A [Button](button.md) in the loading state (`busy`) renders no spinner
of its own, because the work may belong to another button next to it.
Put the spinner in the button that started the work, in place of its
icon, and change the label.

<Example name="spinner/in-a-button">

```tsx
"use client";

import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { Spinner } from "@lynstack/gom-react/spinner";
import { useState } from "react";

/** A disk, your own icon: 16 px, the size of the spinner that replaces it. */
function saveIcon(): ReactNode {
  return (
    <svg
      aria-hidden="true"
      className="size-4 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      viewBox="0 0 16 16"
    >
      <path d="M3 2.75h8l2.25 2.25v8.25H3z" />
      <path d="M5.5 2.75v3.5h4.5v-3.5M5.5 13.25v-4h5v4" />
    </svg>
  );
}

/** While the save is in progress, the spinner replaces the icon and the label says so. */
function SpinnerInAButton(): ReactNode {
  const [saving, setSaving] = useState(false);
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button
        busy={saving}
        onClick={() => {
          setSaving(true);
        }}
        variant="primary"
      >
        {saving ? <Spinner /> : saveIcon()}
        {saving ? "Saving…" : "Save changes"}
      </Button>
      <Button
        disabled={!saving}
        onClick={() => {
          setSaving(false);
        }}
      >
        Stop
      </Button>
    </div>
  );
}

export { SpinnerInAButton };
```

</Example>

### In an icon button

An [IconButton](icon-button.md) of size `md` or `lg` has a 20 px icon,
so its spinner is `lg`. Its `label` says what is loading, and its
tooltip shows that label.

<Example name="spinner/in-an-icon-button">

```tsx
"use client";

import { Button } from "@lynstack/gom-react/button";
import { IconButton } from "@lynstack/gom-react/icon-button";
import type { ReactNode } from "react";
import { Spinner } from "@lynstack/gom-react/spinner";
import { useState } from "react";

/** A download arrow, your own icon: 20 px, the size of the spinner that replaces it. */
function downloadIcon(): ReactNode {
  return (
    <svg
      aria-hidden="true"
      className="size-5"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      viewBox="0 0 16 16"
    >
      <path d="M8 2.5v8m0 0 3-3m-3 3-3-3M3 13.5h10" />
    </svg>
  );
}

/** The spinner is the size of the icon it replaces, and the button's accessible name says what is loading. */
function SpinnerInAnIconButton(): ReactNode {
  const [downloading, setDownloading] = useState(false);
  return (
    <div className="flex flex-wrap items-center gap-3">
      <IconButton
        busy={downloading}
        label={downloading ? "Downloading…" : "Download"}
        onClick={() => {
          setDownloading(true);
        }}
        variant="outline"
      >
        {downloading ? <Spinner size="lg" /> : downloadIcon()}
      </IconButton>
      <Button
        disabled={!downloading}
        onClick={() => {
          setDownloading(false);
        }}
      >
        Stop
      </Button>
    </div>
  );
}

export { SpinnerInAnIconButton };
```

</Example>

### In a badge and in a banner

A [Badge](badge.md) has a 14 px icon, so its spinner is `sm`. A
[Banner](banner.md) takes an `lg` spinner, 20 px, as its `icon`:
`icon={<Spinner size="lg" />}`.

<Example name="spinner/in-a-badge">

```tsx
import { Badge } from "@lynstack/gom-react/badge";
import type { ReactNode } from "react";
import { Spinner } from "@lynstack/gom-react/spinner";

/** A status that is still pending: the spinner is the badge's icon, at 14 px. */
function SpinnerInABadge(): ReactNode {
  return (
    <Badge>
      <Spinner size="sm" />
      Connecting
    </Badge>
  );
}

export { SpinnerInABadge };
```

</Example>

## Props

<Props of="SpinnerProps">

| Prop        | Type                          | Default | Description                                                                                                                                                                                                |
| ----------- | ----------------------------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `size`      | `"sm" \| "md" \| "lg"`        | `"md"`  | Its width and height, which match the icon it replaces: `sm`, 14 px, in a badge; `md`, 16 px, in a button and next to a line of text; `lg`, 20 px, in an icon button of size `md` or `lg` and in a banner. |
| `className` | `string`                      | —       | Classes for layout only: a margin, or a position in a row or a grid.                                                                                                                                       |
| `id`        | `string`                      | —       | The `id` of the `<svg>`. When omitted, it has none.                                                                                                                                                        |
| `ref`       | `Ref<SVGSVGElement>`          | —       | A ref to the `<svg>`, to measure it or to find it.                                                                                                                                                         |
| `data-*`    | `boolean \| number \| string` | —       | Any `data-*` attribute, such as `data-testid`. It is set on the component's root element (for an overlay, the element that holds its content), and never replaces an attribute the component sets itself.  |

</Props>

`spinnerRecipe` takes `size` and `className` and returns the classes of
the ring.

## Keyboard interactions

| Key            | Action                                  |
| -------------- | --------------------------------------- |
| <kbd>Tab</kbd> | Skips the spinner. It is not focusable. |

## Accessibility

A spinner is decorative, so its accessibility (a11y) comes from the
text next to it.

- **Role and name.** A spinner is an `<svg>` with
  `aria-hidden="true"`, as a decorative icon is. It has no role and no
  accessible name: it is not exposed as an image, a `progressbar` or a
  `status`. The text next to it is read where it stands.
- **What is announced.** Nothing. A spinner has no live region. Your
  app announces when the work finishes, and when it fails, through the
  [announcer](../foundations/states.md#announcing-a-change).
- **Reduced motion.** With `prefers-reduced-motion` the ring is static,
  with a quarter of it rendered stronger. The text next to it still
  says that work is in progress, which is why a spinner never stands
  alone.
- **Forced colors.** The ring is rendered in the system text color, as
  an icon is.
- **Pattern.** No pattern of the
  [ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/patterns/)
  applies: a spinner is decoration next to text.
- **Open question.** A spinner that the page starts by itself and that
  spins for more than five seconds next to other content. WCAG 2.2
  [2.2.2 Pause, Stop, Hide](https://www.w3.org/TR/WCAG22/#pause-stop-hide)
  asks for a way to pause or stop such motion unless it is essential,
  and its note accepts the animation of a loading phase as essential
  when no interaction can happen during that phase. Reduced motion
  stops the spinner. A wait that long is better shown as progress, in a
  [ProgressBar](progress-bar.md).
- **Testing.** Tested in Chromium, WebKit and Firefox with Playwright and axe: the spinner
  is absent from the accessibility tree, <kbd>Tab</kbd> skips it, it is
  static with reduced motion, and every state passes axe in every theme
  and both color schemes. Not tested with a screen reader.

[Accessibility](../guides/accessibility.md) says what is tested across
every component, and what is not.

### Limitations

- **No accessible name.** A spinner cannot stand alone: there is no
  `label` prop. Put text next to it.
- **Indeterminate only.** A spinner shows no progress: a
  [ProgressBar](progress-bar.md) does.
- **No page-level spinner.** The largest size is 20 px. A page that is
  loading shows its layout, with [Skeleton](skeleton.md)s.
- **No color prop.** A spinner takes the color of the text around it.

</Guide>

<Spec>

## Spec

This reference is for contributors who change the component: its
structure, and every value it is rendered with.

### Form

[Props](../architecture.md#props-or-parts): a spinner is one element.
The recipe is `@lynstack/gom-core/spinner`, and the component
`@lynstack/gom-react/spinner`.

`busy` on a [Button](button.md) renders no spinner: the app puts one in
the button whose work is in progress.

### Parts

One element, an `<svg>`, with no part. Inside it are a ring, and a
quarter of that ring rendered over it, which is what the eye sees
rotate.

### Colors

| What                      | Value                           |
| ------------------------- | ------------------------------- |
| The quarter that rotates  | The color of the text around it |
| The ring it rotates along | That color at 25%               |

- No token is named: the color is the text's (`currentColor`), which
  the themes already measure against each surface text is rendered on.
  So the quarter has the contrast of the text next to it.
- The ring at 25% is decoration: the quarter alone shows the rotation.

### Size

| `size` | Width and height | Stroke  | Replaces the icon of                                  |
| ------ | ---------------- | ------- | ----------------------------------------------------- |
| `sm`   | 14 px            | 1.75 px | A badge                                               |
| `md`   | 16 px            | 2 px    | A button, an icon button of size `sm`, a line of text |
| `lg`   | 20 px            | 2.5 px  | An icon button of size `md` or `lg`, a banner         |

- The stroke is an eighth of the width, with round caps. The ring sits
  1/16 of the width inside its box, so that it is not clipped as it
  rotates.
- It never shrinks in a row (`shrink-0`), and the gap to the text is
  that of the control it sits in.
- The size has a name, `sm`, `md` or `lg`, as a size has in every
  component, and `md` is the default, as it is everywhere. The name is
  that of a size of a spinner, not of the control it sits in: an icon
  button of size `md` has a 20 px icon, which an `lg` spinner replaces.

### Motion

| What              | Duration                                                       |
| ----------------- | -------------------------------------------------------------- |
| One full rotation | 800 ms, at a linear speed, for as long as the spinner is shown |

- It animates `rotate` alone ([Motion](../foundations/motion.md#what-may-change)).
- It is one of the three infinite animations, with a
  [Skeleton](skeleton.md)'s and the line over a busy
  [DataTable](data-table.md): each shows work in progress, and stops
  when the work does.
- With `prefers-reduced-motion` the stylesheet's rule ends the
  animation at once, and the ring is static, with its quarter at the
  top right.

### States

A spinner has one state: spinning. It is not a control, so hovered,
focused, pressed, selected, loading (`busy`), disabled and invalid do
not apply, and touch screens (`pointer: coarse`) change nothing. In a
control that is dimmed, it is dimmed with it.

### Text

None. The text next to it is the app's own.

### Cases

Each [case](../development.md#what-checks-a-components-styles) is
rendered in every theme and both color schemes:

- the examples of this page: `spinner/beside-a-word`,
  `spinner/in-a-button`, `spinner/in-an-icon-button`,
  `spinner/in-a-badge`, and `spinner/alone`, which shows what not to
  do;
- one for each size, next to text of the size it sits in:
  `spinner/size-sm`, `spinner/size-md`, `spinner/size-lg`;
- `spinner/on-each-fill`: in a button of each variant, which renders it
  in each color a button's label has;
- `spinner/in-a-banner`, as the banner's icon.

The contract test (`apps/site/browser/spinner.test.ts`) asserts that it
rotates, that it is static with reduced motion, and that it is absent
from the accessibility tree.

</Spec>

</Views>
