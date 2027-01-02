# Accordion

An accordion is a set of rows that open and close what is under them:
common questions, groups of settings.

<Import of="accordion">

```tsx
import {
  Accordion,
  AccordionItem,
  AccordionSwitch,
} from "@lynstack/gom-react/accordion";
```

</Import>

<Views>

<Guide>

<Example name="accordion/questions">

```tsx
import { Accordion, AccordionItem } from "@lynstack/gom-react/accordion";
import type { ReactNode } from "react";

/** Common questions: each title is a heading of level 3, under the page's own of level 2. */
function AccordionQuestions(): ReactNode {
  return (
    <Accordion
      className="w-full max-w-md"
      defaultValue={["account"]}
      headingLevel={3}
    >
      <AccordionItem title="Does the reader need an account?" value="account">
        <p className="text-muted-foreground">
          No. Anyone with the link can open it, on a phone or on a computer.
        </p>
      </AccordionItem>
      <AccordionItem title="How long is a recording kept?" value="kept">
        <p className="text-muted-foreground">
          You choose, from one hour to thirty days.
        </p>
      </AccordionItem>
      <AccordionItem title="Can I take a link back?" value="taken-back">
        <p className="text-muted-foreground">
          Yes, at any time. The link stops working at once.
        </p>
      </AccordionItem>
    </Accordion>
  );
}

export { AccordionQuestions };
```

</Example>

## Anatomy

An accordion has ten parts. You write three components, and they render
the rest.

<Anatomy of="accordion" example="accordion/workshop">

| Part            | From                | Element             | Description                                                                                  |
| --------------- | ------------------- | ------------------- | -------------------------------------------------------------------------------------------- |
| `root`          | `<Accordion>`       | `div`               | The set of rows: lines alone, or a card around them.                                         |
| `item`          | `<AccordionItem>`   | `div`               | One row, with what it opens.                                                                 |
| `itemTrigger`   |                     | `button`            | The whole row. It is in a heading when the accordion has a `headingLevel`.                   |
| `icon`          | `icon`              | `span`              | Your own icon, 16 px.                                                                        |
| `title`         | `title`             | `span`              | The text of the row.                                                                         |
| `detail`        | `detail`            | `span`              | The state of what is inside, in a few words, cut with an ellipsis where it does not fit.     |
| `itemIndicator` |                     | `svg`               | The arrow, which points up while the item is open.                                           |
| `itemContent`   |                     | `div role="region"` | What opens and closes. Named by the row.                                                     |
| `body`          | `children`          | `div`               | Your content, with the padding around it.                                                    |
| `switchRow`     | `<AccordionSwitch>` | `label`             | A row that is a switch. It holds the `icon`, and the parts of a [Switch](switch.md#anatomy). |

```tsx
<Accordion>
  <AccordionItem title="…" value="…">
    …
  </AccordionItem>
  <AccordionSwitch checked={…} label="…" onCheckedChange={…} />
</Accordion>
```

</Anatomy>

## Usage

```tsx
import { Accordion, AccordionItem } from "@lynstack/gom-react/accordion";

<Accordion defaultValue={["account"]} headingLevel={3}>
  <AccordionItem title="Does the reader need an account?" value="account">
    No. Anyone with the link can open it.
  </AccordionItem>
  <AccordionItem title="How long is a recording kept?" value="kept">
    You choose, from one hour to thirty days.
  </AccordionItem>
</Accordion>;
```

- Each item has a `value`, its name among the items.
- By default the accordion keeps which items are open: `defaultValue`
  opens some at first. To control them, pass `value` and
  `onValueChange`.
- Several items can be open at once. With `single`, opening one closes
  the other, and the open one can still be closed.
- Set `headingLevel` when the titles are headings of the page, as common
  questions are: one level under the heading above them. Screen reader
  users move from heading to heading.
- What is closed stays in the DOM. What the user typed there is kept,
  search engines read it, and the browser's find in page opens it
  ([Find in page](#find-in-page)).
- For a setting that is on or off and holds nothing more, use an
  `AccordionSwitch`, whose row is the switch. It takes no `value`: it
  opens nothing.
- The words of the title and the detail are the name of the row, so
  write both to be read on: "Expiry, 7 days left".

### When to use

- For content that each user needs a part of: common questions, groups
  of settings.
- With `variant="card"` and a `detail`, for settings whose state is read
  without opening them.

### When not to use

- For what every user must read, write it in the page.
- For views of one subject, one shown at a time, use
  [Tabs](tabs.md).
- For actions behind a button, use a [Menu](menu.md).
- For steps that must be done in order, use a stepper of your own: any
  item can be opened at any time.

### Do and don't

<Rules>

<Do example="accordion/settings">

**Do** say the state of a closed row in its `detail`, so that the user
opens only what they want to change.

</Do>

<Dont example="accordion/hides-an-error">

**Don't** hide what the user must know. Nobody sees here that a payment
failed. Use a [Banner](banner.md).

</Dont>

</Rules>

## Examples

### Rows of settings

`variant="card"` puts the rows in one card. Each can have your own
`icon`, and a `detail` at its end. Here your app controls which one is
open.

<Example name="accordion/settings">

```tsx
"use client";

import { Accordion, AccordionItem } from "@lynstack/gom-react/accordion";
import { Button } from "@lynstack/gom-react/button";
import { ClockIcon } from "@lynstack/gom-react/icons/clock";
import { LockIcon } from "@lynstack/gom-react/icons/lock";
import type { ReactNode } from "react";
import { useState } from "react";

/** The days that a link lasts at first, and what a press adds. */
const OPENS_WITH = 7;
const MORE = 7;

/** Rows of settings in a card, one open at a time: each says its state at the end of the row, so that it is read without opening it. */
function AccordionSettings(): ReactNode {
  const [open, setOpen] = useState<readonly string[]>(["expiry"]);
  const [days, setDays] = useState(OPENS_WITH);
  return (
    <Accordion
      className="w-full max-w-md"
      onValueChange={setOpen}
      single
      value={open}
      variant="card"
    >
      <AccordionItem
        detail="Off"
        icon={<LockIcon />}
        title="Encryption"
        value="encryption"
      >
        <p className="text-muted-foreground">
          Choose a passphrase before you send the link.
        </p>
      </AccordionItem>
      <AccordionItem
        detail={`${days} days left`}
        icon={<ClockIcon />}
        title="Expiry"
        value="expiry"
      >
        <p className="text-muted-foreground">
          The recording is deleted when its time is up.
        </p>
        <Button
          className="mt-3"
          onClick={() => {
            setDays(days + MORE);
          }}
          size="sm"
        >
          Add 7 days
        </Button>
      </AccordionItem>
    </Accordion>
  );
}

export { AccordionSettings };
```

</Example>

### A switch, a disabled row and one that deletes

An `AccordionSwitch` turns a setting on or off in its row. A `disabled`
row says why in its `detail`. Put the row that deletes last, with
`variant="destructive"`, and ask for a confirmation before you delete.

<Example name="accordion/workshop">

```tsx
"use client";

import {
  Accordion,
  AccordionItem,
  AccordionSwitch,
} from "@lynstack/gom-react/accordion";
import { Button } from "@lynstack/gom-react/button";
import { ClockIcon } from "@lynstack/gom-react/icons/clock";
import { FileIcon } from "@lynstack/gom-react/icons/file";
import { InboxIcon } from "@lynstack/gom-react/icons/inbox";
import type { ReactNode } from "react";
import { TrashIcon } from "@lynstack/gom-react/icons/trash";
import { useState } from "react";

function askToDelete(): void {
  // Your app asks for a confirmation here, then deletes the workshop.
}

/** The row that deletes, and what it opens: what is lost, and the button. */
function deletion(): ReactNode {
  return (
    <AccordionItem
      icon={<TrashIcon />}
      title="Delete the workshop"
      value="delete"
      variant="destructive"
    >
      <p className="text-muted-foreground">
        Its orders, glazes and photos are deleted for good.
      </p>
      <Button
        className="mt-3"
        onClick={askToDelete}
        size="sm"
        variant="destructive"
      >
        Delete
      </Button>
    </AccordionItem>
  );
}

/** Settings of a workshop: one that is on or off in its row, one that is not available yet, and the one that deletes, last. */
function AccordionWorkshop(): ReactNode {
  const [takes, setTakes] = useState(true);
  return (
    <Accordion
      className="w-full max-w-md"
      defaultValue={["hours"]}
      single
      variant="card"
    >
      <AccordionSwitch
        checked={takes}
        description="While it is off, your page says that you are away."
        icon={<InboxIcon />}
        label="Take new orders"
        onCheckedChange={setTakes}
      />
      <AccordionItem
        detail="8 to 17"
        icon={<ClockIcon />}
        title="Opening hours"
        value="hours"
      >
        <p className="text-muted-foreground">Closed on Sunday.</p>
      </AccordionItem>
      <AccordionItem
        detail="Needs a tax number"
        disabled
        icon={<FileIcon />}
        title="Invoices"
        value="invoices"
      >
        <p className="text-muted-foreground">Each order gets an invoice.</p>
      </AccordionItem>
      {deletion()}
    </Accordion>
  );
}

export { AccordionWorkshop };
```

</Example>

### One open at a time

Use `single` where two open items are never read together. It moves what
is under the pointer when it closes an item above, so leave it out for
long content.

<Example name="accordion/single">

```tsx
import { Accordion, AccordionItem } from "@lynstack/gom-react/accordion";
import type { ReactNode } from "react";

/** One item open at most: opening one closes the other, and the open one can still be closed. */
function AccordionSingle(): ReactNode {
  return (
    <Accordion className="w-full max-w-md" headingLevel={3} single>
      <AccordionItem title="On a phone" value="phone">
        <p className="text-muted-foreground">
          Open the link, then choose Add to Home Screen.
        </p>
      </AccordionItem>
      <AccordionItem title="On a computer" value="computer">
        <p className="text-muted-foreground">
          Open the link, then choose Install in the address bar.
        </p>
      </AccordionItem>
    </Accordion>
  );
}

export { AccordionSingle };
```

</Example>

## Find in page

When the user searches the page with <kbd>Ctrl</kbd> <kbd>F</kbd>, the
browser searches closed items too, and opens the one that holds the
words. So does a link to an element inside a closed item. Your
`onValueChange` is called, as for a press.

It needs Chrome 102, Safari 26.2 or Firefox 148
([Browser support](../guides/browser-support.md#what-needs-a-newer-browser)).
In an older browser, find in page skips what is closed.

There is no prop that keeps closed content out of the DOM, because
nothing would be found there. What is in a closed item that is
`disabled` is not found either. If an item is expensive to render, control
the accordion and render its content once its `value` is open.

## Props

### Props of Accordion

<Props of="AccordionProps">

| Prop            | Type                                 | Default   | Description                                                                                                                                                                                                    |
| --------------- | ------------------------------------ | --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `children`      | `ReactNode`                          | Required  | The `AccordionItem`s, and the `AccordionSwitch`es among them.                                                                                                                                                  |
| `variant`       | `"plain" \| "card"`                  | `"plain"` | What surrounds the rows: `plain`, a line above and below each, for questions in a page, or `card`, a card around them all, for rows of settings.                                                               |
| `single`        | `boolean`                            | `false`   | Keeps one item open at most: opening one closes the other. The user can still close the open one.                                                                                                              |
| `headingLevel`  | `AccordionHeadingLevel`              | —         | The level of the heading that each title is, 2 to 6: one under the heading above the accordion, so that a screen reader lists the titles among the headings of the page. Without it a title is a button alone. |
| `value`         | `readonly string[]`                  | —         | The `value` of each open item, when your app controls them. Without it, the accordion keeps its own.                                                                                                           |
| `onValueChange` | `(value: readonly string[]) => void` | —         | Called with the `value` of each item that is open, when the user opens or closes one. With `value`, set it from this.                                                                                          |
| `defaultValue`  | `readonly string[]`                  | `[]`      | The `value` of each item that is open at first, when your app does not control them.                                                                                                                           |
| `className`     | `string`                             | —         | Classes for layout only, on the root element: margin, width, grid placement.                                                                                                                                   |
| `id`            | `string`                             | —         | The `id` of the root element. When omitted, the accordion generates one.                                                                                                                                       |
| `ref`           | `Ref<HTMLDivElement>`                | —         | A ref to the root element, a `<div>` that contains the items.                                                                                                                                                  |
| `data-*`        | `boolean \| number \| string`        | —         | Any `data-*` attribute, such as `data-testid`. It is set on the component's root element (for an overlay, the element that holds its content), and never replaces an attribute the component sets itself.      |

</Props>

### Props of AccordionItem

<Props of="AccordionItemProps">

| Prop        | Type                          | Default     | Description                                                                                                                                                                                                              |
| ----------- | ----------------------------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `value`     | `string`                      | Required    | Its name among the items, which `value` of the Accordion holds while it is open.                                                                                                                                         |
| `title`     | `ReactNode`                   | Required    | The title: the text of the row, and the accessible name of what it opens.                                                                                                                                                |
| `icon`      | `ReactNode`                   | —           | Your own icon before the title, 16 px. Hide it from screen readers.                                                                                                                                                      |
| `detail`    | `ReactNode`                   | —           | The state of what is inside, in a few words, at the end of the row: "7 days left". It is cut with an ellipsis where it does not fit.                                                                                     |
| `variant`   | `"neutral" \| "destructive"`  | `"neutral"` | What the item is for: `destructive` marks what deletes, or cannot be undone. Its icon and its title are in the color `destructive`.                                                                                      |
| `disabled`  | `boolean`                     | `false`     | Disables the row, for content that is not available yet: it cannot be clicked or focused, the arrow keys skip it, and the browser's find in page does not open it. An item that is open stays open. Say why in `detail`. |
| `children`  | `ReactNode`                   | Required    | What the row opens: your own content. It stays in the DOM while it is closed.                                                                                                                                            |
| `className` | `string`                      | —           | Classes for layout only, on the element that holds the row and its content.                                                                                                                                              |
| `id`        | `string`                      | —           | The `id` of the button. When omitted, the item generates one.                                                                                                                                                            |
| `ref`       | `Ref<HTMLButtonElement>`      | —           | A ref to the button, the whole row: use it to move focus to the item.                                                                                                                                                    |
| `data-*`    | `boolean \| number \| string` | —           | Any `data-*` attribute, such as `data-testid`. It is set on the component's root element (for an overlay, the element that holds its content), and never replaces an attribute the component sets itself.                |

</Props>

### Props of AccordionSwitch

<Props of="AccordionSwitchProps">

| Prop              | Type                          | Default  | Description                                                                                                                                                                                                  |
| ----------------- | ----------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `label`           | `ReactNode`                   | Required | The label: the accessible name of the switch, and the text of the row. It names the setting, and stays the same on and off.                                                                                  |
| `description`     | `ReactNode`                   | —        | Help text that says what turning the switch on does, shown under the label. A screen reader reads it after the label, through `aria-describedby`. Nothing renders for `undefined`, `null`, `false` and `""`. |
| `icon`            | `ReactNode`                   | —        | Your own icon before the label, 16 px. Hide it from screen readers.                                                                                                                                          |
| `checked`         | `boolean`                     | Required | Whether the switch is on. The switch is controlled: it shows this value.                                                                                                                                     |
| `onCheckedChange` | `(checked: boolean) => void`  | Required | Called with the new state when the user toggles the switch, `true` for on. Set `checked` here. Not called while `busy` or `disabled`.                                                                        |
| `name`            | `string`                      | —        | The name a form submits the switch under while it is on, with the value `on`, as for a native checkbox. Without it, a form submits nothing for the switch.                                                   |
| `busy`            | `boolean`                     | `false`  | The loading state: the change is being saved. The switch ignores clicks and Space and is exposed as `aria-disabled`. Unlike `disabled`, it keeps focus.                                                      |
| `disabled`        | `boolean`                     | `false`  | The native `disabled` attribute, for a setting that is not available yet. The switch cannot be clicked or focused, and a form submits nothing for it. For a change that is being saved, use `busy`.          |
| `className`       | `string`                      | —        | Classes for layout only, on the element that holds the row.                                                                                                                                                  |
| `id`              | `string`                      | —        | The id of the input. The ids of the label and of the description derive from it, with the suffixes `-label` and `-description`. Without it, React generates one (`useId`).                                   |
| `ref`             | `Ref<HTMLInputElement>`       | —        | A ref to the `<input>`, which is the element that receives focus: use it to move focus to the switch.                                                                                                        |
| `data-*`          | `boolean \| number \| string` | —        | Any `data-*` attribute, such as `data-testid`. It is set on the component's root element (for an overlay, the element that holds its content), and never replaces an attribute the component sets itself.    |

</Props>

`accordionRecipe`, exported beside the components, takes `variant`,
`itemVariant`, `detailed` and `classNames`, and returns the class names of
each part. The parts inside the row of a switch wear those of
`switchRecipe`.

## Keyboard interactions

| Key                                | Action                                        |
| ---------------------------------- | --------------------------------------------- |
| <kbd>Tab</kbd>                     | Moves focus to the next row, in page order    |
| <kbd>Enter</kbd>, <kbd>Space</kbd> | Opens or closes the item                      |
| <kbd>↓</kbd>, <kbd>↑</kbd>         | Moves focus to the next row, the previous row |
| <kbd>Home</kbd>, <kbd>End</kbd>    | Moves focus to the first row, the last row    |
| <kbd>Space</kbd>, on a switch      | Turns it on or off                            |

The arrow keys, <kbd>Home</kbd> and <kbd>End</kbd> go among the rows that
open, and pass by a disabled one and a switch, which <kbd>Tab</kbd>
reaches.

## Accessibility

Accessibility (a11y) of the accordion follows the
[APG Accordion pattern](https://www.w3.org/WAI/ARIA/apg/patterns/accordion/):

- **Role and name.** Each row is a `<button>` that says whether it is
  open, through `aria-expanded`, and points at what it opens. The pattern
  asks for a heading around it: set `headingLevel`.
- **Switch.** The row of an `AccordionSwitch` is a `<label>` around a
  native checkbox with `role="switch"`, as a [Switch](switch.md) is.
- **Regions.** What is open is a `region`, named by its row. The pattern
  advises against many regions at once: with more than six items, use
  `single`.
- **Focus.** The [focus ring](../foundations/states.md#focus) is around a
  plain row, and inside the edge of a row in a card.
- **Target size.** A row is at least 44 px tall, with every pointer.
- **Not color alone.** The arrow turns, and the content shows. A row that
  deletes says so in its title.
- **Reduced motion.** With `prefers-reduced-motion` an item opens and
  closes at once.

Automated tests cover the roles and names, the keys, the focus ring, the
height as it opens, reduced motion, a link into a closed item in the
browsers that open one, and axe on every state. Find in page itself is
not tested, and neither is a screen reader.

### Limitations

- **A closed item needs JavaScript to open.** What is open in the
  server-rendered HTML can be read without it.
- **An item that is disabled while it is open stays open.** With `single`,
  another that opens closes it, and the user cannot open it again until it
  is enabled.
- **A row that is disabled while it has the focus** makes the next arrow
  key go wrong: move the focus first.
- Reversed half way, the animation starts again from its end.
- A row that opens holds a title, an icon and a detail, and no control of
  its own: a button cannot hold another. A row that is a switch opens
  nothing.

</Guide>

<Spec>

## Spec

This section is for contributors who change the component: what it is
made of, and each value it renders with.

### Form

[Parts](../architecture.md#props-or-parts): an accordion holds the app's
own content. The recipe is `@lynstack/gom-core/accordion`, and the
components `@lynstack/gom-react/accordion`.

It is built on Ark UI's Accordion. The browser's `<details>` opens
without JavaScript, but cannot animate to the height of its content in
every supported browser. Ark UI measures the content and gives its
height to the stylesheet, as `--height`.

Ark UI hides what is closed with `hidden`, which find in page skips. The
binding sets `hidden="until-found"` on the element, and opens the item
on the `beforematch` event of the browser. React writes `hidden` as a
boolean, so the server's HTML has a plain `hidden` until the page is
hydrated.

An item is a named group, `group/accordion`. A plain `group` would be
read by a control that an app puts in the content: a switch and a
checkbox draw their state from the nearest group above them.

### Parts

| Part    | Description                                                                           |
| ------- | ------------------------------------------------------------------------------------- |
| Row     | Icon, title, detail and arrow, 12 px apart, centered. Lines in `border` between items |
| Title   | Wraps. With a detail it takes two thirds of the row at most                           |
| Detail  | One line, at the end, cut with an ellipsis                                            |
| Content | Cut only while it opens or closes, so a focus ring inside is whole at rest            |
| Switch  | Icon, words and track, 12 px apart, level with the first line of the label            |

### Size

| What                     | `plain`     | `card`      |
| ------------------------ | ----------- | ----------- |
| Height of a row          | 44 px least | 44 px least |
| Sides                    | None        | 16 px       |
| Corner                   | None        | 16 px       |
| Above, below a switch    | 10 px       | 10 px       |
| Above, below the content | 0, 16 px    | 4 px, 16 px |

The title is 14 px on a 20 px line at weight 500, the detail and the
content at weight 400. The icon and the arrow are 16 px.

### Colors

|                        | `plain`                         | `card`                                      |
| ---------------------- | ------------------------------- | ------------------------------------------- |
| Surface                | None                            | `card`, with a border and lines in `border` |
| Row, hovered           | The title underlined            | `accent`                                    |
| Icon, detail and arrow | `muted-foreground`              | `muted-foreground`                          |
| Row that deletes       | Icon and title in `destructive` | The same, and `destructive/10` hovered      |

### Motion

| What                    | Duration                                             |
| ----------------------- | ---------------------------------------------------- |
| An item opens or closes | 200 ms, `ease-out`: its height, as the content fades |
| The arrow turns         | 150 ms, `ease-out`                                   |

Only it and the submenu of a [Sidebar](sidebar.md) animate a height
([Motion](../foundations/motion.md#what-may-change)). An item that is
open when the page loads does not animate.

### States

Of the [states](../foundations/states.md), those that apply: hovered,
focused, disabled, which is 50% opacity, and open, which is selected in
the list of states. A switch has those of a [Switch](switch.md#states), and
can be busy. A row does
not scale while it is pressed: it is as wide as its page.

### Text

The title, the detail and the content are the app's. The component ships
no built-in text.

### Cases

Each [case](../development.md#what-checks-a-components-styles) is
rendered in every theme and both color schemes. The examples of this
page have their text in English, and every other case in
[Vietnamese](../foundations/language.md#vietnamese):

- the examples of this page: `accordion/questions`,
  `accordion/settings`, `accordion/workshop`, `accordion/single`, and
  `accordion/hides-an-error`, what not to do;
- `accordion/plain`, `accordion/card` and `accordion/card-single`, three
  rows with the second open, one of them with a detail too long for its
  row;
- `accordion/stacked-accents`, with Ấ, Ễ, ỗ and ự in the title, the
  detail and the content;
- `accordion/long-title`, in a narrow column, where a title wraps and a
  word with no space breaks;
- `accordion/kinds-plain` and `accordion/kinds-card`, every kind of row:
  disabled, a switch that works, one that is saving and one that is
  disabled, and one that deletes, with a button that disables the last
  two.

</Spec>

</Views>
