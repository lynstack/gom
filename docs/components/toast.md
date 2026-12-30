# Toast

A toast is a short message rendered over the page to confirm that
something happened: a change was saved, a link was copied, a message
could not be sent. It does not move focus, and it goes away by itself.
Your app renders one `Toaster`, and shows a toast by calling `toast`.
It is also known as a snackbar or a notification.

<Import of="toast">

```tsx
import { dismissToast, toast, Toaster } from "@lynstack/gom-react/toast";
```

</Import>

<Views>

<Guide>

<Example name="toast/saved">

```tsx
"use client";

import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { toast } from "@lynstack/gom-react/toast";

/**
 * A button that confirms in a toast that its action succeeded.
 * The layout of your app renders the `Toaster` that shows it.
 */
function ToastSaved(): ReactNode {
  return (
    <Button
      onClick={() => {
        toast({ title: "Changes saved", variant: "success" });
      }}
      variant="primary"
    >
      Save
    </Button>
  );
}

export { ToastSaved };
```

</Example>

## Anatomy

A toast has eleven parts. You write one component, `<Toaster>`, once.
The other parts come from the options you pass to `toast`, or are
rendered by the component. The toast below is rendered inline: a real
one is positioned at the edge of the viewport.

<Anatomy of="toast" example="toast/with-action">

| Part            | From          | Element             | Description                                                                                                                   |
| --------------- | ------------- | ------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `group`         | `<Toaster>`   | `div role="region"` | The toast region, at the edge of the viewport. Its accessible name is `label`.                                                |
| `root`          | `toast(…)`    | `fieldset`          | One toast, a group. Its accessible name is its title, and its accessible description is its description.                      |
| `mark`          | `variant`     | `svg`               | The status icon of the variant: a check in a circle, or an exclamation mark in a triangle or in a circle. `neutral` has none. |
| `body`          |               | `div`               | The text, and the action after it.                                                                                            |
| `words`         |               | `div`               | The title and the description.                                                                                                |
| `title`         | `title`       | `div`               | What happened.                                                                                                                |
| `description`   | `description` | `div`               | A detail, or what to do about it, under the title.                                                                            |
| `actionTrigger` | `action`      | `button`            | The one action of the toast. A click also closes the toast.                                                                   |
| `closeTrigger`  | `closeLabel`  | `button`            | The close button, whose accessible name is the `closeLabel` of the `Toaster`.                                                 |
| `icon`          |               | `svg`               | The cross inside the close button.                                                                                            |
| `clearTrigger`  | `clearLabel`  | `button`            | The button that dismisses every visible toast, after the oldest toast of an expanded stack.                                   |

```tsx
<Toaster label="…" closeLabel="…" clearLabel="…" />;

toast({
  title: "…",
  description: "…",
  variant: "success",
  action: { label: "…", onClick },
});
```

</Anatomy>

## Usage

Render one `Toaster`, in the root layout of your app:

```tsx
import { Toaster } from "@lynstack/gom-react/toast";
import type { ReactNode } from "react";

export function AppLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <Toaster
        clearLabel="Clear all"
        closeLabel="Close"
        label="Notifications"
      />
    </>
  );
}
```

Then call `toast` where something happens:

```tsx
"use client";

import { Button } from "@lynstack/gom-react/button";
import { toast } from "@lynstack/gom-react/toast";

export function CopyLink() {
  return (
    <Button
      onClick={() => {
        toast({ title: "Link copied" });
      }}
    >
      Copy the link
    </Button>
  );
}
```

- Your app renders one `Toaster`, in its layout, and passes its three
  strings: the accessible name of the toast region, the accessible name
  of the close button of a toast, and the label of the button that
  dismisses them all. Toast ships no built-in text: every visible or
  announced string is a prop or an option, so localization (i18n) stays
  in your app. With no `Toaster` mounted, `toast` shows nothing, and
  warns about it in development.
- **One `Toaster` per page.** Every `toast` call of the page shows in
  it, whichever part of your app made the call. A second `Toaster`
  renders nothing while the first is mounted, and warns about it in
  development.
- Call `toast` where something happened: in an event handler, after a
  request has completed, or in an effect. It is a plain function, not a
  hook, so code outside React can call it. It runs in the browser only.
  It returns the toast's `id` synchronously, and the toast is in the
  DOM a microtask after the call returns, not within it.
- A toast says what happened in a `title` of a few words. A
  `description` adds one sentence, and an `action` one button.
- **Text is never truncated.** A title or a description too long for its
  line wraps, and the toast grows. So keep a title to a few words: a
  tall toast covers more of the page.
- `placement="bottom"` on the `Toaster` puts the toasts at the bottom
  center of every viewport. By default they are at the bottom end
  corner, and at the top of a viewport narrower than 640 px. When your
  app keeps a bar at that edge, move them clear of it with a margin in
  `className`.
- A `neutral` or a `success` toast auto-dismisses after 6 seconds. A
  `warning` toast, a `destructive` toast, and any toast with an action
  stay until the user closes them: a toast with something to notice or
  something to do is never on a timer.
- Several toasts form a stack: the newest in full, with the edges of
  up to two behind it. The stack expands on hover, when focus is in it,
  and on a tap. Expanded, it has a button that dismisses every visible
  toast, labeled by `clearLabel`.
- The toasts outlive the page that showed them. When a page unmounts
  and its toasts should go with it, call `dismissToast()` for all of
  them, or `dismissToast(id)` for its own.
- `title` and `description` are `ReactNode`s: pass your own element
  when the text is looked up at render time, such as a translated
  message.

### When to use

- To confirm that an action the user took succeeded: "Changes saved",
  "Link copied".
- To report that an action failed, when the user can go on without
  fixing it now, optionally with a "Try again" action.
- To offer to undo what the user just did.

### When not to use

- For a message the user must read to continue, such as a field error
  or a limit that was reached, use the `error` of a
  [TextField](text-field.md) or a [Banner](banner.md). A toast goes
  away, or is dismissed, and cannot be read again.
- For a message that stays true for a while, such as "You are offline"
  or "Your plan ends on Friday", use a [Banner](banner.md). A warning
  about what the user just did is a toast; a warning about the current
  state is a banner.
- For a question that must be answered, use a [Dialog](dialog.md). The
  action of a toast can be ignored.
- For the description of a control, use a [Tooltip](tooltip.md).
- For an action that is still in progress, use the loading state
  (`busy`) of the [Button](button.md) that started it. A toast reports
  how it ended.
- For a link, a field or other content of your own, use a
  [Popover](popover.md) or a [Banner](banner.md). A toast has one
  action.

### Do and don't

<Rules>

<Do example="toast/saved">

**Do** say in a few words what happened, after the user did something.

</Do>

<Dont example="toast/must-read">

**Don't** put a message the user must read to continue in a toast: a
field error, a limit that was reached. It goes away, or is dismissed,
and is gone. Keep it in the page, as the `error` of a
[TextField](text-field.md) or as a [Banner](banner.md).

</Dont>

</Rules>

## Examples

### Variants

One option, `variant`, sets the outcome the toast reports, with the
names a [Badge](badge.md) and a [Banner](banner.md) use for the same
meanings.

| Variant       | Use it for                                                     | Status icon                       | Stays                    |
| ------------- | -------------------------------------------------------------- | --------------------------------- | ------------------------ |
| `neutral`     | Something happened: a link was copied                          | None                              | 6 seconds                |
| `success`     | The action the user asked for succeeded                        | A check in a circle               | 6 seconds                |
| `warning`     | The action succeeded, with something to notice: a part was cut | An exclamation mark in a triangle | Until the user closes it |
| `destructive` | The action failed                                              | An exclamation mark in a circle   | Until the user closes it |

With an action, a toast of any variant stays until the user closes it.

### A failure

A `destructive` toast says what failed, and its description what to do
about it. It stays until the user closes it, and it is announced
assertively: it interrupts the screen reader.

<Example name="toast/failed">

```tsx
"use client";

import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { toast } from "@lynstack/gom-react/toast";

/**
 * A failure, which stays until the user closes it.
 * The layout of your app renders the `Toaster` that shows it.
 */
function ToastFailed(): ReactNode {
  return (
    <Button
      onClick={() => {
        toast({
          description: "Check your connection and try again.",
          title: "Could not send the invitation",
          variant: "destructive",
        });
      }}
    >
      Send the invitation
    </Button>
  );
}

export { ToastFailed };
```

</Example>

### A warning

A `warning` toast says that the action succeeded, and what the user
should know about it. It stays until the user closes it.

<Example name="toast/warned">

```tsx
"use client";

import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { toast } from "@lynstack/gom-react/toast";

/**
 * An action that succeeded, with a warning.
 * The layout of your app renders the `Toaster` that shows it.
 */
function ToastWarned(): ReactNode {
  return (
    <Button
      onClick={() => {
        toast({
          description: "Two lines were longer than 500 characters.",
          title: "Saved, with 2 lines cut",
          variant: "warning",
        });
      }}
    >
      Save
    </Button>
  );
}

export { ToastWarned };
```

</Example>

### With an action

One action, labeled in a word or two: undo what happened, or try it
again. It is at the end of the line of the text, before the close
button, and under the text in a toast as narrow as a phone's. Its label
is never truncated: the text gives up the space. A click on it closes
the toast. The toast stays until then, or until the user closes it.
While a dialog or a sheet is open, the keyboard cannot reach a toast:
do not put an action the user must not miss in one.

<Example name="toast/with-action">

```tsx
"use client";

import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { toast } from "@lynstack/gom-react/toast";
import { useState } from "react";

/**
 * A voice that is deleted, and a toast with an action that restores it.
 * The layout of your app renders the `Toaster` that shows it.
 */
function ToastWithAction(): ReactNode {
  const [deleted, setDeleted] = useState(false);
  return (
    <Button
      disabled={deleted}
      onClick={() => {
        setDeleted(true);
        toast({
          action: {
            label: "Undo",
            onClick: () => {
              setDeleted(false);
            },
          },
          description: "You can bring it back.",
          title: "Voice deleted",
        });
      }}
      variant="outline"
    >
      Delete the voice
    </Button>
  );
}

export { ToastWithAction };
```

</Example>

### Replacing a toast

A toast shown with the `id` of a toast that is still visible replaces
it, and no second toast appears: a link copied three times shows one
toast. It is announced again, and its timer restarts: 6 seconds from
then, or until the user closes it. `toast` returns the id, and
`dismissToast` dismisses the toast with that id.

<Example name="toast/one-for-one">

```tsx
"use client";

import { dismissToast, toast } from "@lynstack/gom-react/toast";
import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";

/**
 * A toast that is replaced, not stacked, and one that your app dismisses.
 * The layout of your app renders the `Toaster` that shows it.
 */
function ToastOneForOne(): ReactNode {
  return (
    <div className="flex flex-wrap gap-3">
      <Button
        onClick={() => {
          toast({ id: "copied", title: "Link copied" });
        }}
      >
        Copy the link
      </Button>
      <Button
        onClick={() => {
          dismissToast("copied");
        }}
        variant="ghost"
      >
        Close it
      </Button>
    </div>
  );
}

export { ToastOneForOne };
```

</Example>

### Stacked toasts

From the second toast, the toasts form a stack: the newest in front, in
full, and the edges of up to two behind it. The stack expands while it
is hovered or has focus, and on a tap. Expanded, it has a button after
its oldest toast that dismisses every visible toast.

<Example name="toast/pile">

```tsx
"use client";

import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { toast } from "@lynstack/gom-react/toast";
import { useState } from "react";

/**
 * A button that shows one more toast at each click: from the second, a stack.
 * The layout of your app renders the `Toaster` that shows it.
 */
function ToastPile(): ReactNode {
  const [count, setCount] = useState(1);
  return (
    <Button
      onClick={() => {
        toast({ title: `File ${count} uploaded`, variant: "success" });
        setCount(count + 1);
      }}
    >
      Upload a file
    </Button>
  );
}

export { ToastPile };
```

</Example>

## Props

### Props of Toaster

<Props of="ToasterProps">

| Prop         | Type                          | Default  | Description                                                                                                                                                                                                                                                                                                    |
| ------------ | ----------------------------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `label`      | `string`                      | Required | The accessible name of the toast region, a landmark: "Notifications".                                                                                                                                                                                                                                          |
| `closeLabel` | `string`                      | Required | The accessible name of the close button of each toast: "Close".                                                                                                                                                                                                                                                |
| `clearLabel` | `string`                      | Required | The label of the button that dismisses every visible toast, rendered after the oldest toast of an expanded stack: "Clear all".                                                                                                                                                                                 |
| `placement`  | `"auto" \| "bottom"`          | `"auto"` | Where the toasts are. `auto` is the bottom end corner of a viewport 640 px wide or more, and the top of a narrower one. `bottom` is the bottom center of any viewport, for an app whose header must stay clear on a phone. It is read when the first Toaster of the page mounts: a later change moves nothing. |
| `className`  | `string`                      | —        | Classes for layout only, on the toast region: a margin that moves it clear of a bar your app keeps at that edge of the viewport.                                                                                                                                                                               |
| `ref`        | `Ref<HTMLDivElement>`         | —        | A ref to the toast region, a `<div>`. It is `null` on the server and until the component has mounted in the browser. A Toaster takes no `id`: Ark UI sets its own on the region, and finds the region by it.                                                                                                   |
| `data-*`     | `boolean \| number \| string` | —        | Any `data-*` attribute, such as `data-testid`. It is set on the component's root element (for an overlay, the element that holds its content), and never replaces an attribute the component sets itself.                                                                                                      |

</Props>

### Options of toast

<Props of="ToastOptions">

| Prop          | Type                                                   | Default     | Description                                                                                                                                                                                                |
| ------------- | ------------------------------------------------------ | ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `title`       | `ReactNode`                                            | Required    | What happened, in a few words. It is the toast's accessible name, and the first thing a screen reader announces.                                                                                           |
| `description` | `ReactNode`                                            | —           | One more sentence: a detail, or what to do about it. It is rendered under the title, announced after it, and is the toast's accessible description.                                                        |
| `variant`     | `"neutral" \| "success" \| "warning" \| "destructive"` | `"neutral"` | The outcome the toast reports. A `warning` and a `destructive` toast stay until the user closes them, and a `destructive` one is announced assertively: it interrupts the screen reader.                   |
| `action`      | `ToastAction`                                          | —           | The one action of the toast: `label`, the label of its button, and `onClick`, its handler. A click also closes the toast. A toast with an action does not auto-dismiss: it stays until the user closes it. |
| `id`          | `string`                                               | —           | The identifier of the toast. A toast shown with the `id` of a toast that is still visible replaces it, is announced again, and restarts its timer. When omitted, `toast` generates one.                    |

</Props>

An `action` is `{ label: ReactNode; onClick: () => void }`, the type
`ToastAction`, and a `variant` is a `ToastVariant`: both are exported
with `ToastOptions`.

`Toaster` takes a `ref` and the `data-*` attributes for your app's own
use, on the toast region, where an attribute that the region sets
itself keeps its value. It takes no `id`: Ark UI sets its own on the
region, and finds the region by it.

`toast(options)` returns the `id` of the toast, a `string`.
`dismissToast(id)` dismisses the toast with that id, and does nothing
when there is none. `dismissToast()`, with no id, dismisses every
toast and drops the queued ones: call it when a page unmounts.

No hook and no part of Ark UI is exported.

`toastRecipe`, exported from the same entry, takes `variant` and
`classNames`, and returns the classes of each part of a toast.

## Keyboard interactions

| Key                                | Action                                                                                                                                                                                                                                   |
| ---------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| <kbd>Alt</kbd> + <kbd>T</kbd>      | Moves focus to the toast region, from anywhere in the page. Each toast shows the focus ring, and a stack expands.                                                                                                                        |
| <kbd>Tab</kbd>                     | Moves focus to the next toast, then to its action and to its close button, and after the oldest toast to the button that dismisses them all. The toasts follow the last focusable element of the page in the tab order.                  |
| <kbd>Enter</kbd>, <kbd>Space</kbd> | On the action: runs it, and closes the toast. On the close button: closes the toast. On the button that dismisses them all: dismisses every visible toast, and returns focus to the element that had it before focus entered the toasts. |
| <kbd>Escape</kbd>                  | With focus in a toast: closes that toast. Focus moves to the next toast, or returns to the element that had it before.                                                                                                                   |

No toast receives focus when it appears, and <kbd>Escape</kbd> closes
none while focus is elsewhere: there it stays the page's own key. A
stack collapses when focus has left it.

While a dialog or a sheet is open, it traps focus: neither
<kbd>Alt</kbd> + <kbd>T</kbd> nor <kbd>Tab</kbd> reaches a toast until
it closes. A pointer still does, and a toast that stays is there when
the dialog has closed.

## Accessibility

Accessibility (a11y) of the toast:

- **Pattern.** The [APG](https://www.w3.org/WAI/ARIA/apg/patterns/) has
  no pattern for a toast. The nearest is the
  [Alert pattern](https://www.w3.org/WAI/ARIA/apg/patterns/alert/): a
  message that does not move focus. A toast does not carry
  `role="alert"` or `role="status"` itself: its text reaches screen
  readers through the library's announcer.
- **Roles and names.** The toast region is a landmark,
  `role="region"`, named by `label`. A toast is a `<fieldset>` with
  `role="group"`, named by its title and described by its description.
  Neither is a live region.
- **What is announced.** A toast is a
  [status message](https://www.w3.org/TR/WCAG22/#status-messages)
  (WCAG 2.2, 4.1.3): screen readers announce its title, then its
  description, when it appears, and focus does not move. It is
  announced once for each call of `toast`, through the announcer
  ([Announcing a change](../foundations/states.md#announcing-a-change)),
  two visually hidden live regions. So it is announced also while a
  dialog or a sheet hides the page behind it, and the names of its
  buttons are not announced with it. The text is announced as it is
  rendered, the title and the description as two lines of one
  announcement.
- **Politeness.** A `neutral`, a `success` or a `warning` toast is
  announced politely: it waits for the screen reader to finish
  speaking. A `destructive` toast is announced assertively: it
  interrupts. Neither interrupts typing.
- **Timing.** Time is never the only way to read a toast
  ([WCAG 2.2, 2.2.1 Timing Adjustable](https://www.w3.org/TR/WCAG22/#timing-adjustable)):
  a toast that auto-dismisses has no action and nothing that must be
  read, and a toast with an action, a warning or a failure stays until
  the user closes it. The timer of every toast pauses while the pointer
  is over the toasts, while focus is in them, and while the page is
  hidden.
- **Focus management.** A toast never receives focus by itself. The
  keyboard reaches the toasts with <kbd>Alt</kbd> + <kbd>T</kbd>, or
  with <kbd>Tab</kbd> after the last focusable element of the page.
  Every toast of a stack stays in the DOM, was announced when it
  appeared, and is reachable with <kbd>Tab</kbd>, which expands the
  stack.
- **All of the text.** The title and the description are never
  truncated, for the eye or for a screen reader.
- **The button that dismisses every toast.** It is a button of the
  region, not of a toast, labeled by `clearLabel`. It is rendered while
  two or more toasts are visible, and is visible while the stack is
  expanded.
- **Under a modal.** An open dialog or sheet does not hide the toasts
  from screen readers: Ark UI excludes the toast region, as it excludes
  the announcer's live regions.
- **Not by color alone.** Each status icon has its own shape, and the
  text says what happened.
- **Target size.** On touch screens (`pointer: coarse`) each button is
  44 px by 44 px.
- **Motion and forced colors.** With reduced motion a toast appears
  and disappears with no animation, and a stack expands and collapses
  with none. In forced-colors mode the toast and its buttons are
  rendered by their borders.
  Automated tests cover the roles and the names, the content and the
  politeness of the announcer's live regions after a toast appears, that
  focus does not move, the timers on a fake clock, every key of the table
  above, the stack by pointer, by keyboard and by tap, and axe on a
  visible toast, an expanded stack and a toast over a dialog and over a
  sheet. Touch is emulated for the touch-screen sizes. Not tested with a
  screen reader, and not tested on a physical phone.

[Patterns](../guides/patterns.md#say-that-a-save-worked) has a complete
save that ends in a toast.
[Accessibility](../guides/accessibility.md) says what is tested across
every component, and what is not.

### Limitations

- **No custom duration.** A toast stays 6 seconds, or until the user
  closes it: your app does not choose how long.
- **Two placements.** The toasts are at the bottom end corner of a
  viewport 640 px wide or more, and at the top of a narrower one, or
  with `placement="bottom"` at the bottom center of any. The `Toaster`
  reads the placement and the width once, when it mounts: a later
  change does not move the toasts.
- **No promise or loading toast.** A toast is not created from a
  promise and shows no progress. Show an action in progress with the
  loading state (`busy`) of its button, then report how it ended, and
  replace a toast by its `id`.
- **One action, no custom content.** A toast has no link, no field and
  no content of your own.
- **No swipe to dismiss.** A toast is closed with its close button.
- **No history.** A toast that has gone is gone: there is no list of
  past toasts.
- **Six toasts at most.** A seventh waits in a queue until one goes,
  and is announced when it shows. A queued failure shows before the
  other queued toasts. Otherwise toasts keep the order they came in:
  failures are not sorted first.
- **An expanded stack does not scroll.** Several toasts with long text
  can be taller than a phone: the oldest are then out of sight until
  the user closes the newer ones.
- **No keyboard access under a modal.** While a dialog or a sheet is
  open, the keyboard cannot reach a toast.
- **Client only.** `toast` cannot be called on the server, and a toast
  requested before the `Toaster` has mounted is not shown later.
- **One copy of the library per page.** A second copy bundled into the
  page keeps its own toasts and does not share the first copy's
  `Toaster`.
- **Four variants.** There is no variant in your app's `primary`
  color.
- **No shortcut hint on the action.** The component does not render a
  keyboard shortcut for the action, and does not listen for one. If
  you add a hint inside the action's `label`, your app handles the
  keys.

</Guide>

<Spec>

## Spec

This reference is for contributors who change the component: its
structure, and every value it is rendered with.

### Form

[Props](../architecture.md#props-or-parts), with one function. The
`Toaster` is a component with props. A toast is not rendered from
props: it is shown from an event, often by code outside React, so it is
shown by a plain function, `toast`, of the same entry. This is the one
place where an app drives a component by a call and not by its props;
`toast` is not a hook, takes no part of Ark UI, and returns a `string`.
There is one way in: no list of toasts is passed as a prop. The recipe
is `@lynstack/gom-core/toast`, and the components and the functions
`@lynstack/gom-react/toast`.

- **A Server Component can render the `Toaster`**, whose props are
  three strings, and cannot call `toast`: the module is a client
  module. The `Toaster` renders nothing on the server.
- **`toast` and `dismissToast` take effect a moment later**, in a
  microtask. Ark UI's store notifies its machine synchronously, which
  renders synchronously, and React refuses a render from inside an
  effect: two calls in one effect logged its error twice and rendered
  only the second toast. The `id` is returned within the call. The two
  functions are a module of their own, `toast-calls.ts`, apart from the
  store, whose types are Ark UI's: so no type of Ark UI is in what the
  entry declares.
- **With no `Toaster` mounted, `toast` shows nothing**, and a toast
  requested before the `Toaster` is mounted is not shown later. The
  `Toaster` registers in a layout effect, before the effects of the
  page that renders it run, so one of them can show a toast. When the
  last `Toaster` unmounts its toasts go with it, so a test that renders
  one starts with none.
- **A warning in development.** A `toast` with no `Toaster` mounted,
  and a second `Toaster`, each log a warning that says what to do
  instead, and log nothing in a production build
  ([For the agents that use it](../development.md#for-the-agents-that-use-it)).
- **An app's test** renders the `Toaster` with what it tests, and finds
  a toast by its role and its name: `getByRole("group", { name:
"Changes saved" })`.

It is built on the Toast of Ark UI, which holds the toasts and the
timer of each, pauses the timer on hover, on focus and while the page
is hidden, positions each toast by the height of those before it,
measures a toast again when its content changes size, stacks the toasts
and expands the stack, moves focus when a toast that had it closes, and
keeps a click on a toast from closing a popover or a dialog that is
open: a list of overlays with timers is among what Ark UI is for
([TypeScript and React](../conventions.md#typescript-and-react)). What
this component sets itself: the accessible name of the region, which
Ark UI writes with the placement and the hotkey in English; that
neither the region nor a toast is a live region, because the announcer
announces; the layer; and the button that dismisses every toast, which
Ark UI does not have. Ark UI makes each toast a `status`, which is a
live region: this component renders it as a `fieldset`, a group,
through `asChild`, and sets the role of a group over the one Ark UI
writes. Ark UI's next major version no longer writes a `z-index` on the
region, which this component removes today, and asks a toast rendered
through `asChild` to place the two parts that keep the pointer on a
stack, `Toast.GhostBefore` and `Toast.GhostAfter`, itself.

### Two `Toaster`s

The toasts are held by the module, not by React: that is what lets
code outside React call `toast`. So every React root in the page that
imports the one copy of the library shares them, and one `Toaster`
shows them all.

- **The first `Toaster` mounted shows the toasts.** A second, in the
  same root or in another, renders nothing while the first is mounted.
  Two that both rendered would show each toast twice, and Ark UI gives
  both regions the same `id`.
- **When the first unmounts, the next one mounted shows them**: a
  layout that is replaced by another keeps its toast region. The
  visible toasts are rendered again there, each with its whole
  duration, at the `placement` of the first, and none is announced
  again.
- **A second copy of the library in the page**, as a separately built
  and shipped part of a page has, holds toasts of its own and does not
  share: its `toast` shows in its own `Toaster`. A `Toaster` that finds
  the region of another copy in the page when it mounts renders
  nothing, and its copy's `toast` shows nothing, so the page has one
  region. Such a page installs the library once.

The component's test asserts: with two `Toaster`s mounted, one region
is in the DOM, and a call of `toast` shows one toast and is announced
once; and once the first is unmounted, the second shows the next toast.

### Compared with a list of notices in state

An app that keeps its notices in the state of a page, and passes them
to a component as a list, does each of these with `toast`:

| With a list in state                                                                                   | With `toast`                                                                                                                                                                                               |
| ------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Shows a notice from a class of its model, which is not React                                           | That method calls `toast`, a plain function, and returns its id                                                                                                                                            |
| Passes text that is looked up at render time, so a notice follows a change of language                 | `title` is a `ReactNode`: the app passes its own element that looks the text up. The text is announced to screen readers as it is rendered when the toast appears                                          |
| Two tones: an error, which stays, and information, which goes after 6 s                                | `destructive` and `neutral`, with the same durations. `success` and `warning` are there too                                                                                                                |
| Dismisses a notice by its id                                                                           | `dismissToast(id)`. To dismiss one when it is no longer true, the app keeps the id, or sets the `id` of the toast itself                                                                                   |
| Its notices unmount with the page that holds them                                                      | The toasts outlive a page. A page that unmounts calls `dismissToast()` for all of them, or `dismissToast(id)` for its own                                                                                  |
| Lifts the notices over its bar at the bottom of a narrow viewport                                      | Under 640 px the toasts are at the top, clear of the bar. From 640 px, where the bar still shows, or with `placement="bottom"`, the app gives the `Toaster` a margin by `className` while the bar is there |
| Moves the notices into a modal sheet while it is open, so they are announced and not over its controls | A toast is above the backdrop, on its own layer, and is announced through the announcer whatever the sheet hides. On a phone it is at the top, and the sheet's actions at the bottom                       |
| Announces each notice once, also when its page is hidden and shown again                               | A toast is announced when it appears, by the module, which a page hidden and shown again does not run again                                                                                                |
| Renders errors above the other notices                                                                 | Not done: toasts keep the order they came in. A queued failure shows before the other queued toasts                                                                                                        |

### Over a dialog or a sheet

Tested in a browser:

- **The keyboard while a modal is open.** A dialog traps focus:
  neither <kbd>Tab</kbd> nor <kbd>Alt</kbd> + <kbd>T</kbd> reaches a
  toast until it closes. A pointer closes a toast over the dialog, and
  the dialog stays open. A toast with an action, a warning or a failure
  is still there when the dialog has closed.
- **A sheet as tall as the viewport**, whose title and close button are
  at the top, where a toast is on a phone: the toast covers them until
  it is closed or goes. Not tested on a physical phone.

### Parts

| Part           | Description                                                              |
| -------------- | ------------------------------------------------------------------------ |
| `Toaster`      | The toast region, rendered once, with the three strings the toasts share |
| `toast`        | The function that shows a toast, and returns its id                      |
| `dismissToast` | The function that dismisses one, or all of them                          |

- The status icon and the cross are rendered by the component. The
  status icon is hidden from screen readers: the text says what
  happened.
- The action is rendered as an outline [Button](button.md) of 32 px,
  and the close button as a ghost [IconButton](icon-button.md) of
  32 px, by the classes the two share. The button that dismisses every
  toast is an outline button of 32 px too, with the shadow of an
  overlay: it sits on the page, not on a toast.
- The `Toaster` is rendered in a portal at the end of the page's
  `<body>`, wherever the app writes it, once it has mounted in the
  browser: nothing of it is rendered on the server.
- A toast is in the DOM only while it is visible.

### Size

| What          | Value                                                                                                                                                         |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Box           | 360 px wide, with a 1 px border; 8 px of padding, and 16 px at its start. 50 px tall with a title of one line, 72 px with a description of one line too       |
| Corner        | 12 px, a menu's                                                                                                                                               |
| Status icon   | A shape of 20 px, level with the first line, 12 px before the text                                                                                            |
| Title         | 14 px on a 20 px line, at weight 500                                                                                                                          |
| Description   | 14 px on a 20 px line, at weight 400, 2 px under the title                                                                                                    |
| Action        | A button of 32 px at the end of the line of the text, 12 px after it and 12 px before the close button, level with it. In a narrow toast, 8 px under the text |
| Close         | A button of 32 px with a cross of 16 px, a dialog's cross rendered smaller, at the top of the box's end                                                       |
| Clear all     | A button of 32 px, 8 px after the oldest toast of an expanded stack, at the end                                                                               |
| Position      | 16 px from the edges of the viewport, and from the device's safe area. Expanded, each toast 8 px from the next                                                |
| Touch screens | Each button is 44 px, and the text has 12 px above and under it: a toast is 62 px tall at least, 50 px otherwise                                              |

- **On a viewport 640 px wide or more** the toasts are at the bottom, at
  the end. **On a narrower one** they are at the top, as wide as the
  viewport less 16 px at each side: the bottom of a phone holds the
  actions of a [Sheet](sheet.md), the app's own bar and the on-screen
  keyboard. The `Toaster` reads which it is once, when the first one
  mounts. **With `placement="bottom"`** they are at the bottom, at the
  center, whatever the width, and the button that dismisses them all
  ends where they do. A toast is never wider than the viewport less
  16 px at each side.
- The newest toast is nearest the edge, and the others move away from
  it.
- **Several toasts form a stack.** The newest is in front, in full.
  Each of the two behind it is 8 px farther from the edge than the one
  before, and 5% smaller: at 0.95 and at 0.9 of its size, about 7 px of
  each showing. They take the height of the front one, and show only
  their box, with no text. Those behind the third are hidden. So two
  toasts show one edge.
- **The stack expands** to every toast in full, each as tall as its
  content, 8 px apart. Six are open at most: another waits in a queue
  until one goes, a failure before the rest, and is announced when it
  shows.
- **The button that dismisses every toast** is after the oldest toast,
  8 px from it, at the end: above the stack on a viewport 640 px wide
  or more, where the toasts are at the bottom, and under it on a
  narrower one. Its label stays on one line.
- The text has 6 px above and under it, so that a title of one line is
  level with the buttons.
- **The action is placed by the width of its toast**, with a container
  query: where the toast has 288 px for its content, in a box 314 px
  wide or more, the action is at the end of the line of the text; where
  it has less, under the text, at its start. With a description it
  stays level with the first line. It is never truncated and never
  wraps: the text gives it the space.
- **Text too long for its line wraps**, a word longer than its line
  breaks, and the toast is as tall as the text needs. Nothing clips the
  text, so no Vietnamese diacritic (stacked tone mark) is cut.
- Behind the front toast of a stack, a toast takes no click but on its
  box: its text and its buttons are not visible there, and may be taller
  than the box.
- At 320 px wide, on a touch screen, a toast is 288 px wide, its text
  174 px next to a status icon and 206 px with none, and its action
  under its text: 114 px tall with a title and an action.

### Colors

| What                       | Token                                                          |
| -------------------------- | -------------------------------------------------------------- |
| Box                        | `popover`, with `popover-foreground` and a border in `border`  |
| Description                | `muted-foreground`                                             |
| Status icon, `success`     | `success-foreground`, with its glyph in `success`              |
| Status icon, `warning`     | `warning-foreground`, with its glyph in `warning`              |
| Status icon, `destructive` | `destructive`, with its glyph in `destructive-foreground`      |
| Action                     | An outline button's: `card`, `foreground`, a border in `input` |
| Close                      | A ghost button's: `muted-foreground`, and `accent` on hover    |
| Clear all                  | An outline button's, with the shadow of an overlay             |

A toast is an overlay, so it has a shadow, a dialog's
([Design principles](../foundations/design-principles.md)). The box is
the same in every variant, on `popover`: the status icon and the text
tell them apart, and no variant fills the box or colors its border. No
token is new.

- **The glyph on its status icon** is a pair the themes are measured
  at: `success-foreground` with `success`, `warning-foreground` with
  `warning`, and `destructive-foreground` with `destructive`. For the
  first two the pair is reversed, the darker of the two as the shape,
  and a contrast is the same both ways.
- **The status icon on the box.** `destructive` on a popover is
  measured already. `success-foreground` and `warning-foreground` on a
  popover are not in the list of pairs: the recipe adds them, at the
  3:1 of a graphical object. Measured with the core's own function on
  2026-12-26, the lower of the two across the four color schemes is
  6.76:1.
- **The button that dismisses every toast** sits on the page, whatever
  the page is there: its border, `input`, and its ring are pairs that
  the themes are measured at on each surface of a page.

### States

Of the [states](../foundations/states.md), those that apply:

| State     | What the user sees                                                                                                | What happens                                                                              |
| --------- | ----------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| None      | The page                                                                                                          | The region is in the DOM, empty, and takes no click                                       |
| Appearing | The toast slides in from the edge it is at, by its own height, as it fades in, over 200 ms                        | It is announced, once. Focus stays where it is. The one before it goes behind it          |
| Shown     | One toast at the edge of the viewport                                                                             | Its timer runs, if it has one, and pauses on hover, on focus and while the page is hidden |
| Stacked   | Several: the newest in full, and the edges of up to two behind it                                                 | Each timer runs. Every toast is in the DOM                                                |
| Expanded  | Every toast in full, 8 px apart, moved there over 200 ms, and after the oldest the button that dismisses them all | The timer of every toast pauses                                                           |
| Leaving   | It fades out as it slides back toward the edge, over 140 ms                                                       | It is removed from the DOM once it has faded, and the others close the gap                |

- **It stays 6 seconds**, and resumes with the time it had left when
  the pointer and focus have gone. Shown again by its `id`, it stays
  6 seconds from then. A `warning` toast, a `destructive` toast and one
  with an action have no timer: they stay until they are closed.
- **It closes** with its close button, with its action, with
  <kbd>Escape</kbd> while focus is in it, by its timer, and by the app
  (`dismissToast`).
- **A stack expands** when the pointer enters the toasts, when focus
  enters them, with <kbd>Alt</kbd> + <kbd>T</kbd> or with
  <kbd>Tab</kbd>, and on a tap on it. **It collapses** when the pointer
  has left and focus is elsewhere, and on a tap outside it. A toast
  that arrives while the stack is expanded leaves it expanded.
- **The button that dismisses every toast** is rendered while two or
  more toasts are in the DOM, and is visible, and clickable, while the
  stack is expanded and two or more are visible. It fades in and out
  with the stack, over 200 ms, and slides with the toasts. The pointer
  on it and focus in it keep the stack expanded, as on a toast, and so
  do the 8 px between it and the oldest toast. It dismisses the visible
  toasts, a warning, a failure and one with an action too. Those that
  wait behind the sixth then show, and are announced: they were never
  visible. `dismissToast()` dismisses those too.
- **After that button**, activated with the keyboard, focus returns to
  the element that had it before focus entered the toasts, as when the
  last toast that has focus closes. Clicked with a pointer, the button
  is blurred, as a toast that a pointer closes is. Where a clicked
  button takes no focus, as in Safari on a Mac, the click focuses the
  region instead, and the region is blurred: the timers of the toasts
  that then show stay paused while focus is in the region.
- **What animates in a stack** is a transform and an opacity: each
  toast slides and scales to its position, and its status icon and its
  text fade in. The close button shows with no fade: its own transition
  is a button's. The height a toast takes behind the front one is set
  with no transition, and never animates.
- **Focus never moves to a toast by itself.** The keyboard reaches the
  toasts with <kbd>Alt</kbd> + <kbd>T</kbd>, or with <kbd>Tab</kbd>
  after the last focusable element of the page. A toast with focus
  shows the [ring](../foundations/states.md#focus), 2 px from its edge.
  The region itself has no size, so while it has focus, after
  <kbd>Alt</kbd> + <kbd>T</kbd>, each toast shows the ring; with no
  toast in it, nothing shows.
- **When a toast that has focus closes**, focus moves to the next
  toast, and from the last one back to the element that had it before.
- **The close button** has the hover, focus and active states of a
  ghost button, and the action and the button that dismisses every
  toast those of an outline button.
- **A click on a toast closes nothing else**: a popover, a menu or a
  dialog that is open stays open.
- **Over a dialog or a sheet** a toast is visible and announced, and a
  pointer closes it. The keyboard reaches it once the dialog has
  closed.
- **The layer.** The toasts are one step above
  [the layer of the overlays](../foundations/motion.md#the-layer-of-what-floats):
  the `Toaster` is rendered before what opens later, and must still be
  in front of it, a backdrop too.
- With reduced motion a toast appears and disappears with no
  animation, and a stack expands and collapses with none.
- In forced-colors mode the box and the buttons are rendered by their
  borders, each of which exists, transparent on the close button. The
  status icon is rendered in the color of the text, with its glyph in
  that of the box: forced colors leaves an SVG its own colors, so the
  recipe names the two system colors there, `CanvasText` and `Canvas`.
- Selected, busy, disabled, invalid, loading (a skeleton) and empty do
  not apply: a toast reports how something ended.

How the stack is built on Ark UI, as its installed version runs. Ark
UI's group is in one of two states, a stack and an overlap. In the
overlap it gives each toast behind the front one a scale of 1 less
0.05 for each position, an offset of the gap for each position, and
the height of the front one; the pointer and focus on the region turn
it into a stack, and when both have left it goes back to the overlap
while the store's `overlap` setting is on. This component turns that
setting on, once, and does nothing else: the collapsed stack, how it
expands and how it collapses are Ark UI's own. That those behind the
third are hidden, and that the text of those behind is not rendered,
are this recipe's. A toast is as tall as Ark UI says only in the
overlap: in Ark UI's stack it is as tall as its content.

How the button that dismisses every toast is built, which Ark UI does
not have:

- **Where it is in the DOM.** Ark UI renders in its region what this
  component returns for each toast. For the oldest toast of several
  that is the toast and, after it, the button: so the button is in the
  region, and in no toast. The pointer on it and focus in it are in
  the region, which is all that Ark UI asks to keep a stack expanded,
  and <kbd>Tab</kbd> reaches it after the oldest toast.
- **Where it is on screen.** It takes the style that Ark UI sets on
  the oldest toast, and its recipe puts it after that toast by what the
  style holds: the position of the toast in an expanded stack, and its
  height. So it moves when Ark UI moves the toasts.
- **The 8 px before it.** Ark UI keeps the pointer in the toasts
  across the gap over each toast, by a part of its own that is 8 px
  tall and a little more. At the bottom of a viewport that part is
  between the oldest toast and the button. At the top, where the toasts
  go down, the recipe hangs it under its toast.
- **When it shows.** By the visible toasts, which the component
  follows as Ark UI reports each, and by the classes: a toast in a
  collapsed stack hides the button after it.
- **Focus.** A button that is removed from the DOM takes focus with
  it, and Ark UI does not see it go: it would pause the timers of the
  toasts that are left. So on a click the component blurs the button
  before the toasts close. Ark UI returns focus that leaves the toasts
  to where it came from while the pointer is not on them; with the
  pointer on them it waits for the pointer to leave, and by then the
  toasts are gone and it has forgotten where. So the component records
  where focus was as it enters the region, and returns it there itself
  when the keyboard activated the button.

Workarounds for Ark UI's Toast:

- A toast shown with the `id` of one that is leaving is not shown: so
  the one that is leaving is removed first.
- The timer of a toast restarts only when the duration it is given
  changes: so a toast that replaces one with the same duration is given
  1 ms more or less.
- A click, a tap too, reaches Ark UI as the pointer entering the
  toasts, so a tap on a stack expands it and a tap outside it collapses
  it. A tap on a toast gives it focus.

### Text

`label`, `closeLabel` and `clearLabel` on the `Toaster`, and `title`,
`description` and the `label` of `action` in each toast. The component
ships no built-in text. The region is named by `label` alone. The
title and the description are announced to screen readers with a line
break between them, and no text or punctuation of the component's.

### Cases

A toast is rendered over the page, so each
[case](../development.md#what-checks-a-components-styles) renders the
button that shows the toast, and the contract test clicks that button
(`apps/site/browser/toast.test.ts`). No case and no example renders a
`Toaster`: the site renders the one in its layout, as an app does, with
its three strings in English, and a test of the sources fails for a case
that renders another. So the bottom center has no case: the component's
test asserts where Ark UI puts the region, and the recipe's test where
the button that dismisses them all ends. Each is rendered in both themes
and both color schemes. The examples of this page are in English, and
the others in [Vietnamese](../foundations/language.md#vietnamese):

- the examples of this page: `toast/saved`, `toast/failed`,
  `toast/warned`, `toast/with-action`, `toast/one-for-one`,
  `toast/pile` and `toast/must-read`;
- one for each variant: `toast/neutral`, `toast/success`,
  `toast/warning` and `toast/destructive`;
- `toast/stacked-accents`, with the Vietnamese diacritics (stacked
  tone marks) Ấ, Ễ, ỗ and ự in a title and a description that
  each wrap;
- `toast/long-action`, whose action is longer and takes its space from
  the title;
- `toast/two`, whose button shows two: a stack with one edge, and the
  button that dismisses them both;
- `toast/five`, whose button shows five, of every variant: a stack,
  which the test expands by the pointer, by the keyboard and by a tap,
  collapses, and clears;
- `toast/replaced`, with a button that shows a failure and one that
  shows, under the same `id`, that it succeeded: the timer of a toast
  that replaces another;
- `toast/over-a-dialog` and `toast/over-a-sheet`, shown from a button
  in a dialog and in a sheet: it is in front of the backdrop, it is
  announced, and a click on it leaves the dialog open.

The contract test also asserts: the timer, on the clock of the test,
with the pointer on a toast and off it; that focus stays on the button
that was clicked; what the announcer announced, and how; that a seventh
toast waits, and shows once the others are cleared; that the stack
stays expanded while the pointer goes from the oldest toast to the
button that dismisses them all, at each edge; and each button at 44 px
on a touch screen, at 320 px wide.

</Spec>

</Views>
