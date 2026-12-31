# Accessibility

Gốm aims at WCAG 2.2 level AA. This page says what the components do
for accessibility (a11y), what the repository tests, and what has not
been tested.

## What the components do

- **Native elements first.** A button is a `<button>`, a checkbox and a
  switch are an `<input type="checkbox">`, a radio group is a set of
  radio inputs. Ark UI provides what HTML lacks: dialogs, menus,
  popovers, tooltips, tabs, toasts.
- **An accessible name is required.** The types refuse a control with
  none: `label` on every form control, on an `IconButton`, a `Toolbar`
  and a `TabList`; `moreLabel` on a `SplitButton`; `title` and
  `closeLabel` on a `Dialog` and a `Sheet`. A hidden label
  (`labelHidden`) still names the control.
- **Descriptions and errors are wired.** A form control's `description`
  and `error` are linked with `aria-describedby`, and an `error` sets
  `aria-invalid`.
- **Keyboard interactions.** Everything works without a pointer. Each
  component's page lists its keys, and names the
  [APG pattern](https://www.w3.org/WAI/ARIA/apg/patterns/) it follows.
- **Focus management.** A dialog, a sheet, a menu, a popover and the
  list of a select move focus in when they open and back to their
  trigger when they close. In a combobox and in a command palette, focus stays in the input. A
  dialog and a sheet trap focus while open. Safari does not focus a
  button that is clicked, which changes where focus returns after a
  mouse click
  ([Differences between browsers](browser-support.md#differences-between-browsers)).
- **A visible focus ring.** 2 px, in the `ring` token, at 3:1 or more
  against what it is on. It shows on `:focus-visible`.
- **A loading state that keeps focus.** The loading state (`busy`) is
  exposed as `aria-disabled`: the control ignores clicks and keys and
  stays focused, where `disabled` would drop focus to the page.
- **Target size.** Every control is at least 44 by 44 px on touch
  screens (`pointer: coarse`).
- **Contrast.** In the shipped themes, text has at least 4.5:1 and the
  edges of controls at least 3:1, in light and dark mode
  ([Theming](theming.md#check-the-contrast)).
- **Reduced motion and forced colors.** Animations end at once under
  `prefers-reduced-motion: reduce`. Components stay usable in forced
  colors (Windows High Contrast).
- **Zoom and reflow.** Sizes are in `rem`, and each component fits a
  320 px wide viewport without horizontal scrolling.
- **No built-in text.** Every visible or announced string is a prop, so
  a screen reader hears your app's language
  ([Language](../foundations/language.md)).

## Announcing changes

A change that moves no focus, such as a save that succeeded, is not
read by a screen reader unless you announce it. Use the announcer:

```ts
import { announce } from "@lynstack/gom-react/announce";

announce("Changes saved");
announce("Not saved. The connection was lost.", "assertive");
```

It writes to a live region that stays readable while a dialog or a sheet
is open. A [Toast](../components/toast.md) announces itself, and so does
a [Banner](../components/banner.md) that is given `announce`.
[States](../foundations/states.md) has the details.

An `error` on a form control is not announced when it appears: move
focus to the control ([Forms](forms.md#show-errors)).

## What is tested

Automated tests run on every change, against the built documentation
site, in three browser engines: Chromium, WebKit and Firefox
([Browser support](browser-support.md#what-is-tested)):

- **axe** on every state of every component, in both themes, in light
  and dark mode, and again on each overlay once it is open.
- **Keyboard and focus** for each component: the keys its page lists,
  where focus lands when an overlay opens and closes, and that the focus
  ring is rendered.
- **Roles, names and states**: tests find each control by its role and
  accessible name, and assert `aria-invalid`, `aria-disabled`,
  `aria-pressed`, `aria-selected` and `aria-expanded` where they apply.
- **44 px targets** on a touch device, and **320 px** with no horizontal
  scroll, for every state.
- **Forced colors and reduced motion**, in the tests of the components
  they change. What forced colors do to a component is tested in
  Chromium and Firefox: WebKit forces no colors.
- **Contrast** of every token pair the components use, in each theme and
  color scheme.

axe finds only a part of the problems a user can meet. Passing it is not
a claim of conformance.

## What is not tested

- **No screen reader pass.** No component has been through a systematic
  test with VoiceOver, NVDA, JAWS or TalkBack. Roles, names and states
  are asserted in the DOM; what a screen reader says has not been
  verified.
- **No real Safari and no real mobile device.** The tests run in
  Playwright's builds of the engines, on Linux
  ([Browser support](browser-support.md#what-is-not-tested)).
- **No 200% zoom test.** Nothing automated checks zoom or text spacing.
- **No voice control or switch access test.**
- **Right-to-left is not supported yet**
  ([Browser support](browser-support.md#limitations)).

If you find a problem,
[open an issue](https://github.com/lynstack/gom/issues): accessibility
bugs are treated as bugs.

## What stays with your app

- The text: labels that say what a control does, errors that say how to
  fix the problem, `alt` text.
- The page: landmarks, headings in order, a skip link, the `lang`
  attribute, the page title.
- Focus after your own navigation and after you remove content.
- The contrast of a theme you write, and of your own elements.
