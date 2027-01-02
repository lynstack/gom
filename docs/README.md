# Docs

The documentation of Gốm, which the site at
[lynstack.github.io/gom](https://lynstack.github.io/gom/) renders from
these files.

## Get started

| Page                                    | Holds                                                                              |
| --------------------------------------- | ---------------------------------------------------------------------------------- |
| [Introduction](start/introduction.md)   | What Gốm is, who it is for, what is in it and what is not yet                      |
| [Installation](start/installation.md)   | Every step for Next.js and Vite: Tailwind, the stylesheet, a theme, font           |
| [Coding agents](start/coding-agents.md) | For an agent that writes your app: the skill in the package, the rules, `llms.txt` |

## Guides

| Page                                                | Holds                                                                                          |
| --------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| [Theming](guides/theming.md)                        | The variables of a theme, your own theme, and how to check it                                  |
| [Dark mode](guides/dark-mode.md)                    | The `dark` class, the script that sets it, and a toggle                                        |
| [Forms](guides/forms.md)                            | Controlled and uncontrolled fields, form data, errors, form libraries                          |
| [Styling](guides/styling.md)                        | What `className` is for, and the recipes                                                       |
| [Icons](guides/icons.md)                            | The set of icons, and the size for each component                                              |
| [Accessibility](guides/accessibility.md)            | What the components do, what is tested, and what is not                                        |
| [Browser support](guides/browser-support.md)        | The baseline, and what is tested where                                                         |
| [Server-side rendering](guides/server-rendering.md) | `"use client"`, recipes on the server, hydration                                               |
| [Patterns](guides/patterns.md)                      | The frame of an app, a confirmation, deleting rows, a form in a sheet, a toast, an empty state |

## Foundations

The design language, each value stated once.

| Page                                                  | Holds                                                             |
| ----------------------------------------------------- | ----------------------------------------------------------------- |
| [Design principles](foundations/design-principles.md) | What the design language rests on                                 |
| [Color](foundations/color.md)                         | The color tokens, their contrast, the themes and the color scheme |
| [Typography](foundations/typography.md)               | The font, and the size of each kind of text                       |
| [Size and shape](foundations/size-and-shape.md)       | The heights of a control, and the corners                         |
| [Elevation](foundations/elevation.md)                 | What sits over what: the surfaces, and the shadow of each height  |
| [Motion](foundations/motion.md)                       | Durations, what may animate, and the layer of the overlays        |
| [States](foundations/states.md)                       | The designed states, loading and disabled, and the focus ring     |
| [Language](foundations/language.md)                   | Text as props, and Vietnamese text                                |
| [Checklist](foundations/checklist.md)                 | What every component meets, for accessibility and performance     |

## Components

One page for each component, with two views: a guide (when to use it,
examples, props, keyboard interactions, accessibility) and a spec (parts,
tokens and measurements).

<!-- components -->

[Button](components/button.md) ·
[IconButton](components/icon-button.md) ·
[CopyButton](components/copy-button.md) ·
[SplitButton](components/split-button.md) ·
[ToggleButton](components/toggle-button.md) ·
[Toolbar](components/toolbar.md) ·
[TextField](components/text-field.md) ·
[NumberField](components/number-field.md) ·
[PasswordField](components/password-field.md) ·
[SearchField](components/search-field.md) ·
[Textarea](components/textarea.md) ·
[Checkbox](components/checkbox.md) ·
[RadioGroup](components/radio-group.md) ·
[Select](components/select.md) ·
[Combobox](components/combobox.md) ·
[SegmentedControl](components/segmented-control.md) ·
[Switch](components/switch.md) ·
[Slider](components/slider.md) ·
[FileUpload](components/file-upload.md) ·
[Banner](components/banner.md) ·
[Toast](components/toast.md) ·
[ProgressBar](components/progress-bar.md) ·
[Spinner](components/spinner.md) ·
[Skeleton](components/skeleton.md) ·
[StatusScreen](components/status-screen.md) ·
[Dialog](components/dialog.md) ·
[Sheet](components/sheet.md) ·
[Popover](components/popover.md) ·
[Panel](components/panel.md) ·
[Menu](components/menu.md) ·
[CommandPalette](components/command-palette.md) ·
[Tooltip](components/tooltip.md) ·
[Accordion](components/accordion.md) ·
[Avatar](components/avatar.md) ·
[AvatarGroup](components/avatar-group.md) ·
[Badge](components/badge.md) ·
[Card](components/card.md) ·
[DataTable](components/data-table.md) ·
[VirtualDataTable](components/virtual-data-table.md) ·
[Kbd](components/kbd.md) ·
[QrCode](components/qr-code.md) ·
[Table](components/table.md) ·
[Breadcrumb](components/breadcrumb.md) ·
[Pagination](components/pagination.md) ·
[Sidebar](components/sidebar.md) ·
[Tabs](components/tabs.md)

<!-- /components -->

## Contributing

| Page                            | Holds                                                                        |
| ------------------------------- | ---------------------------------------------------------------------------- |
| [Architecture](architecture.md) | The terms, the layers, the packages, and the principles with what keeps each |
| [Conventions](conventions.md)   | How code, comments, names and files are written                              |
| [Development](development.md)   | The layout, the commands, the tests, the site, and how a component is added  |
| [Releasing](releasing.md)       | Versions, the changelog, and how a version is published                      |

A page states a rule with its reason beside it: there is no separate
record of decisions.
