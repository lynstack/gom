# States

Every state of a component that applies is designed, not left to the
browser's default.

<ControlStates />

The states are: rest, hover, focus, pressed, selected or open, loading
(`busy`), disabled, invalid, a loading placeholder (a
[Skeleton](../components/skeleton.md) in the final layout, so nothing
jumps), empty and error. A long label wraps or truncates on purpose.

Each state that persists is a case, so it is rendered and tested; hover,
focus and pressed are applied to a case by its contract test.

## Loading and disabled

The loading state (`busy`) is for an action in progress: the control
ignores a click, is exposed as `aria-disabled`, and keeps its focus.
`disabled` is for a control with nothing to do yet. The two look alike,
so your app also says that something is loading: it changes the label,
and may put a [Spinner](../components/spinner.md) where the icon was.

## Focus

The focus ring is 2 px wide in `ring`, 2 px away from a control. On a
text field, on a [number field](../components/number-field.md) and on a [combobox](../components/combobox.md) it sits on the field's border, as it does on the trigger of
a [select](../components/select.md) and on a
[card](../components/card.md) that is the border of the text field it
holds, and on a menu item, on an option of a select or a combobox, on an item of a command palette and on a tab inside
its edge. On a checkbox it
is around the box. On a radio group it is around the circle of the
option that has focus, or around its card, and on a segmented control
around the whole track: focus is on the selected segment. On a slider it
is around the thumb, on a file upload around the area, and on an accordion around the row, or inside its
edge where the rows are in a card. A [table](../components/table.md) that
scrolls has it around the whole table. It shows for
the keyboard (`:focus-visible`), and is never removed without another
focus indicator.

## Announcing a change

A change that a user sees and that does not move focus, a save that
succeeded, a copy, an error, is also announced to screen readers. There
is one way to announce it, the announcer, which is a live region:

```ts
import { announce } from "@lynstack/gom-react/announce";

announce("Saved");
announce("Not saved. The connection was lost.", "assertive");
```

- `polite`, the default, waits until the screen reader has finished what
  it is saying. `assertive` interrupts it, so it is for an error that
  the user must know of now. Neither moves focus, so neither interrupts
  typing.
- The message is plain text, and your app's own
  ([Words](language.md#words)). The same message announced again is read
  again.
- The announcer has two live regions, one for each politeness, which are
  visually hidden. They are children of `body`, which is what a dialog
  or a sheet leaves alone when it hides the page from screen readers: so
  a change is announced while one is open too. A live region inside the
  page would be silent there.
- A screen reader can miss text put in a live region that it has only
  just met. So `mountAnnouncer()` puts the regions in the page ahead of
  the first message: call it once when your app starts in the browser. A
  component that announces calls it when it renders. A message that
  comes before the regions waits 200 ms for them.
- A message leaves its region after 7 s, read by then, so that a user
  who reads the page line by line does not find it at the end.
- On a server both functions do nothing. What the server rendered is
  read in place, as the page is, and is not announced.
- A component that announces something when it appears does so through
  the announcer, and has no live region and no `status` or `alert` role
  of its own.

The core has it as `@lynstack/gom-core/announce`: plain TypeScript on
the DOM, with no framework. Its test is in the React package
(`packages/react/src/announce/announce.test.tsx`), which opens the
library's own Dialog over the regions.
