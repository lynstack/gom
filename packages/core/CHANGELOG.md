# @lynstack/gom-core

## 0.2.0

### Minor Changes

- 25ff1b9: `Button` and `IconButton` take three more variants: `active` for a button that opens what is on now, `success` and `warning` for one that opens the details of a state. Each hovers to a new tint, so a theme of your own must keep `primary` readable on 15% of itself, and `success-foreground` and `warning-foreground` on 80% of their fills.
- 1c79fb7: A new component, `Kbd`, for a key of the keyboard in a text or a tooltip, and `KbdGroup` for the keys of one shortcut.
- 4d9e7ba: A `Popover` can hold another one: Escape, Tab and a click outside each close the right one. `@lynstack/gom-core/scroll` exports `tabStopsOf`, which lists what Tab stops at inside an element.
- 1b4c812: A new component, `PasswordField`: a `TextField` with a button that shows and hides the password.

  **Breaking**: `TextField` no longer takes `type="password"`. Use `PasswordField` from `@lynstack/gom-react/password-field`, and name its button with `showLabel` and `hideLabel`.

- 0b9144d: A new component, `ProgressBar`, for work whose progress is known: an upload, a download, an import.

### Patch Changes

- 7517da2: The arrow keys of a `Toolbar` pass over a control that `visibility: hidden` hides.

## 0.1.0

### Minor Changes

- 8ffa9d7: The first version: the tokens, the `jade` and `violet` themes, the
  recipes, and the components for React.
