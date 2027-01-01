# Tabs

Tabs organize several views of the same subject in one place, and show
one at a time: the settings of a voice, in sections. The user selects a
tab, and its panel replaces the previous one immediately. The tabs are
in a row above the panel, or in a column next to it.

<Import of="tabs">

```tsx
import { Tab, TabList, TabPanel, Tabs } from "@lynstack/gom-react/tabs";
```

</Import>

<Views>

<Guide>

<Example name="tabs/sections">

```tsx
"use client";

import { Tab, TabList, TabPanel, Tabs } from "@lynstack/gom-react/tabs";
import type { ReactNode } from "react";
import { useState } from "react";

/** The settings of a voice, in three sections. Tabs is controlled: your app keeps the selected tab in state. */
function TabsSections(): ReactNode {
  const [part, setPart] = useState("general");
  return (
    <Tabs className="w-full max-w-md" onValueChange={setPart} value={part}>
      <TabList label="Settings of the voice">
        <Tab value="general">General</Tab>
        <Tab value="members">Members</Tab>
        <Tab value="notices">Notifications</Tab>
      </TabList>
      <TabPanel value="general">
        <p className="text-sm text-muted-foreground">
          The name of the voice, its language and how fast it reads.
        </p>
      </TabPanel>
      <TabPanel value="members">
        <p className="text-sm text-muted-foreground">
          Who may use this voice, and what each of them may do.
        </p>
      </TabPanel>
      <TabPanel value="notices">
        <p className="text-sm text-muted-foreground">
          When you get a letter: a recording is done, someone new is invited.
        </p>
      </TabPanel>
    </Tabs>
  );
}

export { TabsSections };
```

</Example>

## Anatomy

Tabs has five parts. You write four components, and `Tab` renders the
fifth part.

<Anatomy of="tabs" example="tabs/sections">

| Part        | From         | Element               | Description                                                                                                |
| ----------- | ------------ | --------------------- | ---------------------------------------------------------------------------------------------------------- |
| `root`      | `<Tabs>`     | `div`                 | The root. It contains the tab list and the panels, and takes the selected value.                           |
| `list`      | `<TabList>`  | `div role="tablist"`  | The row of tabs, or the column, named by its `label`. A row scrolls horizontally when the tabs do not fit. |
| `trigger`   | `<Tab>`      | `button role="tab"`   | One tab. The arrow keys move from tab to tab, and select as they move.                                     |
| `indicator` | `<Tab>`      | `span`                | The 2 px line of the selected tab. `Tab` renders it: you write none.                                       |
| `content`   | `<TabPanel>` | `div role="tabpanel"` | The content of the selected tab. It is focusable when it contains no focusable element.                    |

```tsx
<Tabs>
  <TabList label="…">
    <Tab value="…" />
  </TabList>
  <TabPanel value="…" />
</Tabs>
```

</Anatomy>

## Usage

```tsx
"use client";

import { Tab, TabList, TabPanel, Tabs } from "@lynstack/gom-react/tabs";
import { useState } from "react";

export function VoiceSettings() {
  const [section, setSection] = useState("general");
  return (
    <Tabs onValueChange={setSection} value={section}>
      <TabList label="Settings of the voice">
        <Tab value="general">General</Tab>
        <Tab value="members">Members</Tab>
      </TabList>
      <TabPanel value="general">
        The name and the language of the voice.
      </TabPanel>
      <TabPanel value="members">The people who can use the voice.</TabPanel>
    </Tabs>
  );
}
```

- Tabs is controlled: your app keeps the selected tab in `value`, and
  sets it in `onValueChange`, as it keeps the selected option of a
  [menu](menu.md#choices).
- A `Tab` and its `TabPanel` have the same `value`.
- `label` is the accessible name of the tab list. It is required: the
  list renders no visible heading. Tabs ships no built-in text: every
  visible or announced string is a prop or your own content, so
  localization (i18n) stays in your app.
- Every panel stays mounted, and all but the selected one are `hidden`,
  so what the user typed in one panel is still there when they come
  back to it.
- The selected tab and its panel are in the server-rendered HTML: the
  page does not wait for JavaScript to show them.
- Tabs are for views of the same subject, on one page. A destination on
  another page is a link, in a `<nav>`.

### When to use

- For sections of one subject that the user looks at one at a time: the
  settings of an item, the parts of a profile.
- With `orientation="vertical"`, for more sections than fit a row, on a
  wide viewport.

### When not to use

- For the pages of your app, use a [Sidebar](sidebar.md) or links in a
  `<nav>`, which the user can open in a new browser tab.
- For one value among a few that a form submits, use a
  [SegmentedControl](segmented-control.md) or a
  [RadioGroup](radio-group.md).
- To filter the one list below it, use a
  [SegmentedControl](segmented-control.md): the panel does not change.
- For steps that must be done in order, use a stepper of your own: any
  tab can be selected at any time. Gốm has no Stepper component in this
  version.

### Do and don't

<Rules>

<Do example="tabs/sections">

**Do** use tabs for views of the same subject. Each tab shows a panel
of its own.

</Do>

<Dont example="tabs/values">

**Don't** use tabs to pick a value. One value among a few is a radio
group, which a form can submit.

</Dont>

</Rules>

## Examples

### With icons and a disabled tab

The content of a `Tab` is its label, optionally with your own icon
before the text, as in a button. A tab that has no content yet is
`disabled`: it cannot be clicked, and the arrow keys skip it.

<Example name="tabs/with-icons">

```tsx
"use client";

import { Tab, TabList, TabPanel, Tabs } from "@lynstack/gom-react/tabs";
import type { ReactNode } from "react";
import { useState } from "react";

/** Your own line icon, 16 px, hidden from screen readers: the text is the tab's accessible name. */
function icon(path: string): ReactNode {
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
      <path d={path} />
    </svg>
  );
}

const SLIDERS = "M2.5 5h6M11.5 5h2M2.5 11h2M7.5 11h6M8.5 3.5v3M4.5 9.5v3";
const PEOPLE =
  "M6 7.5a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5ZM2 13c.3-2 1.9-3.25 4-3.25S9.7 11 10 13M11 7.25a2 2 0 0 0 0-4M12 9.9c1.1.4 1.8 1.4 2 3.1";
const BELL =
  "M4 11.5V7a4 4 0 0 1 8 0v4.5l1 1H3l1-1ZM6.75 13.75a1.25 1.25 0 0 0 2.5 0";

/** Tabs with an icon before the label, and one that is disabled until it has content. */
function TabsWithIcons(): ReactNode {
  const [part, setPart] = useState("general");
  return (
    <Tabs className="w-full max-w-md" onValueChange={setPart} value={part}>
      <TabList label="Settings of the voice">
        <Tab value="general">{icon(SLIDERS)}General</Tab>
        <Tab value="members">{icon(PEOPLE)}Members</Tab>
        <Tab disabled value="notices">
          {icon(BELL)}Notifications
        </Tab>
      </TabList>
      <TabPanel value="general">
        <p className="text-sm text-muted-foreground">
          The name of the voice, its language and how fast it reads.
        </p>
      </TabPanel>
      <TabPanel value="members">
        <p className="text-sm text-muted-foreground">
          Who may use this voice, and what each of them may do.
        </p>
      </TabPanel>
      <TabPanel value="notices">
        <p className="text-sm text-muted-foreground">
          Nothing to set yet: no one else uses this voice.
        </p>
      </TabPanel>
    </Tabs>
  );
}

export { TabsWithIcons };
```

</Example>

### Scrollable tabs

A row of tabs is one line. A row that is wider than its container
scrolls horizontally, and the tab that receives focus scrolls into
view.

<Example name="tabs/many">

```tsx
"use client";

import { Tab, TabList, TabPanel, Tabs } from "@lynstack/gom-react/tabs";
import type { ReactNode } from "react";
import { useState } from "react";

/** The sections of an app's settings: more tabs than fit a phone's width. */
const PARTS = [
  "General",
  "Members",
  "Notifications",
  "Billing",
  "Security",
  "Advanced",
];

/** A row of tabs wider than a phone: it scrolls horizontally, on one line. */
function TabsMany(): ReactNode {
  const [part, setPart] = useState("General");
  return (
    <Tabs className="w-full max-w-md" onValueChange={setPart} value={part}>
      <TabList label="Settings">
        {PARTS.map((name: string) => (
          <Tab key={name} value={name}>
            {name}
          </Tab>
        ))}
      </TabList>
      {PARTS.map((name: string) => (
        <TabPanel key={name} value={name}>
          <p className="text-sm text-muted-foreground">
            What the app sets under {name}.
          </p>
        </TabPanel>
      ))}
    </Tabs>
  );
}

export { TabsMany };
```

</Example>

### Vertical

With `orientation="vertical"` the tabs are in a column, with the panel
next to it: for a wide viewport, and for more tabs than a row shows
well. The up and down arrow keys then move through them. On a phone,
render the row, which leaves the panel the full width.

<Example name="tabs/vertical">

```tsx
"use client";

import { Tab, TabList, TabPanel, Tabs } from "@lynstack/gom-react/tabs";
import type { ReactNode } from "react";
import { useState } from "react";

/** The settings of a voice with its tabs in a column, and the panel next to it. */
function TabsVertical(): ReactNode {
  const [part, setPart] = useState("general");
  return (
    <Tabs
      className="w-full max-w-md"
      onValueChange={setPart}
      orientation="vertical"
      value={part}
    >
      <TabList label="Settings of the voice">
        <Tab value="general">General</Tab>
        <Tab value="members">Members</Tab>
        <Tab value="notices">Notifications</Tab>
      </TabList>
      <TabPanel value="general">
        <p className="text-sm text-muted-foreground">
          The name of the voice, its language and how fast it reads.
        </p>
      </TabPanel>
      <TabPanel value="members">
        <p className="text-sm text-muted-foreground">
          Who may use this voice, and what each of them may do.
        </p>
      </TabPanel>
      <TabPanel value="notices">
        <p className="text-sm text-muted-foreground">
          When you get a letter: a recording is done, someone new is invited.
        </p>
      </TabPanel>
    </Tabs>
  );
}

export { TabsVertical };
```

</Example>

### A form in a panel

In a panel that contains a control, <kbd>Tab</kbd> moves focus from
the tab list to the first control of the panel. The typed text is kept
while another tab is selected.

<Example name="tabs/with-field">

```tsx
"use client";

import { Tab, TabList, TabPanel, Tabs } from "@lynstack/gom-react/tabs";
import type { ReactNode } from "react";
import { TextField } from "@lynstack/gom-react/text-field";
import { useState } from "react";

/** A field in a panel: Tab moves focus from the tab list to the field, and the typed text is kept while another tab is selected. */
function TabsWithField(): ReactNode {
  const [part, setPart] = useState("general");
  const [name, setName] = useState("Tâm’s voice");
  return (
    <Tabs className="w-full max-w-md" onValueChange={setPart} value={part}>
      <TabList label="Settings of the voice">
        <Tab value="general">General</Tab>
        <Tab value="members">Members</Tab>
      </TabList>
      <TabPanel value="general">
        <TextField label="Name" onValueChange={setName} value={name} />
      </TabPanel>
      <TabPanel value="members">
        <p className="text-sm text-muted-foreground">
          Who may use this voice, and what each of them may do.
        </p>
      </TabPanel>
    </Tabs>
  );
}

export { TabsWithField };
```

</Example>

## Props

### Props of Tabs

<Props of="TabsProps">

| Prop            | Type                          | Default        | Description                                                                                                                                                                                               |
| --------------- | ----------------------------- | -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `value`         | `string`                      | Required       | The `value` of the selected tab. Tabs is controlled.                                                                                                                                                      |
| `onValueChange` | `(value: string) => void`     | Required       | Called with the `value` of the tab the user selects, with a click or with the arrow keys. Set `value` from it.                                                                                            |
| `orientation`   | `"horizontal" \| "vertical"`  | `"horizontal"` | The layout of the tabs: `horizontal`, a row above the panel, or `vertical`, a column next to it, for a wide viewport.                                                                                     |
| `children`      | `ReactNode`                   | Required       | A `TabList`, then a `TabPanel` for each of its tabs.                                                                                                                                                      |
| `className`     | `string`                      | —              | Classes for layout only: a width, a margin, or a position in a grid.                                                                                                                                      |
| `id`            | `string`                      | —              | The `id` of the root element. When omitted, Tabs generates one.                                                                                                                                           |
| `ref`           | `Ref<HTMLDivElement>`         | —              | A ref to the root element, a `<div>` that contains the tab list and the panels.                                                                                                                           |
| `data-*`        | `boolean \| number \| string` | —              | Any `data-*` attribute, such as `data-testid`. It is set on the component's root element (for an overlay, the element that holds its content), and never replaces an attribute the component sets itself. |

</Props>

### Props of TabList

<Props of="TabListProps">

| Prop        | Type                          | Default  | Description                                                                                                                                                                                               |
| ----------- | ----------------------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `label`     | `string`                      | Required | The accessible name of the tab list: what the tabs are views of.                                                                                                                                          |
| `children`  | `ReactNode`                   | Required | The `Tab`s of the list.                                                                                                                                                                                   |
| `className` | `string`                      | —        | Classes for layout only.                                                                                                                                                                                  |
| `id`        | `string`                      | —        | The `id` of the tab list. When omitted, it generates one.                                                                                                                                                 |
| `ref`       | `Ref<HTMLDivElement>`         | —        | A ref to the tab list, a `<div>` that contains the tabs.                                                                                                                                                  |
| `data-*`    | `boolean \| number \| string` | —        | Any `data-*` attribute, such as `data-testid`. It is set on the component's root element (for an overlay, the element that holds its content), and never replaces an attribute the component sets itself. |

</Props>

### Props of Tab

<Props of="TabProps">

| Prop        | Type                          | Default  | Description                                                                                                                                                                                               |
| ----------- | ----------------------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `value`     | `string`                      | Required | The `value` of its Tabs while this tab is selected, and the `value` of its panel.                                                                                                                         |
| `children`  | `ReactNode`                   | Required | The label of the tab, optionally with your own icon before the text. It is also the accessible name of the tab's panel.                                                                                   |
| `disabled`  | `boolean`                     | `false`  | Disables the tab, for a view that has no content yet. It cannot be clicked, and the arrow keys skip it.                                                                                                   |
| `className` | `string`                      | —        | Classes for layout only.                                                                                                                                                                                  |
| `id`        | `string`                      | —        | The `id` of the tab. When omitted, the tab generates one. The tab names its panel either way.                                                                                                             |
| `ref`       | `Ref<HTMLButtonElement>`      | —        | A ref to the tab, a `<button>`.                                                                                                                                                                           |
| `data-*`    | `boolean \| number \| string` | —        | Any `data-*` attribute, such as `data-testid`. It is set on the component's root element (for an overlay, the element that holds its content), and never replaces an attribute the component sets itself. |

</Props>

### Props of TabPanel

<Props of="TabPanelProps">

| Prop        | Type                          | Default  | Description                                                                                                                                                                                               |
| ----------- | ----------------------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `value`     | `string`                      | Required | The `value` of the tab that shows it.                                                                                                                                                                     |
| `children`  | `ReactNode`                   | Required | The content of the panel: your own. It stays mounted while the panel is hidden.                                                                                                                           |
| `className` | `string`                      | —        | Classes for layout only.                                                                                                                                                                                  |
| `id`        | `string`                      | —        | The `id` of the panel. When omitted, the panel generates one. The `aria-controls` of its tab points at the panel either way.                                                                              |
| `ref`       | `Ref<HTMLDivElement>`         | —        | A ref to the panel, a `<div>`, which stays in the DOM while it is hidden.                                                                                                                                 |
| `data-*`    | `boolean \| number \| string` | —        | Any `data-*` attribute, such as `data-testid`. It is set on the component's root element (for an overlay, the element that holds its content), and never replaces an attribute the component sets itself. |

</Props>

`ref`, `id` and the `data-*` attributes are for your app's own use,
such as a test id, a measurement or a link to a panel: each component
passes them to its element. An attribute that a part sets itself, such
as `data-part`, keeps the part's value. With an `id` of yours on a tab
or on a panel, `aria-controls` and `aria-labelledby` still connect the
two.

The components take no other prop. No hook and no part of Ark UI is
exported.

`tabsRecipe`, exported from the same entry, takes `orientation` and
`classNames`, and returns the classes of each part of a tabs component.

## Keyboard interactions

| Key                             | Action                                                                                                                                 |
| ------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| <kbd>Tab</kbd>                  | Into the tab list: moves focus to the selected tab. From it: moves focus to the panel, or to the first focusable element in the panel. |
| <kbd>Right arrow</kbd>          | In a row: moves to the next tab and selects it. From the last, to the first.                                                           |
| <kbd>Left arrow</kbd>           | In a row: moves to the previous tab and selects it. From the first, to the last.                                                       |
| <kbd>Down arrow</kbd>           | In a column: moves to the next tab and selects it. From the last, to the first.                                                        |
| <kbd>Up arrow</kbd>             | In a column: moves to the previous tab and selects it. From the first, to the last.                                                    |
| <kbd>Home</kbd>, <kbd>End</kbd> | Moves to the first tab, or the last, and selects it.                                                                                   |

The arrow keys skip a disabled tab. In a row, the up and down arrow
keys are left to the page, which they scroll. In a column, the left and
right arrow keys are.

## Accessibility

Accessibility (a11y) of the tabs:

- **Pattern.** It follows the APG
  [Tabs pattern](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/), with
  automatic activation: a tab is selected when it receives focus. The
  pattern recommends this where a panel shows without delay, and every
  panel here is already in the DOM.
- **Roles and names.** The list has `role="tablist"` and is named by
  `label`. A tab has `role="tab"`, with `aria-selected` and
  `aria-controls`. A panel has `role="tabpanel"` and is named by its
  tab. A column sets `aria-orientation="vertical"`, so that a screen
  reader user knows which arrow keys move through it.
- **Focus management.** The tab list is one stop in the tab order: the
  selected tab. The arrow keys move among the tabs (roving focus). A
  panel that contains no focusable element is focusable itself
  (`tabindex="0"`), so that the keyboard reaches its content and can
  scroll it.
- **Focus ring.** The [focus ring](../foundations/states.md#focus)
  shows inside the edge of a tab, and around a panel.
- **Not by color alone.** The selected tab has a line, a shape, so that
  color is not the only signal.
- **Target size.** On touch screens (`pointer: coarse`) a tab is at
  least 44 px tall.
- **Forced colors.** In forced-colors mode the line of the selected tab
  stays visible, and no other tab has one.
  Automated tests cover the roles and the names, every key of the table
  above in a row and in a column, the tab order into a panel with and
  without a control, the server-rendered selection, and axe on a row and
  a column. Not tested with a screen reader.

[Icons](../guides/icons.md) has the icon size for each component.
[Accessibility](../guides/accessibility.md) says what is tested across
every component, and what is not.

### Limitations

- **Controlled only.** There is no `defaultValue`: your app keeps the
  selected tab.
- **Automatic activation only.** A tab is selected as the arrow keys
  move to it. There is no manual activation, where a tab waits for
  <kbd>Enter</kbd>, for a panel that is slow to render.
- **Panels are never unmounted.** Every panel renders and stays in the
  DOM while it is hidden. There is no lazy mounting.
- **Not responsive by itself.** Tabs do not turn from a column into a
  row on a narrow viewport: your app sets `orientation` by the viewport
  it is on.
- **No link tabs and no closable tabs.** A tab is a `<button>` that
  shows a panel.
- **One style and one size.** The underline. There is no pill style and
  no `size` prop.
- **No scroll buttons.** A row that overflows scrolls horizontally with
  no visible scrollbar and no arrows: it is clipped at its edge.
- **A vertical list does not scroll.** A column is as tall as its tabs.

</Guide>

<Spec>

## Spec

This reference is for contributors who change the component: its
structure, and every value it is rendered with.

### Form

[Parts](../architecture.md#props-or-parts): the tabs and the panels are
the app's own content. The recipe is `@lynstack/gom-core/tabs`, and the
component `@lynstack/gom-react/tabs`.

It is built on the Tabs of Ark UI, which moves through the list with
the keyboard and connects each tab to its panel: tabs are among what
Ark UI is for
([TypeScript and React](../conventions.md#typescript-and-react)). It
does not use Ark UI's indicator, a line that slides from tab to tab by
animating its position and its width, which
[Motion](../foundations/motion.md) does not allow to animate, and which
waits for JavaScript to be positioned.

Ark UI gives every part an id and finds each by it: the arrow keys look
for the next tab by its id. So an app's `id` does not overwrite Ark
UI's: each part registers its id with its `Tabs` as it renders
(`tabs-ids.ts`), which passes Ark UI the ids it asks for. A part
rendered after another has that one's id immediately, in server-side
rendering too. A tab is rendered before its panel, so it points at an
app's id of a panel once the panel is in the DOM: on the server, the
`aria-controls` of the selected tab is the id the panel would have had.

### Parts

| Part       | Description                                                                     |
| ---------- | ------------------------------------------------------------------------------- |
| `Tabs`     | The root: it contains the tab list and the panels, and takes the selected value |
| `TabList`  | The row of tabs, or the column, named by its `label`                            |
| `Tab`      | One tab: a button of the list                                                   |
| `TabPanel` | The content of one tab                                                          |

- The content of a tab is its label, with an icon before the text if
  the app has one, 16 px, as a button's is.
- The line of the selected tab is an element inside each tab, which is
  displayed only while its tab is selected: it is there on the first
  paint, and forced colors renders it for that tab alone.

### Size

| What  | Value                                                                                      |
| ----- | ------------------------------------------------------------------------------------------ |
| Row   | One line, above a rule of 1 px from edge to edge                                           |
| Tab   | 40 px tall at least, 12 px of padding at each side, with 8 px between an icon and the text |
| Text  | 14 px on a 20 px line, at weight 500                                                       |
| Line  | 2 px, as wide as its tab, at its bottom edge, on the rule of the row                       |
| Ring  | Inside the tab's edge, with a corner of 10 px                                              |
| Panel | 16 px under the row, as wide as the root                                                   |

In a column, with `orientation="vertical"`:

| What   | Value                                                                |
| ------ | -------------------------------------------------------------------- |
| Column | As wide as its longest label, with a rule of 1 px along its end edge |
| Tab    | As wide as the column, its label at the start; as tall as in a row   |
| Line   | 2 px, as tall as its tab, at its end edge, on the rule of the column |
| Panel  | Next to the column, 16 px from it, in the remaining width            |

- On touch screens (`pointer: coarse`) a tab is 44 px tall at least.
- A label never wraps. A row wider than its container scrolls
  horizontally, with no visible scrollbar, and is clipped at its edge,
  which shows that there is more. The tab that receives focus scrolls
  into view. The scrollbar is hidden by `scrollbar-width`, and in a
  WebKit older than 18.2, which does not support it, by the
  `::-webkit-scrollbar` pseudo-element.
- The list has `tabindex="-1"`. Firefox makes every scrollable element
  a Tab stop, and the list would be one before its tabs: with it, Tab
  goes straight to the selected tab.
- The page never scrolls horizontally for a row of tabs, at 320 px
  either.
- A column does not scroll: it is as tall as its tabs. It fits at
  320 px with short labels, and leaves the panel little width there.
- The root is as wide as its container. An app sets another width with
  `className`, which [adds only layout](../conventions.md#classes).

### Colors

| What            | Token                                   |
| --------------- | --------------------------------------- |
| Tab             | No fill, with `muted-foreground`        |
| Tab on hover    | `foreground`                            |
| Selected tab    | `foreground`, and its line in `primary` |
| Rule of the row | `border`, and of the column             |

Each pair is one that the themes are already measured at, on the page,
a card and a popover.

### States

Of the [states](../foundations/states.md), those that apply to a tab:

| State    | What the user sees                                               | What happens                                     |
| -------- | ---------------------------------------------------------------- | ------------------------------------------------ |
| At rest  | Its label in `muted-foreground`                                  |                                                  |
| Hover    | Its label in `foreground`, over 150 ms                           | Only where a pointer hovers                      |
| Focus    | The [focus ring](../foundations/states.md#focus) inside its edge | By keyboard only (`:focus-visible`)              |
| Selected | Its label in `foreground`, and its line                          | Its panel shows, and every other is hidden       |
| Disabled | 50% opacity                                                      | It cannot be clicked, and the arrow keys skip it |

- **One tab is selected at a time**, and always one: the app's `value`
  is the `value` of a tab.
- **A panel shows with no transition.** Nothing slides and nothing
  fades: the line is under the new tab on the next paint.
- **Selecting with the arrow keys moves focus too**, and the panel
  follows it.
- There is no pressed (`:active`) state: a click selects. Busy,
  invalid, loading (a skeleton), empty and failed do not apply to a
  tab: a panel that is waiting for its content shows that itself.

### Text

The `label` of the list, and the label of each tab. The component ships
no built-in text.

### Cases

Each [case](../development.md#what-checks-a-components-styles) is
rendered in every theme and both color schemes. The examples of this
page are in English, and the others in
[Vietnamese](../foundations/language.md#vietnamese):

- the examples of this page: `tabs/sections`, `tabs/with-icons`, which
  has a disabled tab, `tabs/many`, which scrolls at 320 px,
  `tabs/vertical`, a column, `tabs/with-field` and `tabs/values`;
- `tabs/stacked-accents`, with the Vietnamese diacritics (stacked tone
  marks) Ấ, Ễ, ỗ and ự in the tabs, in capitals too, and in a panel;
- `tabs/second`, with the second tab selected from the first paint;
- `tabs/vertical-stacked-accents`, a column with Ấ, Ễ, ỗ and ự and a
  disabled tab.

Hover and focus are not cases: the contract test puts a tab in each,
and moves through a row and a column with the keyboard
(`apps/site/browser/tabs.test.ts`).

The ring inside a tab's edge is stated in
[Focus](../foundations/states.md#focus).

</Spec>

</Views>
