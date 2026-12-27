# Switch

A switch turns one setting on or off, and the change takes effect
immediately: no Save button follows it.

<Import of="switch">

```tsx
import { Switch } from "@lynstack/gom-react/switch";
```

</Import>

<Views>

<Guide>

<Example name="switch/with-description">

```tsx
"use client";

import type { ReactNode } from "react";
import { Switch } from "@lynstack/gom-react/switch";
import { useState } from "react";

/** A switch with a label and a description: the app keeps `checked` in state and updates it when the user toggles the switch. */
function SwitchWithDescription(): ReactNode {
  const [remembered, setRemembered] = useState(false);
  return (
    <div className="grid w-full max-w-80 gap-4">
      <Switch
        checked={remembered}
        description="You won't need the code next time."
        label="Remember this device"
        onCheckedChange={setRemembered}
      />
    </div>
  );
}

export { SwitchWithDescription };
```

</Example>

## Anatomy

A switch has seven parts. You write none of them: you pass the text and
whether it is on, and `Switch` renders each part. One of them, the
input, is visually hidden.

<Anatomy of="switch" example="switch/with-description">

| Part          | From          | Element               | Description                                                                                                |
| ------------- | ------------- | --------------------- | ---------------------------------------------------------------------------------------------------------- |
| `root`        | `<Switch>`    | `label`               | The row. A click anywhere on it toggles the switch.                                                        |
| `text`        |               | `span`                | The label and the description, at the start of the row.                                                    |
| `label`       | `label`       | `span`                | The setting that the switch turns on or off. It is the accessible name of the switch, alone.               |
| `helperText`  | `description` | `span`                | What turning the switch on does. The switch is described by it.                                            |
| `hiddenInput` | `checked`     | `input role="switch"` | The native checkbox, with the role `switch`. It receives focus and keyboard input, and is visually hidden. |
| `control`     |               | `span`                | The track, at the end of the row. It shows the focus ring, and fills when the switch is on.                |
| `thumb`       |               | `span`                | The dot that slides to the end of the track when the switch is on.                                         |

```tsx
<Switch
  label="…"
  description="…"
  checked={…}
  onCheckedChange={…}
/>
```

</Anatomy>

## Usage

```tsx
"use client";

import { Switch } from "@lynstack/gom-react/switch";
import { useState } from "react";

function RememberDevice() {
  const [remembered, setRemembered] = useState(false);
  return (
    <Switch
      checked={remembered}
      onCheckedChange={setRemembered}
      label="Remember this device"
      description="You won't need the code next time."
    />
  );
}
```

- A switch is controlled: it shows `checked`, and calls
  `onCheckedChange` with the new state when the user toggles it. Both
  props are required. There is no uncontrolled mode.
- The label names the setting, and stays the same on and off:
  "Notifications", never "Turn on notifications" that becomes "Turn off
  notifications".
- It is a row as wide as its container, with the text at its start and
  the switch at its end. A click anywhere on the row toggles it.
- With a `name`, a form submits it as it submits a checkbox
  ([In a form](#in-a-form)).
- Switch takes `ref` and `id`, which go to the input, and `data-*`,
  which go to the root element. It accepts no other native attribute.

### When to use

- For a setting that takes effect as soon as the user toggles it:
  notifications, a dark theme, sharing.

### When not to use

- For a choice that waits for a form to be submitted, one option in a
  list of options, or something the user must accept, use
  [Checkbox](checkbox.md).
- For a choice between two named options, such as "Light" or "Dark",
  use [SegmentedControl](segmented-control.md): a switch has one name,
  and is on or off.
- For an action that runs on each click, use [Button](button.md). For a
  tool that is on or off in an editor, as bold is, use
  [ToggleButton](toggle-button.md).

### Do and don't

<Rules>

<Do example="switch/with-description">

**Do** use a switch for a setting that takes effect immediately, and say
in its description what turning it on does.

</Do>

<Dont example="switch/in-a-form">

**Don't** put a switch in a form that a button submits. A switch tells
the user that it takes effect immediately.

</Dont>

</Rules>

## Examples

### Label only

The minimum a switch needs is its `label`, `checked` and
`onCheckedChange`. Add a `description` when the label alone does not say
what turning the switch on does.

<Example name="switch/off">

```tsx
"use client";

import type { ReactNode } from "react";
import { Switch } from "@lynstack/gom-react/switch";
import { useState } from "react";

/** The minimum a switch needs: its label, whether it is on, and the callback for when the user toggles it. */
function SwitchOff(): ReactNode {
  const [notified, setNotified] = useState(false);
  return (
    <div className="grid w-full max-w-80 gap-4">
      <Switch
        checked={notified}
        label="Notifications"
        onCheckedChange={setNotified}
      />
    </div>
  );
}

export { SwitchOff };
```

</Example>

### Loading state

`busy` is the loading state: the change is being saved. Set `checked` to
what the user chose, and `busy` until the save ends. If the save fails,
set `checked` back and say why. A switch with `busy` ignores clicks and
Space, is exposed as `aria-disabled`, and keeps focus. In this example
the button stands in for the end of the save.

<Example name="switch/saving">

```tsx
"use client";

import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { Switch } from "@lynstack/gom-react/switch";
import { useState } from "react";

/** A switch in the loading state (`busy`) while its change is saved: it shows what the user chose, keeps focus, and ignores a second click. */
function SwitchSaving(): ReactNode {
  const [backedUp, setBackedUp] = useState(false);
  const [saving, setSaving] = useState(false);
  return (
    <div className="grid w-full max-w-80 gap-4">
      <Switch
        busy={saving}
        checked={backedUp}
        label="Back up every night"
        onCheckedChange={(checked: boolean) => {
          setBackedUp(checked);
          setSaving(true);
        }}
      />
      <Button
        className="justify-self-start"
        disabled={!saving}
        onClick={() => {
          setSaving(false);
        }}
      >
        Finish saving
      </Button>
    </div>
  );
}

export { SwitchSaving };
```

</Example>

### Disabled

`disabled` is for a setting that is not available yet: the switch cannot
be clicked or focused. It looks the same as a switch in the loading
state, dimmed to half.

<Example name="switch/disabled">

```tsx
"use client";

import type { ReactNode } from "react";
import { Switch } from "@lynstack/gom-react/switch";
import { useState } from "react";

/** A switch for a setting that is not available yet is disabled: here, until the switch above it is on. */
function SwitchDisabled(): ReactNode {
  const [located, setLocated] = useState(false);
  const [shown, setShown] = useState(false);
  return (
    <div className="grid w-full max-w-80 gap-4">
      <Switch checked={located} label="Location" onCheckedChange={setLocated} />
      <Switch
        checked={located && shown}
        description="Friends see where you are."
        disabled={!located}
        label="Show me on the map"
        onCheckedChange={setShown}
      />
    </div>
  );
}

export { SwitchDisabled };
```

</Example>

### In a form

A switch is a native checkbox, so a form submits it as one. Give it a
`name` where a form reads it: a form that saves each change as it is
made, or one whose every control the server reads.

| Attribute    | Behavior                                                                                                         |
| ------------ | ---------------------------------------------------------------------------------------------------------------- |
| `name`       | While the switch is on, the form submits `on` under it. Off, or without a name, the form submits nothing for it. |
| `disabled`   | The form submits nothing for it. A switch with `busy` is still submitted.                                        |
| A form reset | Does not call `onCheckedChange`: reset your own state in the form's `onReset`.                                   |

Switch has no `required` prop. For something the user must turn on
before a form is submitted, use a required [Checkbox](checkbox.md).

## Props

<Props of="SwitchProps">

| Prop              | Type                          | Default  | Description                                                                                                                                                                                                  |
| ----------------- | ----------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `label`           | `ReactNode`                   | Required | The label: the accessible name of the switch, and the visible text beside it. It names the setting, and stays the same on and off.                                                                           |
| `description`     | `ReactNode`                   | —        | Help text that says what turning the switch on does, shown under the label. A screen reader reads it after the label, through `aria-describedby`. Nothing renders for `undefined`, `null`, `false` and `""`. |
| `checked`         | `boolean`                     | Required | Whether the switch is on. The switch is controlled: it shows this value.                                                                                                                                     |
| `onCheckedChange` | `(checked: boolean) => void`  | Required | Called with the new state when the user toggles the switch, `true` for on. Set `checked` here. Not called while `busy` or `disabled`.                                                                        |
| `name`            | `string`                      | —        | The name a form submits the switch under while it is on, with the value `on`, as for a native checkbox. Without it, a form submits nothing for the switch.                                                   |
| `busy`            | `boolean`                     | `false`  | The loading state: the change is being saved. The switch ignores clicks and Space and is exposed as `aria-disabled`. Unlike `disabled`, it keeps focus.                                                      |
| `disabled`        | `boolean`                     | `false`  | The native `disabled` attribute, for a setting that is not available yet. The switch cannot be clicked or focused, and a form submits nothing for it. For a change that is being saved, use `busy`.          |
| `className`       | `string`                      | —        | Classes for layout only, on the root element: margin, width, grid placement.                                                                                                                                 |
| `id`              | `string`                      | —        | The id of the input. The ids of the label and of the description derive from it, with the suffixes `-label` and `-description`. Without it, React generates one (`useId`).                                   |
| `ref`             | `Ref<HTMLInputElement>`       | —        | A ref to the `<input>`, which is the element that receives focus: use it to move focus to the switch.                                                                                                        |
| `data-*`          | `boolean \| number \| string` | —        | Any `data-*` attribute, such as `data-testid`. It is set on the component's root element (for an overlay, the element that holds its content), and never replaces an attribute the component sets itself.    |

</Props>

Switch accepts nothing else. It is controlled, so there is no
`defaultChecked`, and the native `onChange` and `value` of the input are
not props.

- `ref` and `id` go to the input, which is the element that receives
  focus.
- `data-*` attributes, such as a `data-testid`, go to the root element.
  None replaces the `data-part` of a part.
- A `description` that React renders nothing for (`undefined`, `null`,
  `false`, `""`) is no description: no part renders for it, and the
  switch has no `aria-describedby`.

`switchRecipe`, exported beside the component, takes `classNames` and
has no variant. Its classes style the switch from the input's own state
(checked, focused, disabled), so a switch looks right before any
JavaScript runs. If you need your own markup, put the classes of each
part on your own elements, with a native input in the row.

## Keyboard interactions

| Key              | Action                                                                                                                                                                  |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| <kbd>Tab</kbd>   | Moves focus to the switch, in page order                                                                                                                                |
| <kbd>Space</kbd> | Toggles the switch                                                                                                                                                      |
| <kbd>Enter</kbd> | Does nothing to the switch. Space is the key of a native checkbox, and the one that the [APG Switch pattern](https://www.w3.org/WAI/ARIA/apg/patterns/switch/) requires |

## Accessibility

Accessibility (a11y) of the switch:

- **Role and name.** It is a native
  `<input type="checkbox" role="switch">`, one of the forms that the
  [APG Switch pattern](https://www.w3.org/WAI/ARIA/apg/patterns/switch/)
  describes. Its accessible name is the label alone. Its state, on or
  off, is the native `checked`. A screen reader reads the description
  after the name, through `aria-describedby`.
- **Focus.** The [focus ring](../foundations/states.md#focus) shows
  around the track on keyboard focus (`:focus-visible`).
- **Loading state.** A switch with `busy` has `aria-disabled="true"` and
  stays focusable, so a keyboard user who toggled it keeps their place.
  Nothing is announced when `busy` changes: to tell a screen reader user
  that a save failed, use
  [`announce`](../foundations/states.md#announcing-a-change).
- **Disabled.** A switch with `disabled` has the native attribute: it
  leaves the Tab order.
- **Not color alone.** On and off differ in the position of the thumb
  and in the fill of the track.
- **Description.** The description is always visible: a touch screen has
  no tooltip.
- **Target size.** On touch screens (`pointer: coarse`) the row, all of
  which is clickable, is at least 44 px tall.
- **Forced colors and reduced motion.** In forced-colors mode the track
  and the thumb render with their borders, and the position of the thumb
  shows the state. With `prefers-reduced-motion` the track does not
  scale on click, and the thumb moves at once.

Automated tests cover the role and name, the description, Space and
Enter, the focus ring, the loading and disabled states, the form
behavior and axe on every state. Not tested with a screen reader.

[Forms](../guides/forms.md) covers validation, form data and form
libraries.
[Accessibility](../guides/accessibility.md) says what is tested across
every component, and what is not.

### Limitations

- There is no uncontrolled mode: no `defaultChecked`.
- There is one size, and no `size` prop.
- There is no `required` prop and no error message: a switch has no
  invalid state. Use a [Checkbox](checkbox.md) for a choice that a form
  validates.
- Switch renders no "On" or "Off" text, and no icon in the thumb.
- The label is always visible, at the start of the row: there is no
  hidden label, and no option to put the switch before the text.
- `busy` renders no spinner: the switch is dimmed, as a disabled one is.
- Switch accepts no `aria-*` attribute and no native event handler.
- Under `dir="rtl"` the thumb slides the other way, which is tested, but
  the library as a whole does not support right-to-left yet.

</Guide>

<Spec>

## Spec

This section is for contributors who change the component: what it is
made of, and each value it renders with.

### Form

[Props](../architecture.md#props-or-parts): a switch is one control, so
an app passes its values and its text, and composes nothing. The recipe
is `@lynstack/gom-core/switch`, and the component
`@lynstack/gom-react/switch`.

The control is native, a checkbox with the role `switch`, so the
component uses no part of Ark UI: the platform has it
([TypeScript and React](../conventions.md#typescript-and-react)).

### Parts

One row, which is a `<label>`: a click anywhere on it toggles the
switch.

| Part        | Description                                                                                                |
| ----------- | ---------------------------------------------------------------------------------------------------------- |
| Label       | The setting that the switch turns on. Always there                                                         |
| Description | What turning it on does, under the label. Optional, and always visible: a touch screen has no tooltip      |
| Input       | A native `<input type="checkbox" role="switch">`, visually hidden. It receives focus and keyboard input    |
| Track       | The pill at the end of the row                                                                             |
| Thumb       | The circle in the track: at its start when off, at its end when on. Under `dir="rtl"`, the other way round |

### Size

One size, with no `size` prop.

| What                                  | Value                                                       |
| ------------------------------------- | ----------------------------------------------------------- |
| Track                                 | 44 px by 24 px, a pill, with a 1 px border                  |
| Thumb                                 | 16 px, a circle, 3 px inside the border. It slides 20 px    |
| Label                                 | 14 px on a 20 px line, at weight 500                        |
| Description                           | 14 px on a 20 px line, at weight 400, in `muted-foreground` |
| Between the label and the description | 2 px                                                        |
| Between the text and the track        | 12 px at least                                              |

- The row is as wide as its container: the text at its start, the track
  at its end, level with the first line of the label.
- A label or a description too long for its line wraps, and a word too
  long for a line breaks. Neither is truncated, and the track keeps its
  size.
- On touch screens (`pointer: coarse`) the row is at least 44 px tall.
- An app places the row with `className`, which
  [adds only layout](../conventions.md#classes).

### Colors

|              | Track                            | Thumb                |
| ------------ | -------------------------------- | -------------------- |
| Off          | `card`, with a border in `input` | `muted-foreground`   |
| Off, hovered | `accent`, with the same border   | `muted-foreground`   |
| On           | `primary`                        | `primary-foreground` |
| On, hovered  | `primary` at 90%                 | `primary-foreground` |

Each pair is one that the themes are measured at already. On and off
differ in the position of the thumb and in the fill of the track, so
color is not the only signal.

### States

Of the [states](../foundations/states.md), those that apply:

| State    | What the user sees                                                | Behavior                                                             |
| -------- | ----------------------------------------------------------------- | -------------------------------------------------------------------- |
| Off, on  | The position of the thumb and the fill of the track, over 150 ms  | Selected, in the list of states                                      |
| Hovered  | The track's hover fill, over 150 ms                               | Anywhere on the row, and only where a pointer hovers                 |
| Focused  | The [focus ring](../foundations/states.md#focus) around the track | On keyboard focus only (`:focus-visible`)                            |
| Pressed  | The track scales to 0.97, over 120 ms                             | Not with reduced motion, and not while busy                          |
| Busy     | The row dimmed to half, as disabled is                            | `aria-disabled="true"`. A click and Space do nothing. It keeps focus |
| Disabled | The row dimmed to half                                            | The native `disabled`: it cannot be focused or clicked               |

`busy` is for a change that is being saved. The app sets `checked` to
what the user chose and `busy` until the save ends; if it fails, the app
sets `checked` back and says why.

Invalid, loading, empty and failed do not apply: a switch has no wrong
value.

In forced colors the track renders with its border and the thumb with
its own, and the position of the thumb says whether it is on.

### Text

The label and the description are props. The label names the setting
that the switch turns on, and stays the same on and off
([Usage](#usage)). The component ships no built-in text: it adds no "On"
and no "Off".

### Cases

Each [case](../development.md#what-checks-a-components-styles) is
rendered in both themes and both color schemes. The examples of this
page have their text in English, as the page has, and every other case
in [Vietnamese](../foundations/language.md#vietnamese):

- the examples of this page: `switch/with-description`, `switch/off`,
  `switch/saving`, `switch/disabled` and `switch/in-a-form`, which is
  what not to do;
- `switch/on`, which keeps its own `checked` in state as `switch/off`
  does, so that the contract test toggles them;
- `switch/on-busy`, `switch/off-disabled` and `switch/on-disabled`;
- `switch/stacked-accents`, with Ấ, Ễ, ỗ and ự in the label and the
  description;
- `switch/long-label`, in a narrow column, where both wrap, and
  `switch/long-word`, where each holds a word with no space, which
  breaks;
- `switch/named`, two switches with a `name`, whose form the contract
  test reads;
- `switch/right-to-left`, on, under `dir="rtl"`.

Hovered, focused and pressed are not cases: the contract test puts a
switch in each (`apps/site/browser/switch.test.ts`).

</Spec>

</Views>
