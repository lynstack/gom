# ProgressBar

A progress bar shows how much of a piece of work is done, in percent: an
upload, a download, an import. For work of unknown duration, use a
[Spinner](spinner.md).

<Import of="progress-bar">

```tsx
import { ProgressBar } from "@lynstack/gom-react/progress-bar";
```

</Import>

<Views>

<Guide>

<Example name="progress-bar/uploading">

```tsx
import { ProgressBar } from "@lynstack/gom-react/progress-bar";
import type { ReactNode } from "react";

/** An upload: the text above the bar says what is in progress, and how far it is. */
function ProgressBarUploading(): ReactNode {
  return (
    <div className="grid w-full max-w-80 gap-1.5 text-sm">
      <div className="flex justify-between gap-3">
        <span className="truncate">report-december.pdf</span>
        <span className="shrink-0 text-muted-foreground tabular-nums">62%</span>
      </div>
      <ProgressBar label="Uploading report-december.pdf" value={62} />
    </div>
  );
}

export { ProgressBarUploading };
```

</Example>

## Anatomy

A progress bar has three parts, and you write none of them.

<Anatomy of="progress-bar" example="progress-bar/uploading">

| Part       | From             | Element    | Description                                                                          |
| ---------- | ---------------- | ---------- | ------------------------------------------------------------------------------------ |
| `root`     | `<ProgressBar>`  | `div`      | The whole bar, 6 px tall and as wide as its container.                               |
| `range`    | `value`          | `div`      | What is done, filled from the start of the bar.                                      |
| `progress` | `label`, `value` | `progress` | The browser's own element, over the bar and not visible: what a screen reader reads. |

```tsx
<ProgressBar label="…" value={…} />
```

</Anatomy>

## Usage

```tsx
import { ProgressBar } from "@lynstack/gom-react/progress-bar";

<ProgressBar label="Uploading report.pdf" value={62} />;
```

- Write what is in progress, and how far it is, beside the bar. The bar
  shows neither: its `label` is read by screen readers only.
- `label` names the work, "Uploading report.pdf", so that two bars on a
  page have two names.
- `value` is a percent. For bytes, pass `(loaded / total) * 100`.
- Never move a bar back, and do not let it wait at 100: when the work is
  done, replace it with the result.
- The bar is as wide as its container. In a row, give it its share with
  `className="flex-1"`: it has no width of its own.

### When to use

- For work of more than about a second whose progress your app knows.

### When not to use

- For work whose progress you do not know, use a [Spinner](spinner.md).
  Do not invent a value.
- For content that is loading in its place, use a
  [Skeleton](skeleton.md).
- For a measure that is not work, such as the space used on a disk,
  render your own `<meter>`: a progress bar tells a screen reader that
  something is under way.

### Do and don't

<Rules>

<Do example="progress-bar/uploading">

**Do** write what is in progress and how far it is, beside the bar.

</Do>

<Dont example="progress-bar/alone">

**Don't** leave a bar alone. The label is not shown, so nobody who sees
the bar knows what it is about.

</Dont>

</Rules>

## Examples

### Paused

While the work is held, by the user or by a lost connection, pass
`variant="neutral"`, and say so in the text. The color alone says
nothing to someone who does not see it.

<Example name="progress-bar/paused">

```tsx
"use client";

import { Button } from "@lynstack/gom-react/button";
import { ProgressBar } from "@lynstack/gom-react/progress-bar";
import type { ReactNode } from "react";
import { useState } from "react";

/** An upload that the user can hold: the bar turns neutral, and the text says that it is paused. */
function ProgressBarPaused(): ReactNode {
  const [paused, setPaused] = useState(true);
  return (
    <div className="grid w-full max-w-80 gap-3 text-sm">
      <div className="grid gap-1.5">
        <span className="tabular-nums">
          {paused ? "Paused at 35%" : "Uploading, 35%"}
        </span>
        <ProgressBar
          label="Uploading meeting.mp4"
          value={35}
          variant={paused ? "neutral" : "primary"}
        />
      </div>
      <Button
        className="justify-self-start"
        onClick={() => {
          setPaused(!paused);
        }}
        size="sm"
      >
        {paused ? "Resume" : "Pause"}
      </Button>
    </div>
  );
}

export { ProgressBarPaused };
```

</Example>

## Props

<Props of="ProgressBarProps">

| Prop        | Type                          | Default     | Description                                                                                                                                                                                               |
| ----------- | ----------------------------- | ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `label`     | `string`                      | Required    | The accessible name: what is in progress, "Uploading report.pdf". It is not shown: write what a user sees beside the bar.                                                                                 |
| `value`     | `number`                      | Required    | How much is done, in percent, 0 to 100. A value outside is taken to the nearer end, and `NaN`, which 0 of 0 gives, to 0.                                                                                  |
| `variant`   | `"primary" \| "neutral"`      | `"primary"` | The color of what is done: `primary` while the work goes on, `neutral` while it is held, such as a paused upload. The color alone says nothing: say that it is held in the text beside the bar.           |
| `className` | `string`                      | —           | Classes for layout only: margin, width, grid placement. In a row, give the bar its share: `flex-1`.                                                                                                       |
| `id`        | `string`                      | —           | The `id` of the bar. When omitted, it has none.                                                                                                                                                           |
| `ref`       | `Ref<HTMLDivElement>`         | —           | A ref to the bar, a `<div>`.                                                                                                                                                                              |
| `data-*`    | `boolean \| number \| string` | —           | Any `data-*` attribute, such as `data-testid`. It is set on the component's root element (for an overlay, the element that holds its content), and never replaces an attribute the component sets itself. |

</Props>

A progress bar takes no `children`. It also accepts `data-*`, which go
to the bar.

`progressBarRecipe`, exported beside the component, takes `variant` and
`classNames`, and returns the class names of each part. The `range` is as
wide as the bar: set its `translate` yourself, `-38%` at 62%.

## Keyboard interactions

None: a progress bar is not interactive, and <kbd>Tab</kbd> skips it.

## Accessibility

Accessibility (a11y) of the progress bar:

- **Role and name.** It is a native `<progress>`, so its role is
  `progressbar`, named by `label`, with its value in whole percents.
- **What is announced.** Nothing. A screen reader reads the bar when the
  user reaches it. Your app announces when the work finishes, and when
  it fails, through the
  [announcer](../foundations/states.md#announcing-a-change), and not each
  percent.
- **Contrast.** What is done is in a color of text, at least 4.5:1 on
  the surface around the bar. The rest of the bar is a faint line, as a
  divider is: the text beside the bar says how far the work is.
- **Reduced motion.** With `prefers-reduced-motion` the bar changes at
  once.
- **Forced colors.** The bar has an outline, and what is done is in the
  system text color. The two variants look the same there: the text
  beside the bar tells them apart.

Automated tests cover the role, the name and the value, the width of what
is done, reduced motion, forced colors and axe on every state. Not tested
with a screen reader.

### Limitations

- **No indeterminate kind.** Use a [Spinner](spinner.md).
- **No text of its own**: no percent, no time left.
- One height, 6 px, and no `size` prop.
- It fills from left to right only: the library has no right-to-left
  support yet.

</Guide>

<Spec>

## Spec

This section is for contributors who change the component: what it is
made of, and each value it renders with.

### Form

[Props](../architecture.md#props-or-parts): a progress bar is one thing.
The recipe is `@lynstack/gom-core/progress-bar`, and the component
`@lynstack/gom-react/progress-bar`. It holds no state, so a server can
render it.

A native `<progress>` lies over the bar at an opacity of 0, and the bar
that the eye sees is drawn under it. Drawn by a browser, a `<progress>`
has parts that each engine names in its own way, and its fill has a
width, which [no animation may change](../foundations/motion.md#what-may-change).
The parts have the names of Ark UI's progress, and `progress` is a name
of our own.

### Parts

| Part     | Description                                                      |
| -------- | ---------------------------------------------------------------- |
| Bar      | The whole of the work. It cuts what stands outside it            |
| Range    | As wide as the bar, and before its start by what is left to do   |
| Progress | The native `<progress>`, as large as the bar, at an opacity of 0 |

### Colors

| `variant` | What is done       | What is left |
| --------- | ------------------ | ------------ |
| `primary` | `primary`          | `border`     |
| `neutral` | `muted-foreground` | `border`     |

`primary` and `muted-foreground` are measured on each surface already
([Contrast](../foundations/color.md#contrast)). Neither is measured on
`border`, which a theme may give an opacity.

### Size

6 px tall, with round ends, and as wide as its container.

### Motion

| What                | Duration           |
| ------------------- | ------------------ |
| A new value         | 200 ms, `ease-out` |
| A change of variant | 150 ms             |

It moves by `translate` alone, and lays nothing out again
([Motion](../foundations/motion.md#what-may-change)).

### States

None of the [states](../foundations/states.md) of a control applies.
Between 0 and 100 it is filled to its value; at 0 it is empty, and at 100
full.

### Text

`label` is a prop, and is not rendered. The component ships no built-in
text.

### Cases

Each [case](../development.md#what-checks-a-components-styles) is
rendered in every theme and both color schemes. The examples of this
page have their text in English, and every other case in
[Vietnamese](../foundations/language.md#vietnamese):

- the examples of this page: `progress-bar/uploading`,
  `progress-bar/paused`, and `progress-bar/alone`, what not to do;
- `progress-bar/values`, at 0, 1, 50, 99 and 100;
- `progress-bar/on-a-card`, both variants on `card`;
- `progress-bar/changing`, whose value a press changes, for the contract
  test of its motion.

</Spec>

</Views>
