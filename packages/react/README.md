# @lynstack/gom-react

**The React components of Gốm: accessible, themed, and styled by your
own Tailwind CSS build.** Install one package, import one stylesheet and
a theme, and render controls that take a label, a description and an
error as props.

```tsx
"use client";

import { Button } from "@lynstack/gom-react/button";
import { TextField } from "@lynstack/gom-react/text-field";
import { useState } from "react";

export function Subscribe(props: { onSubscribe: (email: string) => void }) {
  const [email, setEmail] = useState("");

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        props.onSubscribe(email);
      }}
    >
      <TextField
        label="Email"
        onValueChange={setEmail}
        type="email"
        value={email}
      />
      <Button type="submit" variant="primary">
        Subscribe
      </Button>
    </form>
  );
}
```

**[Read the documentation](https://lynstack.github.io/gom/)**

## What you get

- **No second stylesheet.** Your Tailwind 4 build writes every class the
  components use, once. Nothing computes a style at run time.
- **A theme in one import.** `teal`, `jade` or `violet`, in light and
  dark mode, in shadcn/ui's tokens, so `bg-card` and
  `text-muted-foreground` mean the same in your app and in the library.
- **Accessible by default.** At least 44 px on touch screens, a focus
  ring for the keyboard, a label required by the types, and a loading
  state (`busy`) that keeps the focus a disabled button would drop.
- **Only what you import.** One entry point for each component, and no
  root entry.
- **Ready for your coding agent.** The package holds the docs of its own
  version and a skill that names every component and the rules.
- **No built-in text.** Every visible or announced string is a prop, so
  your app speaks its own language.

## Install

```sh
pnpm add @lynstack/gom-react
```

Requirements:

- React 19.
- Tailwind CSS 4.3.5 or later, set up with its plugin for your bundler.
  The package ships no compiled CSS.
- A bundler that reads ES modules. There is no CommonJS build.
- TypeScript 5.9 or later, if you use it, with `moduleResolution` set to
  `bundler`, `node16` or `nodenext`.

## Set up

Your stylesheet imports the library's and one theme, after Tailwind:

```css
@import "tailwindcss";
@import "@lynstack/gom-react/styles.css";
@import "@lynstack/gom-react/themes/teal.css";
```

Then load the font, set the `dark` class on `<html>` for dark mode, and
mount one `Toaster`. [Installation](https://lynstack.github.io/gom/teal/docs/start/installation) has each
step for Next.js and for Vite, and what the stylesheet changes in your
app.

## With a coding agent

Add this to the file where your project keeps its instructions for
coding agents:

```md
The controls of this app come from `@lynstack/gom-react`. Before you
write or change a screen, read
`node_modules/@lynstack/gom-react/skills/gom/SKILL.md`, then the page of
each component you use.
```

[Coding agents](https://lynstack.github.io/gom/teal/docs/start/coding-agents)
has the rules, and what to check in what it wrote.

## Entries

Each component has its own entry point, with its recipe beside it. There
is no root entry.

<!-- entries of="@lynstack/gom-react" -->

| Entry                                    | Holds                                                                                                                                                           |
| ---------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `@lynstack/gom-react/accordion`          | `Accordion`, `AccordionItem`, `accordionRecipe`, `AccordionSwitch`                                                                                              |
| `@lynstack/gom-react/announce`           | `announce`, `mountAnnouncer`                                                                                                                                    |
| `@lynstack/gom-react/avatar`             | `Avatar`, `avatarRecipe`                                                                                                                                        |
| `@lynstack/gom-react/avatar-group`       | `AvatarGroup`, `avatarGroupRecipe`                                                                                                                              |
| `@lynstack/gom-react/badge`              | `Badge`, `badgeRecipe`                                                                                                                                          |
| `@lynstack/gom-react/banner`             | `Banner`, `bannerRecipe`                                                                                                                                        |
| `@lynstack/gom-react/breadcrumb`         | `Breadcrumb`, `breadcrumbRecipe`                                                                                                                                |
| `@lynstack/gom-react/button`             | `Button`, `buttonRecipe`                                                                                                                                        |
| `@lynstack/gom-react/card`               | `Card`, `cardRecipe`                                                                                                                                            |
| `@lynstack/gom-react/checkbox`           | `Checkbox`, `CheckboxGroup`, `checkboxGroupRecipe`, `checkboxRecipe`                                                                                            |
| `@lynstack/gom-react/clipboard`          | `copyText`                                                                                                                                                      |
| `@lynstack/gom-react/color`              | `alphaOf`, `contrast`, `inSrgbGamut`, `isColor`, `over`, `sameColor`                                                                                            |
| `@lynstack/gom-react/combobox`           | `Combobox`, `comboboxRecipe`, `MultiCombobox`                                                                                                                   |
| `@lynstack/gom-react/command-palette`    | `CommandPalette`, `commandPaletteRecipe`                                                                                                                        |
| `@lynstack/gom-react/copy-button`        | `CopyButton`, `copyButtonRecipe`                                                                                                                                |
| `@lynstack/gom-react/data-table`         | `changeQuery`, `DataTable`, `dataTableRecipe`, `NOTHING_SELECTED`, `queryRows`, `selectedRows`                                                                  |
| `@lynstack/gom-react/dialog`             | `Dialog`, `DialogBody`, `DialogFooter`, `dialogRecipe`                                                                                                          |
| `@lynstack/gom-react/file-drop`          | `takeDroppedFiles`                                                                                                                                              |
| `@lynstack/gom-react/file-upload`        | `FileUpload`, `FileUploadButton`, `FileUploadItem`, `fileUploadRecipe`                                                                                          |
| `@lynstack/gom-react/icon-button`        | `IconButton`, `iconButtonRecipe`                                                                                                                                |
| `@lynstack/gom-react/icons/<name>`       | One icon each, 55 in all, such as `AlertIcon`                                                                                                                   |
| `@lynstack/gom-react/kbd`                | `Kbd`, `KbdGroup`, `kbdGroupRecipe`, `kbdRecipe`                                                                                                                |
| `@lynstack/gom-react/menu`               | `ContextMenu`, `Menu`, `MenuCheckboxItem`, `MenuGroup`, `MenuItem`, `MenuLinkItem`, `MenuRadioGroup`, `MenuRadioItem`, `menuRecipe`, `MenuSeparator`, `MenuSub` |
| `@lynstack/gom-react/number-field`       | `NumberField`, `numberFieldRecipe`                                                                                                                              |
| `@lynstack/gom-react/pagination`         | `Pagination`, `paginationRecipe`                                                                                                                                |
| `@lynstack/gom-react/panel`              | `Panel`                                                                                                                                                         |
| `@lynstack/gom-react/password-field`     | `PasswordField`, `passwordFieldRecipe`                                                                                                                          |
| `@lynstack/gom-react/popover`            | `Popover`, `popoverRecipe`                                                                                                                                      |
| `@lynstack/gom-react/progress-bar`       | `ProgressBar`, `progressBarRecipe`                                                                                                                              |
| `@lynstack/gom-react/qr-code`            | `QrCode`, `qrCodeRecipe`                                                                                                                                        |
| `@lynstack/gom-react/radio-group`        | `RadioGroup`, `radioGroupRecipe`                                                                                                                                |
| `@lynstack/gom-react/search-field`       | `SearchField`, `searchFieldRecipe`                                                                                                                              |
| `@lynstack/gom-react/segmented-control`  | `SegmentedControl`, `segmentedControlRecipe`                                                                                                                    |
| `@lynstack/gom-react/select`             | `Select`, `selectRecipe`                                                                                                                                        |
| `@lynstack/gom-react/sheet`              | `Sheet`, `SheetBody`, `SheetFooter`, `sheetRecipe`                                                                                                              |
| `@lynstack/gom-react/sidebar`            | `Sidebar`, `SidebarBody`, `SidebarButton`, `SidebarFooter`, `SidebarGroup`, `SidebarHeader`, `SidebarLink`, `sidebarRecipe`, `SidebarSubmenu`                   |
| `@lynstack/gom-react/skeleton`           | `Skeleton`, `skeletonRecipe`                                                                                                                                    |
| `@lynstack/gom-react/slider`             | `Slider`, `sliderRecipe`                                                                                                                                        |
| `@lynstack/gom-react/spinner`            | `Spinner`, `spinnerRecipe`                                                                                                                                      |
| `@lynstack/gom-react/split-button`       | `SplitButton`, `splitButtonRecipe`                                                                                                                              |
| `@lynstack/gom-react/status-screen`      | `StatusScreen`, `statusScreenRecipe`                                                                                                                            |
| `@lynstack/gom-react/switch`             | `Switch`, `switchRecipe`                                                                                                                                        |
| `@lynstack/gom-react/table`              | `Table`, `TableBody`, `TableCell`, `TableFooter`, `TableHead`, `TableHeader`, `tableRecipe`, `TableRow`                                                         |
| `@lynstack/gom-react/tabs`               | `Tab`, `TabList`, `TabPanel`, `Tabs`, `tabsRecipe`                                                                                                              |
| `@lynstack/gom-react/text-field`         | `TextField`, `textFieldRecipe`                                                                                                                                  |
| `@lynstack/gom-react/textarea`           | `Textarea`, `textareaRecipe`                                                                                                                                    |
| `@lynstack/gom-react/toast`              | `dismissToast`, `toast`, `Toaster`, `toastRecipe`                                                                                                               |
| `@lynstack/gom-react/toggle-button`      | `ToggleButton`, `toggleButtonRecipe`                                                                                                                            |
| `@lynstack/gom-react/toolbar`            | `Toolbar`, `toolbarRecipe`, `ToolbarSeparator`                                                                                                                  |
| `@lynstack/gom-react/tooltip`            | `Tooltip`, `tooltipRecipe`                                                                                                                                      |
| `@lynstack/gom-react/virtual-data-table` | `VirtualDataTable`                                                                                                                                              |
| `@lynstack/gom-react/styles.css`         | The stylesheet                                                                                                                                                  |
| `@lynstack/gom-react/themes/jade.css`    | The theme `jade`: an app imports one                                                                                                                            |
| `@lynstack/gom-react/themes/teal.css`    | The theme `teal`: an app imports one                                                                                                                            |
| `@lynstack/gom-react/themes/violet.css`  | The theme `violet`: an app imports one                                                                                                                          |

<!-- /entries -->

## Learn more

- [Introduction](https://lynstack.github.io/gom/teal/docs/start/introduction): what is in the library,
  what is not yet, and how it compares with shadcn/ui and Ark UI.
- [Theming](https://lynstack.github.io/gom/teal/docs/guides/theming),
  [Forms](https://lynstack.github.io/gom/teal/docs/guides/forms),
  [Styling](https://lynstack.github.io/gom/teal/docs/guides/styling) and
  [Accessibility](https://lynstack.github.io/gom/teal/docs/guides/accessibility).
- [Changelog](https://github.com/lynstack/gom/releases), also in this
  package's `CHANGELOG.md`.
- [Source and issues](https://github.com/lynstack/gom).

## License

[MIT](https://github.com/lynstack/gom/blob/main/LICENSE)
