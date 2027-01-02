# @lynstack/gom-react

## 0.6.0

### Minor Changes

- be11cae: Add `@lynstack/gom-react/color`, the color math of the core: `contrast`, `over`, `isColor`, `inSrgbGamut`, `alphaOf` and `sameColor`. An app that lets its users or its settings choose a color checks it there, with no dependency on `@lynstack/gom-core` of its own.
- ec9b567: `takeDroppedFiles` takes `takePrevented`, for an element with a code editor in it. The editor prevents the default of a drop, and the element then left the file alone. Keep the editor from reading the file itself, or it may also insert its text. A `FileUpload` inside the element, and a file input, keep their files as before.

### Patch Changes

- 58183d0: Fixed: the button of a `Panel` said `aria-expanded="false"` while the panel was open as a sheet, under 640 px. It says `true` in both kinds.
- Updated dependencies [ec9b567]
  - @lynstack/gom-core@0.6.0

## 0.5.0

### Minor Changes

- e000149: An `AccordionItem` takes `disabled`, and `variant="destructive"` for the row that deletes. Add `AccordionSwitch`, a row that is a switch, with an icon and a description.
- fecfbad: Add `AvatarGroup`, which shows a few people as a row of avatars that overlap, and the number of the others. Each circle is cut where the next one lies, so the group is right on any surface.
- 4aedfe4: `Checkbox` takes `labelHidden`, for a row that already shows what the checkbox is for. It is then a square of 32 px, and of 44 px on a touch screen, still named by its label.
- 1a206df: The package holds what a coding agent needs to write your app: a skill,
  `skills/gom/SKILL.md`, with the rules and every component, and the docs of
  the version you have installed, in `dist/docs`. Point your agent's
  instructions at the skill: see
  [Coding agents](https://lynstack.github.io/gom/teal/docs/start/coding-agents).

  With pnpm 12, `pnpm approve` links the skill into the folders your agents
  read. Until then an install lists the package as awaiting approval, and
  still succeeds.

- a977c21: Add `MenuCheckboxItem`, an item of a menu that is on or off and leaves the menu open, and `MenuLinkItem`, an item that is a link, with `onFollow` for the router of your app. `MenuItem`, and both of them, take `shortcut`, the keys to show at the end.
- ca1a9ab: Add `Panel`, your own content behind a button for every screen: a popover next to the button, and a sheet under 640 px.
- fdc22f3: Add `Sidebar`, the main navigation of an app: a column of links in groups, with one level of pages under a row, which collapses to its icons and is a Sheet under 768 px. Add the icon `panel`, for a button of your own that collapses it.

### Patch Changes

- Updated dependencies [e000149]
- Updated dependencies [fecfbad]
- Updated dependencies [4aedfe4]
- Updated dependencies [a977c21]
- Updated dependencies [fdc22f3]
  - @lynstack/gom-core@0.5.0

## 0.4.0

### Minor Changes

- 59912e0: A new component, `Accordion`, for rows that open and close what is under them: common questions, groups of settings. The browser's find in page opens what is closed.
- 80ec05e: A new component, `Combobox`, for one choice of a long list that the user searches by typing, with `MultiCombobox` for several: options with descriptions, keywords, icons and groups, options from a server, and options that the user creates. Search ignores diacritics.
- b873e36: A new component, `CommandPalette`: a window with an input, where the user types a few letters of a command or of a page and runs it with Enter. Items in groups, with icons, keywords, descriptions and shortcuts, links, and items from a server.
- 5ba933f: `TextField`, `Select`, `Combobox`, `MultiCombobox` and `SegmentedControl` take `size="compact"`, 36 px tall, for a toolbar or a row of filters beside a button of that size.

  **Breaking**: `size` on a `TextField` is now this height, and no longer the native attribute, which a `PasswordField` does not take any more either: give the field a width with `className`.

- 87a79f7: Controls are rounder: `--radius` is 12 px, from 10 px, so a button and a text field 40 px tall have a corner of 12 px, and a menu and a toast one of 14 px. Cards, dialogs and sheets keep theirs. `rounded-sm`, `rounded-md`, `rounded-lg` and `rounded-xl` change in your app's own classes too: they are 8, 10, 12 and 14 px.

  An app that sets `--radius` itself keeps its base, and each corner is another share of it: `rounded-sm` is four sixths, `rounded-md` five, `rounded-xl` seven, and `rounded-2xl` to `rounded-4xl` eight, ten and twelve.

- 4d0271b: In dark mode, what floats is lighter than the page and its cards, in `jade` and in `violet`: `popover` was the color of a card, so a menu over one had only its border to show where it ended. `secondary`, `muted`, `accent`, `border`, `input` and `muted-foreground` are lighter with it, so that each still shows on it. Light mode is unchanged.
- 0a0301b: A new component, `DataTable`, for rows that come from a server or from your app. The user searches, sorts, filters and pages through them, selects them on every page or all that match, and hides, pins and resizes the columns. In a narrow container it becomes a list. `queryRows` answers its query from an array.
- 8525344: A new component, `FileUpload`, for files that the user picks or drops, with a `FileUploadItem` for each and a `FileUploadButton` for a button alone. `takeDroppedFiles` takes files dropped anywhere on a page. A new icon, `UploadIcon`.
- e35f011: A new component, `Pagination`, for the pages of a long list, as buttons or as links with an address each. In a narrow container the number of the current page stands in for the pages.
- 09643cd: A new component, `SearchField`, for a text that searches or filters what stands beside it: a magnifying glass, a fill with no border, and a spinner while the results are on their way.
- 7075cbc: What floats casts a shadow for its height: `shadow-float` under a menu, a popover, a list and a toast, and `shadow-modal`, which falls further, under a dialog, a sheet and a command palette. In dark mode the shadow is dark enough to be seen. Your app can use the same classes, and `shadow-raised`, and color them with `--shadow-near` and `--shadow-far`.
- c32c0a1: A new component, `Slider`, for a number that the user picks from a range by feel: a speed, a volume.
- e35f011: A new component, `Table`, a styled HTML table for rows and columns of data, plain or in a card. A table wider than its container scrolls in itself, and its header stays in sight in a card with a greatest height.
- e8245e5: Add a theme, `teal`: a clear teal on blue slate, in light and dark mode. Import `@lynstack/gom-react/themes/teal.css` in place of the theme your app has. It is the one that the docs and the site show first. `jade` and `violet` stay, and no app changes by itself.
- 0a0301b: A new component, `VirtualDataTable`: a `DataTable` with no pages, which asks for more rows as the user scrolls and keeps only those in sight in the page. It is at a path of its own, `@lynstack/gom-react/virtual-data-table`, and adds `@tanstack/react-virtual` as a dependency.

### Patch Changes

- Fixed: in forced colors mode (Windows High Contrast), the words of a pressed `ToggleButton` could not be read in Chrome and Edge.
- ef47b0e: Fixed: when the content of a `Dialog`, a `Sheet` or a `Popover` started or stopped scrolling, the browser could report "ResizeObserver loop completed with undelivered notifications" as an error of the page. `scrollsUnreached` of the core also tells an element that scrolls sideways.
- a980099: A `Select` that a click opens no longer draws the focus ring on its selected option. The ring appears once a key is pressed, and from the start when a key opens the list.
- Updated dependencies [59912e0]
- Updated dependencies [80ec05e]
- Updated dependencies [b873e36]
- Updated dependencies [5ba933f]
- Updated dependencies [87a79f7]
- Updated dependencies [4d0271b]
- Updated dependencies [0a0301b]
- Updated dependencies [8525344]
- Updated dependencies [e35f011]
- Updated dependencies [ef47b0e]
- Updated dependencies [09643cd]
- Updated dependencies [a980099]
- Updated dependencies [7075cbc]
- Updated dependencies [c32c0a1]
- Updated dependencies [e35f011]
- Updated dependencies [e8245e5]
- Updated dependencies [91da82c]
  - @lynstack/gom-core@0.4.0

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
