<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/logo-dark.svg">
  <img src=".github/logo-light.svg" width="56" height="56" alt="">
</picture>

# Gốm

**The design system of the lynstack apps: React components styled by
your own Tailwind CSS build.**
Gốm gives you design tokens, themes, class recipes and accessible
components that take a label, a description and an error as props, and
handle the markup, the focus and the ARIA for you.

```tsx
"use client";

import { Button } from "@lynstack/gom-react/button";
import { TextField } from "@lynstack/gom-react/text-field";
import { useState } from "react";

export function DisplayName(props: { save: (name: string) => Promise<void> }) {
  const [name, setName] = useState("");
  const [saving, setSaving] = useState(false);

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        setSaving(true);
        void props.save(name).finally(() => {
          setSaving(false);
        });
      }}
    >
      <TextField
        description="Everyone sees this name."
        error={name.length > 40 ? "Use 40 characters or fewer." : undefined}
        label="Display name"
        onValueChange={setName}
        value={name}
      />
      <Button busy={saving} type="submit" variant="primary">
        Save changes
      </Button>
    </form>
  );
}
```

That is the whole form. The label names the input for a screen reader.
The error marks it invalid and is read with it. The button in its
loading state (`busy`) keeps the focus that a disabled button would
drop. There is no class to write and no `dark:` variant.

## Install

```sh
pnpm add @lynstack/gom-react @fontsource/be-vietnam-pro
```

```css
@import "tailwindcss";
@import "@lynstack/gom-react/styles.css";
@import "@lynstack/gom-react/themes/teal.css";
```

It needs React 19 and Tailwind CSS 4.
[Installation](docs/start/installation.md) has every step for Next.js
and for Vite: the font, dark mode, the `Toaster`, and how to check that
it works.

## Why Gốm

- **Your Tailwind writes the styles.** The package ships no compiled CSS
  and no runtime style library. Your build writes each utility once,
  whether your code or a component uses it.
- **Themes you already know.** The tokens are shadcn/ui's, in OKLCH, for
  light and dark mode. A theme is one CSS file, and a test measures the
  contrast of every pair of colors in the shipped ones.
- **Accessible by default.** Every control is at least 44 px on touch
  screens, shows a focus ring, and works from the keyboard. axe runs on
  every state of every component, in every theme, light and dark.
- **Strict types.** A wrong variant, or a text field with no label,
  fails to compile. That suits a team, and the coding agents that write
  code against it.
- **You load only what you import.** One entry point for each component,
  and no root entry.
- **Server-side rendering.** A component that needs the browser is
  marked `"use client"`, and a recipe never is, so a React Server
  Component can use either.
- **No built-in text, and Vietnamese is tested.** Every visible or
  announced string is a prop, so your app speaks its own language. Each
  component is tested with Vietnamese diacritics (Ấ, Ễ, ỗ, ự), and the
  default font, Be Vietnam Pro, is drawn for them:

  ```tsx
  import { TextField } from "@lynstack/gom-react/text-field";

  <TextField description="Mọi người sẽ thấy tên này." label="Tên hiển thị" />;
  ```

What it does not do yet: there is no DatePicker, no
right-to-left support, and the browser tests run in Chromium, WebKit
and Firefox as Playwright builds them, not in Safari itself or on a
phone. The
[Introduction](docs/start/introduction.md) lists what is missing, and
compares Gốm with shadcn/ui and with using Ark UI directly.

## Components

<!-- components -->

[Button](docs/components/button.md) ·
[IconButton](docs/components/icon-button.md) ·
[CopyButton](docs/components/copy-button.md) ·
[SplitButton](docs/components/split-button.md) ·
[ToggleButton](docs/components/toggle-button.md) ·
[Toolbar](docs/components/toolbar.md) ·
[TextField](docs/components/text-field.md) ·
[NumberField](docs/components/number-field.md) ·
[PasswordField](docs/components/password-field.md) ·
[SearchField](docs/components/search-field.md) ·
[Textarea](docs/components/textarea.md) ·
[Checkbox](docs/components/checkbox.md) ·
[RadioGroup](docs/components/radio-group.md) ·
[Select](docs/components/select.md) ·
[Combobox](docs/components/combobox.md) ·
[SegmentedControl](docs/components/segmented-control.md) ·
[Switch](docs/components/switch.md) ·
[Slider](docs/components/slider.md) ·
[FileUpload](docs/components/file-upload.md) ·
[Banner](docs/components/banner.md) ·
[Toast](docs/components/toast.md) ·
[ProgressBar](docs/components/progress-bar.md) ·
[Spinner](docs/components/spinner.md) ·
[Skeleton](docs/components/skeleton.md) ·
[StatusScreen](docs/components/status-screen.md) ·
[Dialog](docs/components/dialog.md) ·
[Sheet](docs/components/sheet.md) ·
[Popover](docs/components/popover.md) ·
[Panel](docs/components/panel.md) ·
[Menu](docs/components/menu.md) ·
[CommandPalette](docs/components/command-palette.md) ·
[Tooltip](docs/components/tooltip.md) ·
[Accordion](docs/components/accordion.md) ·
[Avatar](docs/components/avatar.md) ·
[AvatarGroup](docs/components/avatar-group.md) ·
[Badge](docs/components/badge.md) ·
[Card](docs/components/card.md) ·
[DataTable](docs/components/data-table.md) ·
[VirtualDataTable](docs/components/virtual-data-table.md) ·
[Kbd](docs/components/kbd.md) ·
[QrCode](docs/components/qr-code.md) ·
[Table](docs/components/table.md) ·
[Breadcrumb](docs/components/breadcrumb.md) ·
[Pagination](docs/components/pagination.md) ·
[Sidebar](docs/components/sidebar.md) ·
[Tabs](docs/components/tabs.md)

<!-- /components -->

Three themes, `teal`, `jade` and `violet`, each in light and dark mode.
Gốm is built on [Ark UI](https://ark-ui.com),
[Tailwind CSS](https://tailwindcss.com) and
[`@lynstack/class-recipe`](https://lynstack.github.io/recipe/class-recipe/).

## Docs

The docs are at **[lynstack.github.io/gom](https://lynstack.github.io/gom/)**,
with each example running above its own code, in each theme, light and
dark. The same pages are in this repository, from the
[docs index](docs/README.md):

- [Introduction](docs/start/introduction.md) and
  [Installation](docs/start/installation.md), to start.
- Guides: [Theming](docs/guides/theming.md),
  [Dark mode](docs/guides/dark-mode.md), [Forms](docs/guides/forms.md),
  [Styling](docs/guides/styling.md), [Icons](docs/guides/icons.md),
  [Accessibility](docs/guides/accessibility.md),
  [Browser support](docs/guides/browser-support.md),
  [Server-side rendering](docs/guides/server-rendering.md) and
  [Patterns](docs/guides/patterns.md).
- [Design principles](docs/foundations/design-principles.md), with the
  pages beside it, for the design language.
- [Architecture](docs/architecture.md), for how it is put together.

To run the site on your machine, at `http://localhost:4318`:

```sh
pnpm install
pnpm site
```

## Packages

| Package               | Holds                                                          |
| --------------------- | -------------------------------------------------------------- |
| `@lynstack/gom-react` | The components for React. The one package your app installs.   |
| `@lynstack/gom-core`  | What no framework owns: the tokens, the themes and the recipes |

The packages share one version and follow semantic versioning. Before
1.0.0 a minor version may change the API. What changed in each version
is in the `CHANGELOG.md` of each package, which ships in its tarball,
and in the [GitHub releases](https://github.com/lynstack/gom/releases).

## Contributing

Bug reports, fixes and ideas are welcome: read
[CONTRIBUTING.md](CONTRIBUTING.md). Report a vulnerability privately, as
[SECURITY.md](SECURITY.md) says.

## The name

_Gốm_ is Vietnamese for ceramics: clay shaped by hand, glazed, and fired
until it holds. Take the diacritics off and you have _gom_, to gather.
Each control is shaped once, and all of them are gathered in one place.
A package name carries no diacritics, which is why you install `gom`.

The mark is a jar with its lid, in four pieces that stack as the library
does: tokens, themes, recipes, components.

## License

[MIT](LICENSE)
