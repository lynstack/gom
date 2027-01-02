# CopyButton

A copy button copies a text to the clipboard, and says on itself whether
it did. Use it beside a link, a code or a number that the user takes
elsewhere.

<Import of="copy-button">

```tsx
import { CopyButton } from "@lynstack/gom-react/copy-button";
```

</Import>

<Views>

<Guide>

<Example name="copy-button/a-link">

```tsx
import { CopyButton } from "@lynstack/gom-react/copy-button";
import { LinkIcon } from "@lynstack/gom-react/icons/link";
import type { ReactNode } from "react";

const LINK = "https://example.com/orders/1024";

/** A button with its label, and one that shows its icon alone. Each says on itself that it copied. */
function CopyButtonALink(): ReactNode {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <CopyButton
        copiedLabel="Copied"
        failedLabel="Could not copy"
        icon={<LinkIcon />}
        label="Copy link"
        value={LINK}
      />
      <CopyButton
        copiedLabel="Copied"
        failedLabel="Could not copy"
        label="Copy order number"
        labelHidden
        value="1024"
      />
    </div>
  );
}

export { CopyButtonALink };
```

</Example>

## Anatomy

A copy button has two parts inside its `<button>`. You write neither:
you pass the text and the labels, and `CopyButton` renders them.

<Anatomy of="copy-button" example="copy-button/a-link">

| Part        | From                                     | Element | Description                                                                     |
| ----------- | ---------------------------------------- | ------- | ------------------------------------------------------------------------------- |
| `content`   | `<CopyButton>`                           | `span`  | What the button shows. It is as wide as the wider of `label` and `copiedLabel`. |
| `indicator` | `label`, `copiedLabel` and `failedLabel` | `span`  | The icon and the label of one state. Only that of the state is seen.            |

```tsx
<CopyButton value="…" label="…" copiedLabel="…" failedLabel="…" />
```

</Anatomy>

## Usage

```tsx
import { CopyButton } from "@lynstack/gom-react/copy-button";

function OrderLink({ url }: { url: string }) {
  return (
    <CopyButton
      value={url}
      label="Copy link"
      copiedLabel="Copied"
      failedLabel="Could not copy"
    />
  );
}
```

- `value` is the text, or a function that returns it at the press. Use
  the function for a text that is long to make, or that changes while the
  page is open.
- `label` says what is copied: "Copy link", not "Copy". After a
  press the accessible name still starts with it.
- `copiedLabel` shows for 2 seconds, and `failedLabel` for 4. Both are
  announced, so do not add a [Toast](toast.md) for the same press.
- `labelHidden` shows the icon alone. The label is then in a tooltip, and
  so is what came of a press, on a touch screen too.
- `variant` and `size` are those of a [Button](button.md), and those of
  an [IconButton](icon-button.md) with `labelHidden`.
- CopyButton takes no `onClick`. To do more than copy, call
  [`copyText`](#from-another-control) from a button of your own.

### When to use

- Next to a value that the user pastes elsewhere: a link to share, an
  order number, an API key, a command.
- In a read-only [TextField](text-field.md#buttons-in-the-field), for a
  value that the user also reads or selects.

### When not to use

- To share with another app on a phone, call the browser's share sheet
  from a [Button](button.md).
- To copy what the user selected in an editor, leave it to the browser:
  they know the keys.

### Do and don't

<Rules>

<Do example="copy-button/in-a-field">

**Do** say what is copied in the label, and put the button in the field
that holds the value.

</Do>

<Dont example="copy-button/vague-label">

**Don't** give two buttons of a page the same label. A screen reader user
cannot tell which value each one copies.

</Dont>

</Rules>

## Examples

### In a field

A read-only TextField shows the value, and its `actions` hold the
button. Give the button `size="sm"` in a field of 40 px, and `size="xs"`
in a `compact` one.

<Example name="copy-button/in-a-field">

```tsx
import { CopyButton } from "@lynstack/gom-react/copy-button";
import type { ReactNode } from "react";
import { TextField } from "@lynstack/gom-react/text-field";

const LINK = "https://example.com/orders/1024";

/** A value to read and copy: a read-only text field, with the button in it. The button is 32 px, `sm`, in a field of 40 px. */
function CopyButtonInAField(): ReactNode {
  return (
    <div className="grid w-full max-w-80 gap-4">
      <TextField
        actions={
          <CopyButton
            copiedLabel="Copied"
            failedLabel="Could not copy"
            label="Copy share link"
            labelHidden
            size="sm"
            value={LINK}
          />
        }
        description="Anyone with the link can see the order."
        label="Share link"
        readOnly
        value={LINK}
      />
    </div>
  );
}

export { CopyButtonInAField };
```

</Example>

### Sizes

The five sizes are 28, 32, 36, 40 and 48 px. On touch screens
(`pointer: coarse`) every button is at least 44 px tall.

<Example name="copy-button/sizes">

```tsx
import { CopyButton } from "@lynstack/gom-react/copy-button";
import type { CopyButtonSize } from "@lynstack/gom-react/copy-button";
import type { ReactNode } from "react";

const SIZES: readonly CopyButtonSize[] = ["xs", "sm", "compact", "md", "lg"];

/** The five sizes, those of a button and of an icon button: 28, 32, 36, 40 and 48 px. */
function CopyButtonSizes(): ReactNode {
  return (
    <div className="grid gap-3">
      {SIZES.map((size) => (
        <div className="flex items-center gap-3" key={size}>
          <CopyButton
            copiedLabel="Copied"
            failedLabel="Could not copy"
            label="Copy code"
            labelHidden
            size={size}
            value="GOM-2027"
            variant="outline"
          />
          <CopyButton
            copiedLabel="Copied"
            failedLabel="Could not copy"
            label="Copy code"
            size={size}
            value="GOM-2027"
            variant="outline"
          />
        </div>
      ))}
    </div>
  );
}

export { CopyButtonSizes };
```

</Example>

### Text that is loaded first

Return a promise from `value`, and start nothing before the press. The
button hands the promise to the browser at once: Safari refuses to copy
after a wait. When the promise rejects, the button shows `failedLabel`.

<Example name="copy-button/loaded-first">

```tsx
"use client";

import { CopyButton } from "@lynstack/gom-react/copy-button";
import type { ReactNode } from "react";

/** Makes a link that only the server can make: your app asks its server here. */
async function createLink(): Promise<string> {
  const invite = await Promise.resolve({ code: "8f2c" });
  return `https://example.com/invite/${invite.code}`;
}

/** The text is loaded at the press: `value` returns its promise, and the button hands it to the browser at once. */
function CopyButtonLoadedFirst(): ReactNode {
  return (
    <CopyButton
      copiedLabel="Link copied"
      failedLabel="Could not copy"
      label="Copy an invite link"
      value={createLink}
      variant="primary"
    />
  );
}

export { CopyButtonLoadedFirst };
```

</Example>

### From another control

`copyText`, of `@lynstack/gom-react/clipboard`, copies from any control,
such as an item of a [Menu](menu.md). Call it in the handler of the
press. It resolves to `true` once the text is copied and to `false` when
it could not be, and never throws. It shows nothing: your app says what
came of it.

<Example name="copy-button/in-a-menu">

```tsx
"use client";

import { Menu, MenuItem } from "@lynstack/gom-react/menu";
import { useState, useTransition } from "react";
import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { announce } from "@lynstack/gom-react/announce";
import { copyText } from "@lynstack/gom-react/clipboard";

/** An item of a menu that copies calls `copyText`, and the app says what came of it: the menu is gone by then. */
function CopyButtonInAMenu(): ReactNode {
  const [told, setTold] = useState("Nothing copied yet.");
  const [, startCopying] = useTransition();

  function copyLink(): void {
    startCopying(async () => {
      const copied = await copyText("https://example.com/orders/1024");
      const result = copied ? "Link copied." : "Could not copy the link.";
      setTold(result);
      announce(result);
    });
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Menu trigger={<Button>Share</Button>}>
        <MenuItem onSelect={copyLink}>Copy link</MenuItem>
        <MenuItem
          onSelect={() => {
            setTold("Your app sends the email here.");
          }}
        >
          Send by email
        </MenuItem>
      </Menu>
      <p className="text-sm text-muted-foreground">{told}</p>
    </div>
  );
}

export { CopyButtonInAMenu };
```

</Example>

## Props

<Props of="CopyButtonProps">

| Prop          | Type                                                                                                                                                                | Default  | Description                                                                                                                                                                                                     |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `value`       | `string \| (() => Promise<string> \| string)`                                                                                                                       | Required | The text to copy, or a function that gives it when the button is pressed. For text that has to be loaded first, return its promise: the button hands it to the browser within the press, which Safari asks for. |
| `label`       | `string`                                                                                                                                                            | Required | The accessible name, and the visible text unless `labelHidden`: what is copied, "Copy link". After a press the name still starts with it.                                                                       |
| `copiedLabel` | `string`                                                                                                                                                            | Required | What the button shows for 2 seconds once the text is copied, and says to a screen reader: "Copied".                                                                                                             |
| `failedLabel` | `string`                                                                                                                                                            | Required | What the button shows for 4 seconds when the text could not be copied, and says to a screen reader: "Could not copy". A browser refuses to copy on a page that is not served over HTTPS, for one.               |
| `labelHidden` | `boolean`                                                                                                                                                           | `false`  | Hides the label visually: the button shows its icon alone, and its label in a tooltip on hover and on keyboard focus. What came of a press then shows in that tooltip, also after a touch.                      |
| `icon`        | `Readonly<ReactElement>`                                                                                                                                            | —        | The icon of the button while it waits for a press, sized by the button. A CopyIcon when left out.                                                                                                               |
| `variant`     | `"primary" \| "secondary" \| "outline" \| "ghost" \| "destructive" \| "destructive-ghost" \| "destructive-outline" \| "link" \| "active" \| "success" \| "warning"` | —        | The look: that of a Button, `secondary` when left out, or with `labelHidden` that of an IconButton, which has no `link` and no `destructive-ghost` or `destructive-outline`, and is `ghost` when left out.      |
| `size`        | `"xs" \| "sm" \| "compact" \| "md" \| "lg"`                                                                                                                         | `"md"`   | The size: that of a Button, or of an IconButton with `labelHidden`.                                                                                                                                             |
| `disabled`    | `boolean`                                                                                                                                                           | `false`  | The native `disabled` attribute, for when there is nothing to copy yet. The button cannot be clicked or focused.                                                                                                |
| `className`   | `string`                                                                                                                                                            | —        | Classes for layout only, on the `<button>`: margin, grid placement.                                                                                                                                             |
| `id`          | `string`                                                                                                                                                            | —        | The `id` of the `<button>`.                                                                                                                                                                                     |
| `ref`         | `Ref<HTMLButtonElement>`                                                                                                                                            | —        | A ref to the `<button>`.                                                                                                                                                                                        |
| `data-*`      | `boolean \| number \| string`                                                                                                                                       | —        | Any `data-*` attribute, such as `data-testid`. It is set on the component's root element (for an overlay, the element that holds its content), and never replaces an attribute the component sets itself.       |

</Props>

`copyButtonRecipe`, exported beside the component, takes `size`,
`labelHidden` and `classNames`, and returns the class names of what
stands in the button. The button itself wears `buttonRecipe`, or
`iconButtonRecipe` with `labelHidden`.

## Keyboard interactions

| Key                                | Action                                                              |
| ---------------------------------- | ------------------------------------------------------------------- |
| <kbd>Tab</kbd>                     | Moves focus to the button, in page order                            |
| <kbd>Enter</kbd>, <kbd>Space</kbd> | Copies the text                                                     |
| <kbd>Escape</kbd>                  | Hides the tooltip of a button with `labelHidden`. Focus stays on it |

## Accessibility

Accessibility (a11y) of the copy button:

- **Role and name.** It is a native `<button>` named by `label`, before
  and after a press: a name that changes under the focus is read again by
  some screen readers, over the announcement.
- **Announcements.** `copiedLabel` is announced politely, and
  `failedLabel` at once.
- **Focus.** The button keeps focus after a press.
- **Not color alone.** The icon and the label both change.
- **Target size.** At least 44 px on touch screens (`pointer: coarse`).

Automated tests cover the name, what is copied, both announcements, the
time each label shows, the width before and after, and axe on every
state. Not tested with a screen reader.

[Accessibility](../guides/accessibility.md) says what is tested across
every component, and what is not.

### Limitations

- It copies plain text only: no image, and no formatted text.
- A browser lets a page copy only over HTTPS or on `localhost`, and only
  from a press. Elsewhere the button shows `failedLabel`.
- The button grows when `failedLabel` is longer than its other labels.
- The times that the labels show for cannot be changed.
- There is no `busy`: while a text is loading, the button shows its
  label.

</Guide>

<Spec>

## Spec

This section is for contributors who change the component: what it is
made of, and each value it renders with.

### Form

[Props](../architecture.md#props-or-parts): a native `<button>` in the
recipe of a [Button](button.md), or in that of an
[IconButton](icon-button.md) inside a [Tooltip](tooltip.md). The recipe
of what it holds is `@lynstack/gom-core/copy-button`, and the component
`@lynstack/gom-react/copy-button`.

Ark UI has a Clipboard. It writes only a text that is at hand, holds no
failure and announces nothing, so the button uses `copyText` of the core,
and the name of its `indicator`.

### Measures

| Size      | Height | Icon  | Icon with `labelHidden` |
| --------- | ------ | ----- | ----------------------- |
| `xs`      | 28 px  | 14 px | 14 px                   |
| `sm`      | 32 px  | 16 px | 16 px                   |
| `compact` | 36 px  | 16 px | 16 px                   |
| `md`      | 40 px  | 16 px | 20 px                   |
| `lg`      | 48 px  | 16 px | 20 px                   |

The labels stand one over the other, so the button is as wide before a
press as after it.

### States

Those of a [Button](button.md#states), without busy, and two of its own:

| State  | What the user sees                   | For       |
| ------ | ------------------------------------ | --------- |
| Copied | A check and `copiedLabel`            | 2 seconds |
| Failed | A warning triangle and `failedLabel` | 4 seconds |

With `labelHidden` the icon changes, and the tooltip opens with the
label of the state. Of two presses, the last one is shown.

### Text

The three labels are props. The component ships no built-in text.

### Cases

Each [case](../development.md#what-checks-a-components-styles) is
rendered in every theme and both color schemes. The examples of this
page have their text in English, and every other case in
[Vietnamese](../foundations/language.md#vietnamese):

- the examples of this page: `copy-button/a-link`,
  `copy-button/in-a-field`, `copy-button/sizes`,
  `copy-button/loaded-first`, `copy-button/in-a-menu`, and
  `copy-button/vague-label`, what not to do;
- `copy-button/disabled`;
- `copy-button/stacked-accents`, with Ấ, Ễ, Ỗ and Ự in the label.

Copied and failed are not cases: the contract test presses the button,
with a clipboard that takes the text and with one that refuses it
(`apps/site/browser/copy-button.test.ts`).

</Spec>

</Views>
