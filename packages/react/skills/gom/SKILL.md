---
name: gom
description: Build and change screens with Gốm, the React components of @lynstack/gom-react (buttons, fields, selects, dialogs, menus, tables, toasts, sidebar) and its Tailwind CSS tokens. Use this skill whenever you write or edit UI in a project that depends on @lynstack/gom-react, whenever you need a control, an overlay, a form, a table, an icon or a color there, and whenever you set up or upgrade the package, even if the user does not mention Gốm by name.
---

# Build with Gốm

The docs of the installed version are beside the code. Every page named
below is a file of `node_modules/@lynstack/gom-react/dist/docs`, such as
`node_modules/@lynstack/gom-react/dist/docs/components/button.md`. They
match what the app runs, which your memory and the website may not.

## How to work

1. Find the component in [Components](#components), by what it is for.
2. Read its page before you write. Most pages have the same sections:
   `## Usage` says when to use it and when not to, `## Examples` has code
   to copy, `## Props` every prop, and `### Limitations` what it cannot
   do. A few pages are long, such as `components/data-table.md` and
   `components/combobox.md`: list the headings first
   (`grep -n '^##'`), then read those four and the examples near your
   case.
3. Read the guide of what you do, such as `guides/forms.md` for a form
   and `guides/patterns.md` for the frame of an app, a confirmation,
   deleting the selected rows, a form in a sheet, a toast after a save or
   an empty state.
4. Write it, following the rules below.
5. Run the type check of the project. An unknown prop, a wrong variant
   and a missing label fail there. Read the page again rather than cast.

The app is not set up yet if none of its stylesheets imports
`@lynstack/gom-react/styles.css` and a theme, or if it mounts no
`Toaster`. Then follow `start/installation.md` first.

## The rules

<!-- rules -->

- Import each component from its own path, such as
  `@lynstack/gom-react/button`. The package has no root entry.
- Look for a component before you build a control by hand, and read its
  page before you use it. Do not guess a prop from another library.
- In Next.js, start a file that passes a function to a component, such as
  `onClick` or `onValueChange`, with `"use client"`.
- Pass every text as a prop, in the language of the app. The components
  hold no words, so the types require a label where a screen reader needs
  one.
- Use `className` for layout only: a margin, a width, a place in a grid.
  To change a color, a height or a padding, pass `variant`, `size` or
  another prop. Nothing merges classes, so a class that competes with the
  component's own may lose.
- A callback receives the value and not an event: `onValueChange(value)`,
  `onCheckedChange(checked)`, `onOpenChange(open)`. Only `onClick` and
  `onEscapeKeyDown` receive the browser's event.
- While a request is on its way, pass `busy` and not `disabled`, so that
  the button keeps its focus. Say in its text that it is working, since
  `busy` changes no text and shows no spinner.
- Color your own elements with the tokens, such as `bg-card`,
  `text-muted-foreground` and `border-border`. They follow the theme and
  dark mode, so write no raw color and no `dark:` color.
- For a link that looks like a button, put `buttonRecipe` on your own
  `<a>` or on your router's link. No component takes `asChild` or `as`.
- Mount one `Toaster` in the layout, and call `toast()` from a handler.

<!-- /rules -->

## Components

Each is imported from `@lynstack/gom-react/<name>`, and its page is
`components/<name>.md`. A recipe is the function that gives the
component's classes, for an element of your own
(`guides/styling.md`).

<!-- catalog of="@lynstack/gom-react" -->

- `accordion` (`Accordion`, `AccordionItem`, `accordionRecipe`, `AccordionSwitch`): An accordion is a set of rows that open and close what is under them: common questions, groups of settings.
- `announce` (`announce`, `mountAnnouncer`): No component and no page: its types say what it does.
- `avatar` (`Avatar`, `avatarRecipe`): An avatar represents a person or a device: an image, or initials as a fallback while the image loads and when there is none. Its ring can take one of five colors, which distinguish one avatar from another. It is decorative: the name it represents is written next to it.
- `avatar-group` (`AvatarGroup`, `avatarGroupRecipe`): An avatar group shows a few people as a row of avatars, and the number of the others: who works on a project, who listened to a recording.
- `badge` (`Badge`, `badgeRecipe`): A badge is a short label for the status, the category or the count of the item next to it. It is not interactive: it labels, and triggers nothing.
- `banner` (`Banner`, `bannerRecipe`): A banner is an inline message in the flow of the page, placed next to the content it is about: information, a success, a warning or a failure. It stays until it is no longer true or the user dismisses it, and it can offer an action. It is also known as an inline alert or a callout.
- `breadcrumb` (`Breadcrumb`, `breadcrumbRecipe`): A breadcrumb shows where a page is: a link to each page above it, in one row. Use it in an app or a site whose pages are more than two levels deep.
- `button` (`Button`, `buttonRecipe`): A button triggers an action when the user clicks it: save, send, delete, open. Use it for an action on the current page, and a link for navigation.
- `card` (`Card`, `cardRecipe`): A card is a container that groups related content and separates it from the page around it: a note in a list, a form, a group of settings. It is not interactive.
- `checkbox` (`Checkbox`, `CheckboxGroup`, `checkboxGroupRecipe`, `checkboxRecipe`): A checkbox is one option the user checks or clears: what to be notified about, what to include, terms to accept. It renders its own label, description and error message. CheckboxGroup puts several checkboxes under one label and keeps their values in one array.
- `clipboard` (`copyText`): No component and no page: its types say what it does.
- `color` (`alphaOf`, `contrast`, `inSrgbGamut`, `isColor`, `over`, `sameColor`): No component and no page: its types say what it does.
- `combobox` (`Combobox`, `comboboxRecipe`, `MultiCombobox`): A combobox lets the user find one option in a long list by typing a part of its name: a city, a customer, a time zone. Its value is always one of your options. For several values, use MultiCombobox, from the same import: each selected option is a chip in the box. It is also known as an autocomplete.
- `command-palette` (`CommandPalette`, `commandPaletteRecipe`): A command palette lets the user run any command of your app, or go to any of its pages, by typing a few letters of its name. It opens over the page, usually from ⌘ K or Ctrl K.
- `copy-button` (`CopyButton`, `copyButtonRecipe`): A copy button copies a text to the clipboard, and says on itself whether it did. Use it beside a link, a code or a number that the user takes elsewhere.
- `data-table` (`changeQuery`, `DataTable`, `dataTableRecipe`, `NOTHING_SELECTED`, `queryRows`, `selectedRows`): A data table shows rows that the user searches, sorts, filters, selects and pages through. The rows come from a server, or from your app. In a narrow container it becomes a list.
- `dialog` (`Dialog`, `DialogBody`, `DialogFooter`, `dialogRecipe`): A dialog is a modal window in the middle of the viewport. Use it for a question the user must answer, or a short task they finish before they continue. While it is open, the page behind it is dimmed and cannot be clicked, scrolled or reached with the keyboard. It is also known as a modal.
- `file-drop` (`takeDroppedFiles`): No component and no page: its types say what it does.
- `file-upload` (`FileUpload`, `FileUploadButton`, `FileUploadItem`, `fileUploadRecipe`): A file upload is an area where the user picks files or drops them, with the files listed under it. It hands the files to your app, which uploads them.
- `icon-button` (`IconButton`, `iconButtonRecipe`): An icon button is a button that shows only an icon, for places with no room for text: the end of a row, a toolbar, a header. It requires an accessible name, which it also shows in a tooltip on hover and on keyboard focus.
- `kbd` (`Kbd`, `KbdGroup`, `kbdGroupRecipe`, `kbdRecipe`): A Kbd shows one key of the keyboard, in a text or a tooltip that tells the user what to press. KbdGroup holds the keys of one shortcut.
- `menu` (`ContextMenu`, `Menu`, `MenuCheckboxItem`, `MenuGroup`, `MenuItem`, `MenuLinkItem`, `MenuRadioGroup`, `MenuRadioItem`, `menuRecipe`, `MenuSeparator`, `MenuSub`): A menu is a short list anchored to the button that opened it: actions, or options of which one is selected. The user picks an item and the menu closes. The page behind stays usable. It is also known as a dropdown menu.
- `number-field` (`NumberField`, `numberFieldRecipe`): A number field takes a number, written as people write it in their language: an amount, a weight, a count. Your app holds a number, and the field reads it and writes it.
- `pagination` (`Pagination`, `paginationRecipe`): A pagination moves between the pages of a long list: to the page before or after, or straight to one of them.
- `panel` (`Panel`): A panel holds your own content behind a button, on every screen: a Popover next to the button on a wide viewport, and a Sheet at the bottom of a narrow one.
- `password-field` (`PasswordField`, `passwordFieldRecipe`): A password field is a TextField for a password or another secret: it hides what the user types, and has a button that shows it.
- `popover` (`Popover`, `popoverRecipe`): A popover is a small overlay anchored to the button that opened it, for your own content: a note with a link, a field, a few controls. Focus moves into it, and the page behind stays usable. A click outside it closes it. It is a non-modal dialog.
- `progress-bar` (`ProgressBar`, `progressBarRecipe`): A progress bar shows how much of a piece of work is done, in percent: an upload, a download, an import. For work of unknown duration, use a Spinner.
- `qr-code` (`QrCode`, `qrCodeRecipe`): A QR code holds a link, or another short text, that the user opens on another device by pointing its camera at the screen.
- `radio-group` (`RadioGroup`, `radioGroupRecipe`): A radio group lets the user select one option out of a few that are all visible: who can listen, which device to send to. It renders its own label, description and error message, as a TextField does.
- `search-field` (`SearchField`, `searchFieldRecipe`): A search field is an input that searches or filters what stands beside it: a magnifying glass, a fill with no border, and a spinner while the results are on their way.
- `segmented-control` (`SegmentedControl`, `segmentedControlRecipe`): A segmented control lets the user select one option out of a few short ones, all visible in one row: light or dark, a preview or its source. One option is always selected.
- `select` (`Select`, `selectRecipe`): A select lets the user choose one option from a list that is too long to keep visible: a language, a voice, a time zone. Its trigger shows the selected option, and opens the list under it. It renders its own label, description and error message, as a TextField does. It is also known as a dropdown.
- `sheet` (`Sheet`, `SheetBody`, `SheetFooter`, `sheetRecipe`): A sheet is a Dialog that comes up from the bottom edge of the viewport, as wide as the viewport: the modal a phone shows in place of a centered window, within reach of a thumb. The user can drag it down to close it. It is also known as a bottom sheet or a drawer.
- `sidebar` (`Sidebar`, `SidebarBody`, `SidebarButton`, `SidebarFooter`, `SidebarGroup`, `SidebarHeader`, `SidebarLink`, `sidebarRecipe`, `SidebarSubmenu`): A sidebar is the main navigation of an app: a column of links beside the page. It can collapse to its icons, and on a phone it is a sheet.
- `skeleton` (`Skeleton`, `skeletonRecipe`): A skeleton is a placeholder for content that is loading: a line of text, a control, a badge, an image. It has the size of the content that replaces it, so nothing shifts when the content arrives. It is decorative: it is not interactive, and it is hidden from screen readers.
- `slider` (`Slider`, `sliderRecipe`): A slider picks one number from a range by feel: a reading speed, a volume. For an exact number, use a TextField.
- `spinner` (`Spinner`, `spinnerRecipe`): A spinner is an indeterminate loading indicator: a ring that spins while work of unknown duration is in progress, such as a save, a check or a connection. It always sits next to text that says what is loading. It is decorative: it is not interactive, and it is hidden from screen readers.
- `split-button` (`SplitButton`, `splitButtonRecipe`): A split button is a main action joined to a button with an arrow, which opens the other ways to do the same: copy a link, or show it as a QR code. The usual way takes one click, and the others take two.
- `status-screen` (`StatusScreen`, `statusScreenRecipe`): A status screen is a full-page state that replaces the content of a page when the page has nothing to show: not found, gone, locked, or failed to load. It says what happened and what to do next, in the same layout every time: an icon, the page heading, a description, the actions, and below them any content your app preserved for the user.
- `switch` (`Switch`, `switchRecipe`): A switch turns one setting on or off, and the change takes effect immediately: no Save button follows it.
- `table` (`Table`, `TableBody`, `TableCell`, `TableFooter`, `TableHead`, `TableHeader`, `tableRecipe`, `TableRow`): A table shows data in rows and columns, to be read and compared: invoices, costs, devices. It is the browser's own <table>, styled.
- `tabs` (`Tab`, `TabList`, `TabPanel`, `Tabs`, `tabsRecipe`): Tabs organize several views of the same subject in one place, and show one at a time: the settings of a voice, in sections. The user selects a tab, and its panel replaces the previous one immediately. The tabs are in a row above the panel, or in a column next to it.
- `text-field` (`TextField`, `textFieldRecipe`): A text field is a single-line text input with its label, an optional description and an error message. Use it for a name, an email address or a date. A number has its own component, NumberField, and so has a password, PasswordField.
- `textarea` (`Textarea`, `textareaRecipe`): A text area is a multi-line text input with its label, an optional description and an error message, as a TextField has. Use it for a note, a message or a description.
- `toast` (`dismissToast`, `toast`, `Toaster`, `toastRecipe`): A toast is a short message rendered over the page to confirm that something happened: a change was saved, a link was copied, a message could not be sent. It does not move focus, and it goes away by itself. Your app renders one Toaster, and shows a toast by calling toast. It is also known as a snackbar or a notification.
- `toggle-button` (`ToggleButton`, `toggleButtonRecipe`): A toggle button is a button that stays pressed. It turns one option on or off, immediately, for what the user is working on: bold for the selected text, a grid over a drawing. It exposes its state with aria-pressed.
- `toolbar` (`Toolbar`, `toolbarRecipe`, `ToolbarSeparator`): A toolbar groups the tools that act on one thing: the formatting of a text, the actions on a recording. It is one Tab stop: Tab moves into it and out of it, and the arrow keys move from one tool to the next (a roving tabindex).
- `tooltip` (`Tooltip`, `tooltipRecipe`): A tooltip is a line or two of text that describes a control, shown next to it on hover and on keyboard focus. It adds to what the control already says, and holds nothing the user must read to use the page: it never opens on touch screens.
- `virtual-data-table` (`VirtualDataTable`): A virtual data table is a DataTable with no pages: its rows flow on as the user scrolls. Only the rows in sight are in the page, so ten thousand scroll as smoothly as ten.

<!-- /catalog -->

Each icon is imported from a path of its own, such as
`@lynstack/gom-react/icons/check`: `guides/icons.md` lists them. Each is
already hidden from screen readers.

## Guides

<!-- guides -->

- `start/coding-agents.md`: A coding agent that writes your app reads the docs of the version you have installed: they are in the package, with a skill that holds the rules and names every component.
- `start/installation.md`: Install one package, import its stylesheet and a theme after Tailwind CSS, load the font, and render a component. This page gives each step for Next.js (App Router) and for Vite.
- `start/introduction.md`: Gốm is the design system of the lynstack apps: design tokens, themes, class recipes and accessible components for React, styled by your own Tailwind CSS build.
- `guides/accessibility.md`: Gốm aims at WCAG 2.2 level AA. This page says what the components do for accessibility (a11y), what the repository tests, and what has not been tested.
- `guides/browser-support.md`: Gốm supports Chrome from version 111, Safari from 16.4 and Firefox from 128: the browsers that Tailwind CSS 4 supports.
- `guides/dark-mode.md`: Every color token has a value for light and a value for dark mode. Your app picks the color scheme by setting one class, dark, on <html>. The components need nothing else: none of them uses a dark: class.
- `guides/forms.md`: The form controls work in a plain HTML form, in a React form action, and with a form library. This page shows each, what every control submits, and how to show errors.
- `guides/icons.md`: Gốm has a set of icons of its own. Each is a component with a path of its own, so your app loads only the icons it imports.
- `guides/patterns.md`: What most apps build from the components, each in complete files: the frame of an app, a confirmation, deleting the selected rows, a form in a sheet, a toast after a save, and an empty state.
- `guides/server-rendering.md`: The components render on the server and hydrate in the browser. This page says which run where, in a framework with React Server Components such as Next.js (App Router), and what to know about hydration.
- `guides/styling.md`: The components are styled by their recipes. You place them with className, and when you need a different element or a part the component does not expose, you use the recipe itself.
- `guides/theming.md`: A theme is one CSS file that gives each color token a value for light and for dark mode. Gốm ships three, teal, jade and violet. You can adjust one, or write your own from a shadcn/ui theme. The corner radius and the font are one variable each.
- `foundations/checklist.md`: Every component is checked against this list when it is built or changed: on the site, in each theme and color scheme, at phone and desktop width.
- `foundations/color.md`: Every color is a token: shadcn/ui's set, plus a few of Gốm's own, with a value for each in light and dark mode of every theme.
- `foundations/design-principles.md`: Gốm's design language rests on six principles. The other Foundations pages state its values, each once, and the checklist lists what every component must meet.
- `foundations/elevation.md`: Elevation is what sits over what. A part of the page lies flat, with a border; only what floats over the page casts a shadow.
- `foundations/language.md`: A component is the same in every language: your app owns every string, and every component is rendered and tested with Vietnamese text.
- `foundations/motion.md`: Animation is brief, and changes only what the browser can render without running layout again.
- `foundations/size-and-shape.md`: A control's height is one of a few sizes, and its corner radius follows its height.
- `foundations/states.md`: Every state of a component that applies is designed, not left to the browser's default.
- `foundations/typography.md`: The font is what a user reads most, so it does the most to make every app one family.

<!-- /guides -->
