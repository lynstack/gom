# @lynstack/gom-react

## 0.3.0

### Minor Changes

- a685ed9: A set of 52 icons, each a component with a path of its own: `import { CopyIcon } from "@lynstack/gom-react/icons/copy"`. An icon is 16 px, takes the color of the text around it, and is hidden from screen readers. The page Icons shows them all.
- 622394a: A new component, `QrCode`, for a link to open on another device: black on white in every theme, with the quiet zone that scanners need. Its two colors are tokens of the stylesheet, `qr` and `qr-foreground`, which a theme does not set.
- 60b436b: A `SegmentedControl` in `variant="muted"` raises the selected segment with a faint edge and a small shadow, in place of an edge in the color of a text field's. In `size="sm"` its text is 12 px, as that of an `xs` button.

  The selected segment of `muted` no longer has an edge of 3:1 against its track. Where a user must tell at a glance what is selected, say it in words beside the control.

### Patch Changes

- Updated dependencies [622394a]
- Updated dependencies [60b436b]
  - @lynstack/gom-core@0.3.0

## 0.2.0

### Minor Changes

- c95acfe: `Badge` takes `outlined`, which shows its edge in the color of its words, for a status among other text or on a fill of its own color.
- 97531dd: `Banner` takes `column`, the width of your page's column, for a strip whose fill goes from edge to edge and whose content lines up with the page. A strip of every variant now ends in a visible line, and an icon of yours smaller than 20 px is centered in its place.
- 727c270: `Button` takes `variant="destructive-outline"`, a red border and red words on the surface of a card.
- 25ff1b9: `Button` and `IconButton` take three more variants: `active` for a button that opens what is on now, `success` and `warning` for one that opens the details of a state. Each hovers to a new tint, so a theme of your own must keep `primary` readable on 15% of itself, and `success-foreground` and `warning-foreground` on 80% of their fills.
- b614859: `Button`, `IconButton` and `ToggleButton` take `size="compact"`, 36 px tall, between `sm` and `md`.
- 3e9a889: `@lynstack/gom-react/menu` has a `ContextMenu`: a menu with no button, which opens at the `point` your app gives it and takes the same items as a `Menu`.
- b1573e3: `TextField`, `PasswordField` and `Textarea` take `aria-describedby`, for words that stand elsewhere on the page. It joins their own `description` and `error`.
- 1c79fb7: A new component, `Kbd`, for a key of the keyboard in a text or a tooltip, and `KbdGroup` for the keys of one shortcut.
- 4d9e7ba: A `Popover` can hold another one: Escape, Tab and a click outside each close the right one. `@lynstack/gom-core/scroll` exports `tabStopsOf`, which lists what Tab stops at inside an element.
- 2895128: `Dialog` and `Sheet` take `finalFocus`, which returns the element that receives focus when they close, and `onEscapeKeyDown`, whose `preventDefault()` keeps them open for a control inside that Escape cancels.
- 1b4c812: A new component, `PasswordField`: a `TextField` with a button that shows and hides the password.

  **Breaking**: `TextField` no longer takes `type="password"`. Use `PasswordField` from `@lynstack/gom-react/password-field`, and name its button with `showLabel` and `hideLabel`.

- 2b211df: `Popover` takes `size="fit"`, as wide as its content up to 384 px, `padding="none"`, for rows that go from edge to edge, and `arrow={false}`.
- eabbaa0: `Popover` takes a `label`: the accessible name of a popover that shows no `title`, in place of the text of its trigger.
- 0b9144d: A new component, `ProgressBar`, for work whose progress is known: an upload, a download, an import.
- 5852574: `SegmentedControl` takes `variant="muted"`, a gray track with the selected segment in the color of a card.
- 4c5a9e0: `IconButton`, and `ToggleButton` with `labelHidden`, take a `shortcut`, such as `["⌘", "B"]`, whose keys their tooltip shows after the label, each as a `Kbd`.
- 4cf1256: `SplitButton` is new: a main action joined to a button with an arrow, which opens a `Menu` or a `Popover` with the other ways to do it.
- 33e57ff: `Toast` never truncates its text: a long title or description wraps, and the toast grows. A toast behind the front one of a stack no longer takes clicks on buttons that are not visible.
- 2c5b871: `Toaster` takes `placement="bottom"`, for the bottom center of every viewport.

### Patch Changes

- 7517da2: The arrow keys of a `Toolbar` pass over a control that `visibility: hidden` hides.
- Updated dependencies [c95acfe]
- Updated dependencies [97531dd]
- Updated dependencies [727c270]
- Updated dependencies [25ff1b9]
- Updated dependencies [b614859]
- Updated dependencies [7517da2]
- Updated dependencies [1c79fb7]
- Updated dependencies [4d9e7ba]
- Updated dependencies [1b4c812]
- Updated dependencies [2b211df]
- Updated dependencies [0b9144d]
- Updated dependencies [5852574]
- Updated dependencies [4cf1256]
- Updated dependencies [33e57ff]
- Updated dependencies [2c5b871]
  - @lynstack/gom-core@0.2.0

## 0.1.0

### Minor Changes

- 8ffa9d7: The first version: the tokens, the `jade` and `violet` themes, the
  recipes, and the components for React.

### Patch Changes

- Updated dependencies [8ffa9d7]
  - @lynstack/gom-core@0.1.0
