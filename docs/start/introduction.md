# Introduction

Gốm is the design system of the lynstack apps: design tokens, themes,
class recipes and accessible components for React, styled by your own
Tailwind CSS build.

```tsx
import { Button } from "@lynstack/gom-react/button";

export function SaveButton(props: { saving: boolean; onSave: () => void }) {
  return (
    <Button busy={props.saving} onClick={props.onSave} variant="primary">
      Save changes
    </Button>
  );
}
```

It is built on [Ark UI](https://ark-ui.com),
[Tailwind CSS 4](https://tailwindcss.com) and
[`@lynstack/class-recipe`](https://lynstack.github.io/recipe/class-recipe/),
for React 19. [Installation](installation.md) takes you from an empty
app to a themed form.

## What you get

- **Styled by your Tailwind build.** The package ships no compiled CSS
  and no runtime style library. Your build writes each utility once,
  whether your code or a component uses it.
- **Themes in shadcn/ui's tokens.** `bg-card` and
  `text-muted-foreground` mean the same in your app and in the library,
  in light and dark mode. A theme is one CSS file, and a test measures
  the contrast of the shipped ones.
- **Accessible by default.** Every control is at least 44 px on touch
  screens, shows a focus ring, works from the keyboard, and needs a
  label to compile. axe runs on every state of every component.
- **No built-in text.** Every visible or announced string is a prop, so
  localization (i18n) stays in your app. Each component is tested with
  Vietnamese diacritics (Ấ, Ễ, ỗ, ự), which clip in a tight line box.
- **You load only what you import.** One entry point for each component,
  and no root entry.
- **Strict types, one way to do each thing.** A wrong variant, or an
  icon button with no label, fails to compile. That suits a team, and
  the coding agents that write code against it.
- **Server-side rendering.** A component that needs the browser is
  marked `"use client"`, and a recipe never is, so a server component
  can use either. This site is built that way.

## Who it is for

Gốm fits an app on React 19 and Tailwind CSS 4 that wants a small,
consistent set of controls it installs and upgrades, not a kit it copies
and edits. It is opinionated: each component has one form and a fixed
set of variants, and a `className` only places it.

It is not a fit if you need a wide catalog today
([What is not in it yet](#what-is-not-in-it-yet)), a design language of
your own in every detail, or a framework other than React.

## What is in it

| Layer      | What it is                                                                   |
| ---------- | ---------------------------------------------------------------------------- |
| Tokens     | The named values of the design: colors, sizes, corners, motion, the font     |
| Themes     | A value for each color token, in light and dark: `teal`, `jade` and `violet` |
| Recipes    | Functions from a component's variants to its class names                     |
| Components | Ark UI's parts, or native elements, styled by the recipes                    |

You install one package, `@lynstack/gom-react`, which holds the
components and re-exports the stylesheet, the themes and the recipes of
`@lynstack/gom-core`.

### Components

| Component                                               | What it is                                                             |
| ------------------------------------------------------- | ---------------------------------------------------------------------- |
| [Button](../components/button.md)                       | An action, in eleven variants and five sizes, with a loading state     |
| [IconButton](../components/icon-button.md)              | A button that shows an icon alone, with its name in a tooltip          |
| [CopyButton](../components/copy-button.md)              | A button that copies a text, and says on itself that it did            |
| [SplitButton](../components/split-button.md)            | A main action joined to a button that opens the other ways to do it    |
| [ToggleButton](../components/toggle-button.md)          | A button that stays pressed: bold, a grid, a filter                    |
| [Toolbar](../components/toolbar.md)                     | A row of tools that is one Tab stop, moved through with the arrow keys |
| [TextField](../components/text-field.md)                | A one-line input with its label, description and error                 |
| [NumberField](../components/number-field.md)            | A number as your language writes it: an amount, a weight, a count      |
| [PasswordField](../components/password-field.md)        | A field that hides a secret, with a button that shows it               |
| [SearchField](../components/search-field.md)            | A field that searches or filters a list, with a magnifying glass       |
| [Textarea](../components/textarea.md)                   | A multi-line input with its label, description and error               |
| [Checkbox](../components/checkbox.md)                   | One choice, on or off, and `CheckboxGroup` for several                 |
| [RadioGroup](../components/radio-group.md)              | One choice of a few, as a list or as cards                             |
| [Select](../components/select.md)                       | One choice of a list too long to keep visible, behind a trigger        |
| [Combobox](../components/combobox.md)                   | One choice, or several, of a long list, found by typing                |
| [SegmentedControl](../components/segmented-control.md)  | One choice of a few short ones, in a row                               |
| [Switch](../components/switch.md)                       | A setting that applies at once                                         |
| [Slider](../components/slider.md)                       | A number from a range, picked by feel: a speed, a volume               |
| [FileUpload](../components/file-upload.md)              | Files that the user picks or drops, with how far each upload is        |
| [Banner](../components/banner.md)                       | A message that stays in the page, beside what it is about              |
| [Toast](../components/toast.md)                         | A short message over the page that leaves by itself                    |
| [ProgressBar](../components/progress-bar.md)            | How far an upload or an import is, in percent                          |
| [Spinner](../components/spinner.md)                     | An indeterminate loading indicator                                     |
| [Skeleton](../components/skeleton.md)                   | A placeholder with the size of the content that is loading             |
| [StatusScreen](../components/status-screen.md)          | A whole page's message: not found, no access, failed to load           |
| [Dialog](../components/dialog.md)                       | A modal window, also as an alert dialog                                |
| [Sheet](../components/sheet.md)                         | A modal that comes up from the bottom of the screen, for phones        |
| [Popover](../components/popover.md)                     | A small non-modal box beside its trigger, for your own content         |
| [Panel](../components/panel.md)                         | Your own content behind a button: a popover, and a sheet on a phone    |
| [Menu](../components/menu.md)                           | A list of actions or choices beside its trigger or at a point          |
| [CommandPalette](../components/command-palette.md)      | Every command and page of an app, found by typing                      |
| [Tooltip](../components/tooltip.md)                     | A short description of a control, on hover and on focus                |
| [Accordion](../components/accordion.md)                 | Rows that open and close what is under them                            |
| [Avatar](../components/avatar.md)                       | A person's picture or initials                                         |
| [AvatarGroup](../components/avatar-group.md)            | A few people as a row of avatars, and the number of the others         |
| [Badge](../components/badge.md)                         | A short status, kind or count                                          |
| [Card](../components/card.md)                           | A surface that sets one thing apart                                    |
| [Kbd](../components/kbd.md)                             | A key of the keyboard, and `KbdGroup` for the keys of a shortcut       |
| [QrCode](../components/qr-code.md)                      | A link to open on another device                                       |
| [Table](../components/table.md)                         | Rows and columns of data, as a styled HTML table                       |
| [DataTable](../components/data-table.md)                | Rows from a server or an app, to search, sort, filter and select       |
| [VirtualDataTable](../components/virtual-data-table.md) | The same with no pages, for thousands of rows                          |
| [Breadcrumb](../components/breadcrumb.md)               | The pages above the current one, each a link                           |
| [Pagination](../components/pagination.md)               | The pages of a long list                                               |
| [Sidebar](../components/sidebar.md)                     | The main navigation of an app, which is a sheet on a phone             |
| [Tabs](../components/tabs.md)                           | Several views in one place, one shown at a time                        |

Each component has one page, with two views:

- **Guide**: when to use it, examples that run above their own code, its
  props, its keyboard interactions and its accessibility.
- **Spec**: its parts, tokens and measurements, for whoever changes it.

The examples and the props tables are generated from the source, so a
page cannot describe what the code does not do.

## What is not in it yet

- **No DatePicker.** Use another library beside Gốm, or build on
  [Ark UI with the tokens](../guides/styling.md).
- **No right-to-left support**, and no tests in Safari itself or on a
  real phone: the tests run in Chromium, WebKit and Firefox as
  Playwright builds them
  ([Browser support](../guides/browser-support.md#what-is-tested)).
- **React only.** A Solid package on the same recipes is planned.

The packages are at version 0: a minor version may change the API, and
the changelog says what to change
([Releasing](../releasing.md#versions)).

## How it compares

### shadcn/ui

[shadcn/ui](https://ui.shadcn.com) gives you component source that you
copy into your project and then own. Gốm is a package you install and
upgrade.

- **Choose shadcn/ui** if you want to edit every component's source, if
  you need components Gốm does not have, or if you want its catalog and
  community.
- **Choose Gốm** if you want fixes to arrive by upgrading a dependency,
  types that refuse an unlabeled control, and every state of every
  component tested in a browser.

The color tokens have the same names, so a shadcn/ui theme is a starting
point for a Gốm theme ([Theming](../guides/theming.md)), and your own
elements can use the same classes.

### Ark UI directly

[Ark UI](https://ark-ui.com) is headless: it gives you behavior and
accessibility as unstyled parts, for more components than Gốm has, and
you write the styles. Gốm uses Ark UI for its overlays, menus and tabs,
and adds the styles, the tokens and a smaller, fixed API in the
library's own types.

- **Choose Ark UI** if you have your own design language, or need its
  parts and hooks.
- **Choose Gốm** if you want controls that are already styled, themed
  and tested together.

The two combine: where Gốm has no component, build one from Ark UI's
parts with Gốm's tokens and recipes
([Styling](../guides/styling.md#on-ark-uis-parts)).

## Learn more

- [Coding agents](coding-agents.md), if an agent writes your app.
- [Installation](installation.md), then the guides:
  [Theming](../guides/theming.md), [Dark mode](../guides/dark-mode.md),
  [Forms](../guides/forms.md), [Styling](../guides/styling.md),
  [Icons](../guides/icons.md),
  [Accessibility](../guides/accessibility.md),
  [Browser support](../guides/browser-support.md),
  [Server-side rendering](../guides/server-rendering.md) and
  [Patterns](../guides/patterns.md).
- The foundations, from
  [Design principles](../foundations/design-principles.md) on: the
  design language, each value stated once.
- [Architecture](../architecture.md), for how the library is put
  together.

## The name

_Gốm_ is Vietnamese for ceramics: clay shaped by hand, glazed and fired.
Without its diacritics, _gom_ means to gather. A package name carries no
diacritics, so the packages are spelled `gom`.
