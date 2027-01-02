# Slider

A slider picks one number from a range by feel: a reading speed, a
volume. For an exact number, use a [TextField](text-field.md).

<Import of="slider">

```tsx
import { Slider } from "@lynstack/gom-react/slider";
```

</Import>

<Views>

<Guide>

<Example name="slider/speed">

```tsx
"use client";

import type { ReactNode } from "react";
import { Slider } from "@lynstack/gom-react/slider";
import { useState } from "react";

/** The speed at first. */
const OPENS_AT = 1.15;

/** The reading speed: the app keeps `value` in state, and writes it with its unit in `valueText`. */
function SliderSpeed(): ReactNode {
  const [speed, setSpeed] = useState(OPENS_AT);
  return (
    <Slider
      className="w-full max-w-80"
      label="Reading speed"
      max={2}
      min={0.5}
      onValueChange={setSpeed}
      step={0.05}
      value={speed}
      valueText={`${speed}×`}
    />
  );
}

export { SliderSpeed };
```

</Example>

## Anatomy

A slider has eleven parts, and you write one component, `<Slider>`. The
native input is over the others and not visible.

<Anatomy of="slider" example="slider/with-description">

| Part          | From                          | Element              | Description                                                                                          |
| ------------- | ----------------------------- | -------------------- | ---------------------------------------------------------------------------------------------------- |
| `root`        | `<Slider>`                    | `label`              | The column, as wide as its container. It holds every word of the slider.                             |
| `text`        |                               | `span`               | The first line: the label at its start, the value at its end.                                        |
| `label`       | `label`                       | `span`               | What the slider sets. It alone is the accessible name.                                               |
| `valueText`   | `valueText`                   | `span`               | The value as text. A screen reader reads it from the input.                                          |
| `helperText`  | `description`                 | `span`               | Help text. The slider is described by it.                                                            |
| `control`     |                               | `span`               | What takes the pointer: 24 px tall, 44 px on touch screens.                                          |
| `track`       |                               | `span`               | The whole range.                                                                                     |
| `range`       | `value`                       | `span`               | The filled part, from the start to the value.                                                        |
| `rail`        |                               | `span`               | What carries the thumb along the track.                                                              |
| `thumb`       |                               | `span`               | The circle that the user drags. It shows the focus ring.                                             |
| `hiddenInput` | `value`, `min`, `max`, `step` | `input type="range"` | The native input, over the control and not visible. It receives the pointer, the focus and the keys. |

```tsx
<Slider
  label="…"
  value={…}
  valueText="…"
  onValueChange={…}
/>
```

</Anatomy>

## Usage

```tsx
"use client";

import { Slider } from "@lynstack/gom-react/slider";
import { useState } from "react";

function ReadingSpeed() {
  const [speed, setSpeed] = useState(1);
  return (
    <Slider
      label="Reading speed"
      min={0.5}
      max={2}
      step={0.05}
      value={speed}
      valueText={`${speed}×`}
      onValueChange={setSpeed}
    />
  );
}
```

- A slider is controlled: it shows `value`, and calls `onValueChange`
  with the new number on each change, while the user drags too. There is
  no uncontrolled mode.
- `valueText` is the value as the user reads it, with its unit: `"60%"`,
  `"1.15×"`. It is shown, and a screen reader reads it in place of the
  bare number. Format it for the user's language: `Intl.NumberFormat`
  writes `1,15` in Vietnamese.
- `onValueChange` can run many times a second. Update what the user
  hears or sees at once, and delay what is slow, such as a save.
- `step` counts from `min`: with `min={0.5}` and `step={0.2}` the values
  are 0.5, 0.7, 0.9.
- With a `name`, a form submits the number.
- Slider takes `ref` and `id`, which go to the input, and `data-*`,
  which go to the root element. It accepts no other native attribute.

### When to use

- For a setting that the user tunes while they hear or see the result,
  where being near is enough: a volume, a speed, a zoom.

### When not to use

- For a number that the user knows, such as a year or an amount, use a
  [TextField](text-field.md).
- For a few named values, use a
  [SegmentedControl](segmented-control.md).
- For how much of a work is done, use a [ProgressBar](progress-bar.md).

### Do and don't

<Rules>

<Do example="slider/speed">

**Do** use a slider for a value that the user finds by ear or by eye, and
show it with its unit.

</Do>

<Dont example="slider/exact-number">

**Don't** use a slider for an exact number. A year is less than 3 px
wide here, and the user knows it already.

</Dont>

</Rules>

## Examples

### With a description

The range is 0 to 100 by default, in steps of 1. Add a `description`
when the label alone does not say what the slider changes.

<Example name="slider/with-description">

```tsx
"use client";

import type { ReactNode } from "react";
import { Slider } from "@lynstack/gom-react/slider";
import { useState } from "react";

/** The volume at first, in percent. */
const OPENS_AT = 60;

/** A volume from 0 to 100, the default range, with a description under the label. */
function SliderWithDescription(): ReactNode {
  const [volume, setVolume] = useState(OPENS_AT);
  return (
    <Slider
      className="w-full max-w-80"
      description="For the voice only. The volume of your device stays the same."
      label="Volume"
      onValueChange={setVolume}
      value={volume}
      valueText={`${volume}%`}
    />
  );
}

export { SliderWithDescription };
```

</Example>

### With presets

Where a heading names the slider already, `labelHidden` hides the label
visually. Buttons for the usual values set the same state.

<Example name="slider/with-presets">

```tsx
"use client";

import { Button } from "@lynstack/gom-react/button";
import { Card } from "@lynstack/gom-react/card";
import type { ReactNode } from "react";
import { Slider } from "@lynstack/gom-react/slider";
import { useState } from "react";

/** The speeds that a listener picks most. */
const PRESETS = [
  { text: "0.75×", value: 0.75 },
  { text: "1×", value: 1 },
  { text: "1.25×", value: 1.25 },
  { text: "1.5×", value: 1.5 },
];

/** The speed at first. */
const OPENS_AT = 1.25;

/** A slider under a heading that names it already, so its label is hidden, over buttons for the usual values. */
function SliderWithPresets(): ReactNode {
  const [speed, setSpeed] = useState(OPENS_AT);
  return (
    <Card className="grid w-full max-w-80 gap-3">
      <h3 className="font-semibold">Reading speed</h3>
      <Slider
        label="Reading speed"
        labelHidden
        max={2}
        min={0.5}
        onValueChange={setSpeed}
        step={0.05}
        value={speed}
        valueText={`${speed}×`}
      />
      <div className="grid grid-cols-4 gap-1.5">
        {PRESETS.map((preset: Readonly<{ text: string; value: number }>) => (
          <Button
            key={preset.text}
            onClick={() => {
              setSpeed(preset.value);
            }}
            size="sm"
          >
            {preset.text}
          </Button>
        ))}
      </div>
    </Card>
  );
}

export { SliderWithPresets };
```

</Example>

### Disabled

`disabled` is for a value that has nothing to act on yet. The slider
cannot be moved or focused.

<Example name="slider/disabled">

```tsx
"use client";

import type { ReactNode } from "react";
import { Slider } from "@lynstack/gom-react/slider";
import { Switch } from "@lynstack/gom-react/switch";
import { useState } from "react";

/** The volume at first, in percent. */
const OPENS_AT = 40;

/** A slider that has nothing to set until the switch above it is on. */
function SliderDisabled(): ReactNode {
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(OPENS_AT);
  return (
    <div className="grid w-full max-w-80 gap-4">
      <Switch
        checked={playing}
        label="Background music"
        onCheckedChange={setPlaying}
      />
      <Slider
        disabled={!playing}
        label="Music volume"
        onValueChange={setVolume}
        value={volume}
        valueText={`${volume}%`}
      />
    </div>
  );
}

export { SliderDisabled };
```

</Example>

## Props

<Props of="SliderProps">

| Prop            | Type                          | Default  | Description                                                                                                                                                                                               |
| --------------- | ----------------------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `label`         | `ReactNode`                   | Required | The label: the accessible name of the slider, and the visible text above its track.                                                                                                                       |
| `labelHidden`   | `boolean`                     | `false`  | Hides the label visually, where the text beside the slider already names it. Screen readers still read it.                                                                                                |
| `description`   | `ReactNode`                   | —        | Help text under the label. A screen reader reads it after the value, through `aria-describedby`. Nothing renders for `undefined`, `null`, `false` and `""`.                                               |
| `value`         | `number`                      | Required | The value, from `min` to `max`. The slider is controlled: it shows this value. One outside is shown at the nearer end.                                                                                    |
| `valueText`     | `string`                      | Required | The value as text, with its unit, in the user's language: `"1.15×"`, `"60%"`. It is shown at the end of the label's line, and a screen reader reads it in place of the number.                            |
| `onValueChange` | `(value: number) => void`     | Required | Called with the new value on each change, while the user drags too. Set `value` here.                                                                                                                     |
| `min`           | `number`                      | `0`      | The lowest value.                                                                                                                                                                                         |
| `max`           | `number`                      | `100`    | The highest value.                                                                                                                                                                                        |
| `step`          | `number`                      | `1`      | The distance between two values, counted from `min`. An arrow key moves by one step.                                                                                                                      |
| `name`          | `string`                      | —        | The name a form submits the value under. Without it, a form submits nothing for the slider.                                                                                                               |
| `disabled`      | `boolean`                     | `false`  | The native `disabled` attribute: the slider cannot be moved or focused, and a form submits nothing for it.                                                                                                |
| `className`     | `string`                      | —        | Classes for layout only, on the root element: margin, width, grid placement.                                                                                                                              |
| `id`            | `string`                      | —        | The id of the input. The ids of the label and of the description derive from it, with the suffixes `-label` and `-description`. Without it, React generates one (`useId`).                                |
| `ref`           | `Ref<HTMLInputElement>`       | —        | A ref to the `<input>`, which is the element that receives focus: use it to move focus to the slider.                                                                                                     |
| `data-*`        | `boolean \| number \| string` | —        | Any `data-*` attribute, such as `data-testid`. It is set on the component's root element (for an overlay, the element that holds its content), and never replaces an attribute the component sets itself. |

</Props>

- `ref` and `id` go to the input, which is the element that receives
  focus.
- A `value` outside `min` and `max` is shown at the nearer end.
- A `description` that React renders nothing for (`undefined`, `null`,
  `false`, `""`) is no description.

`sliderRecipe`, exported beside the component, takes `labelHidden` and
`classNames`. If you need your own markup, put the classes of each part
on your own elements, with a native `<input type="range">` last in the
control. Set the `translate` of `range` and `rail` yourself: `-40%` at
60%.

## Keyboard interactions

The keys are those of a native range input:

| Key                                      | Action                                                   |
| ---------------------------------------- | -------------------------------------------------------- |
| <kbd>Tab</kbd>                           | Moves focus to the slider, in page order                 |
| <kbd>→</kbd> <kbd>↑</kbd>                | One `step` up                                            |
| <kbd>←</kbd> <kbd>↓</kbd>                | One `step` down                                          |
| <kbd>Home</kbd>, <kbd>End</kbd>          | The lowest value, the highest value                      |
| <kbd>Page Up</kbd>, <kbd>Page Down</kbd> | A larger step up, down. How large depends on the browser |

## Accessibility

Accessibility (a11y) of the slider:

- **Role and name.** It is a native `<input type="range">`, so its role
  is `slider`, named by its label alone, through `aria-labelledby`: the
  root is a `<label>` that holds the other words too. A screen reader reads `valueText` as
  the value, and then the description.
- **Focus.** The [focus ring](../foundations/states.md#focus) shows
  around the thumb on keyboard focus (`:focus-visible`).
- **No drag needed.** A click or a tap anywhere on the track moves the
  thumb there, and the arrow keys move it by a step.
- **Target size.** On touch screens (`pointer: coarse`) the control is
  44 px tall, and the thumb 24 px wide.
- **Contrast.** The filled part and the edge of the thumb are in
  `primary`, a color of text. The rest of the track is a faint line, as
  a divider is: the value beside the label says where the thumb is.
- **Reduced motion.** With `prefers-reduced-motion` the thumb does not
  grow while it is held.
- **Forced colors.** The track has an outline, the thumb keeps its edge,
  and what is filled is in the system highlight color.

Automated tests cover the role, the name and the value, the pointer and
the keys, the focus ring, forced colors, the form behavior and axe on
every state. Not tested with a screen reader.

[Forms](../guides/forms.md) covers form data and form libraries.

### Limitations

- **One thumb.** There is no slider for a range with two ends.
- **Horizontal only**, with no tick marks.
- There is no uncontrolled mode, no `size` prop, and no error message: a
  slider has no invalid value.
- There is no callback for the end of a drag.
- **On an iPhone and an iPad a drag starts on the thumb.** One that
  starts elsewhere on the track moves nothing: a tap there does. It is
  how Safari treats every range input.
- Under `dir="rtl"` the thumb is drawn at the wrong end: the library has
  no right-to-left support yet.

</Guide>

<Spec>

## Spec

This section is for contributors who change the component: what it is
made of, and each value it renders with.

### Form

[Props](../architecture.md#props-or-parts): a slider is one control. The
recipe is `@lynstack/gom-core/slider`, and the component
`@lynstack/gom-react/slider`.

The control is native, so the component uses no part of Ark UI: the
platform has it
([TypeScript and React](../conventions.md#typescript-and-react)). A
screen reader on a touch screen can move a native range input, and not
every element with the role `slider`. And the server renders the thumb
in its place, with nothing to measure first.

Each engine names the parts of a native range in its own way, so the
input lies over the control at an opacity of 0, and the track and the
thumb are drawn under it. Its own thumb is as wide as the one drawn, so
a press on the drawn thumb is a press on the native one.

### Parts

| Part         | Description                                                                              |
| ------------ | ---------------------------------------------------------------------------------------- |
| Label, value | On one line, 12 px apart at least. A long label wraps, and the value never does          |
| Description  | Under the label. Optional                                                                |
| Track        | The whole range. It cuts what stands before its start                                    |
| Range        | As wide as the track, and before its place by what is left to the end                    |
| Rail         | As wide as the track without one thumb, moved as the range is, with the thumb at its end |
| Thumb        | A circle, which stays inside both ends of the track                                      |
| Input        | The native input, as large as the control, at an opacity of 0                            |

### Size

One size, with no `size` prop.

| What                     | Fine pointer | Touch screen |
| ------------------------ | ------------ | ------------ |
| Control                  | 24 px tall   | 44 px tall   |
| Track                    | 6 px tall    | 6 px tall    |
| Thumb                    | 20 px        | 24 px        |
| Edge of the thumb        | 2 px         | 2 px         |
| Between two of the lines | 6 px         | 6 px         |

The label is 14 px on a 20 px line at weight 500, the value and the
description at weight 400. The digits of the value are all as wide.

### Colors

| Part        | Color                                                    |
| ----------- | -------------------------------------------------------- |
| Track       | `border`                                                 |
| Range       | `primary`                                                |
| Thumb       | `card`, `accent` when hovered, with an edge in `primary` |
| Description | `muted-foreground`                                       |

### States

Of the [states](../foundations/states.md), those that apply:

| State    | What the user sees                                                | Behavior                                                          |
| -------- | ----------------------------------------------------------------- | ----------------------------------------------------------------- |
| Hovered  | The thumb's hover fill, over 150 ms                               | Anywhere on the control, where a pointer hovers                   |
| Focused  | The [focus ring](../foundations/states.md#focus) around the thumb | On keyboard focus only (`:focus-visible`)                         |
| Held     | The thumb grows to a scale of 1.2, over 120 ms                    | While a pointer is down. Not by the keys, not with reduced motion |
| Disabled | The whole slider dimmed to half                                   | The native `disabled`: it cannot be focused or moved              |

The thumb and the range follow the value with no transition: under a
finger, one would lag. They move by `translate` alone
([Motion](../foundations/motion.md#what-may-change)).

Busy, invalid, loading, empty and failed do not apply.

### Text

The label, the description and the value are props. The component ships
no built-in text, and formats no number.

### Cases

Each [case](../development.md#what-checks-a-components-styles) is
rendered in every theme and both color schemes. The examples of this
page have their text in English, and every other case in
[Vietnamese](../foundations/language.md#vietnamese):

- the examples of this page: `slider/speed`, `slider/with-description`,
  `slider/with-presets`, `slider/disabled`, and `slider/exact-number`,
  what not to do;
- `slider/values`, at 0, 50 and 100;
- `slider/off`, disabled, and `slider/label-hidden`;
- `slider/stacked-accents`, with Ấ, Ễ, ỗ and ự in the label and the
  description;
- `slider/long-label`, in a narrow column, where the words wrap and a
  word with no space breaks;
- `slider/named`, in a form that the contract test reads.

</Spec>

</Views>
