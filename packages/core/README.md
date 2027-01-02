# @lynstack/gom-core

**The framework-free core of Gốm: the design tokens, the themes and the
class recipes.** A recipe is a function from a component's variants to
its Tailwind class names, so it styles any element, in any framework, on
a server too.

```ts
import { buttonRecipe } from "@lynstack/gom-core/button";

buttonRecipe({ variant: "primary", size: "lg" }); // The classes of a main action.
```

A React app installs
[`@lynstack/gom-react`](https://www.npmjs.com/package/@lynstack/gom-react)
instead, which holds the components and re-exports everything here.

**[Read the documentation](https://lynstack.github.io/gom/)**

## What you get

- **Recipes, not components.** Put the classes on your own elements, or
  on the parts of a headless library.
- **Themes that are measured.** `teal`, `jade` and `violet`, in
  shadcn/ui's tokens and in OKLCH. Every color is inside the sRGB gamut,
  and every pair the recipes use meets its WCAG contrast, checked by a
  test.
- **No conflicts to resolve.** Each CSS property of an element is set in
  one place, so the classes need no tailwind-merge.
- **Your Tailwind writes the styles.** The stylesheet defines the tokens
  and names the library's files: your build writes each utility once.

## Install

```sh
pnpm add @lynstack/gom-core
```

Requirements:

- Tailwind CSS 4.3.5 or later, set up with its plugin for your bundler.
  The package ships no compiled CSS.
- A bundler or a runtime that reads ES modules. There is no CommonJS
  build.
- TypeScript 5.9 or later, if you use it, with `moduleResolution` set to
  `bundler`, `node16` or `nodenext`.

## Set up

Your stylesheet imports the library's and one theme, after Tailwind,
which then writes the classes of every recipe:

```css
@import "tailwindcss";
@import "@lynstack/gom-core/styles.css";
@import "@lynstack/gom-core/themes/teal.css";
```

The stylesheet also changes a few things for your whole app, such as the
radius scale and what `dark:` follows:
[What the stylesheet sets](https://lynstack.github.io/gom/teal/docs/start/installation#what-the-stylesheet-sets).
Dark mode is a `dark` class on `<html>`.

## Entries

One entry point for each recipe and each utility, and no root entry.

<!-- entries of="@lynstack/gom-core" -->

| Entry                                  | Holds                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| -------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `@lynstack/gom-core/accordion`         | `accordionRecipe`                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `@lynstack/gom-core/announce`          | `announce`, `mountAnnouncer`                                                                                                                                                                                                                                                                                                                                                                                                             |
| `@lynstack/gom-core/avatar`            | `avatarRecipe`                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `@lynstack/gom-core/avatar-group`      | `avatarGroupRecipe`                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `@lynstack/gom-core/badge`             | `badgeRecipe`                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `@lynstack/gom-core/banner`            | `bannerRecipe`                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `@lynstack/gom-core/breadcrumb`        | `breadcrumbRecipe`                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `@lynstack/gom-core/button`            | `buttonRecipe`                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `@lynstack/gom-core/card`              | `cardRecipe`                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `@lynstack/gom-core/checkbox`          | `checkboxGroupRecipe`, `checkboxRecipe`                                                                                                                                                                                                                                                                                                                                                                                                  |
| `@lynstack/gom-core/clipboard`         | `copyText`                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `@lynstack/gom-core/color`             | `alphaOf`, `contrast`, `inSrgbGamut`, `isColor`, `over`, `sameColor`                                                                                                                                                                                                                                                                                                                                                                     |
| `@lynstack/gom-core/combobox`          | `comboboxRecipe`                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `@lynstack/gom-core/command-palette`   | `commandPaletteRecipe`                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `@lynstack/gom-core/copy-button`       | `copyButtonRecipe`                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `@lynstack/gom-core/data-table`        | `changeQuery`, `countSelected`, `dataTableRecipe`, `FILLER`, `firstRowOf`, `fittedWidth`, `idsBetween`, `isHidden`, `MEASURES`, `NOTHING_SELECTED`, `pinRoomIn`, `pinsOf`, `placeColumns`, `queryRows`, `ROOMY`, `sameMatch`, `selectedIn`, `selectedRows`, `selectionUnder`, `selectMatching`, `selectRows`, `startResize`, `sumOf`, `watchSides`, `widthOf`, `widthProperty`, `widthsOnPage`, `widthWithin`, `withPageSize`, `withPin` |
| `@lynstack/gom-core/dialog`            | `dialogRecipe`                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `@lynstack/gom-core/file-drop`         | `takeDroppedFiles`, `tellFiles`                                                                                                                                                                                                                                                                                                                                                                                                          |
| `@lynstack/gom-core/file-upload`       | `fileUploadRecipe`                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `@lynstack/gom-core/focus`             | `takeLostFocus`                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `@lynstack/gom-core/icon-button`       | `iconButtonRecipe`                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `@lynstack/gom-core/kbd`               | `kbdGroupRecipe`, `kbdRecipe`                                                                                                                                                                                                                                                                                                                                                                                                            |
| `@lynstack/gom-core/menu`              | `menuRecipe`                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `@lynstack/gom-core/number-field`      | `isAtEnd`, `numberFieldRecipe`, `plainNumber`, `readNumber`, `repeatPress`, `stepNumber`, `writeNumber`                                                                                                                                                                                                                                                                                                                                  |
| `@lynstack/gom-core/pagination`        | `pageSlots`, `pageWithin`, `paginationRecipe`                                                                                                                                                                                                                                                                                                                                                                                            |
| `@lynstack/gom-core/password-field`    | `passwordFieldRecipe`                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `@lynstack/gom-core/popover`           | `popoverRecipe`                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `@lynstack/gom-core/progress-bar`      | `progressBarRecipe`                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `@lynstack/gom-core/qr-code`           | `qrCodeRecipe`                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `@lynstack/gom-core/radio-group`       | `radioGroupRecipe`                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `@lynstack/gom-core/roving-focus`      | `roveFocus`                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `@lynstack/gom-core/scroll`            | `scrollsUnreached`, `tabStopsOf`                                                                                                                                                                                                                                                                                                                                                                                                         |
| `@lynstack/gom-core/search-field`      | `searchFieldRecipe`                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `@lynstack/gom-core/segmented-control` | `segmentedControlRecipe`                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `@lynstack/gom-core/select`            | `selectRecipe`                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `@lynstack/gom-core/sheet`             | `sheetRecipe`                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `@lynstack/gom-core/sidebar`           | `sidebarRecipe`                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `@lynstack/gom-core/skeleton`          | `skeletonRecipe`                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `@lynstack/gom-core/slider`            | `sliderRecipe`                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `@lynstack/gom-core/spinner`           | `spinnerRecipe`                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `@lynstack/gom-core/split-button`      | `splitButtonRecipe`                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `@lynstack/gom-core/status-screen`     | `statusScreenRecipe`                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `@lynstack/gom-core/switch`            | `switchRecipe`                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `@lynstack/gom-core/table`             | `tableRecipe`                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `@lynstack/gom-core/tabs`              | `tabsRecipe`                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `@lynstack/gom-core/text-field`        | `textFieldRecipe`                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `@lynstack/gom-core/text-match`        | `answerOf`, `partsOf`, `placeOf`, `searched`, `withoutMarks`, `wordsOf`                                                                                                                                                                                                                                                                                                                                                                  |
| `@lynstack/gom-core/textarea`          | `textareaRecipe`                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `@lynstack/gom-core/toast`             | `toastRecipe`                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `@lynstack/gom-core/toggle-button`     | `toggleButtonRecipe`                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `@lynstack/gom-core/toolbar`           | `toolbarRecipe`                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `@lynstack/gom-core/tooltip`           | `tooltipRecipe`                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `@lynstack/gom-core/styles.css`        | The stylesheet                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `@lynstack/gom-core/themes/jade.css`   | The theme `jade`: an app imports one                                                                                                                                                                                                                                                                                                                                                                                                     |
| `@lynstack/gom-core/themes/teal.css`   | The theme `teal`: an app imports one                                                                                                                                                                                                                                                                                                                                                                                                     |
| `@lynstack/gom-core/themes/violet.css` | The theme `violet`: an app imports one                                                                                                                                                                                                                                                                                                                                                                                                   |

<!-- /entries -->

The color math reads colors as the tokens write them:

```ts
import { contrast, over } from "@lynstack/gom-core/color";

// The brand color on its own 12% tint over the card, as text.
const tint = over("oklch(0.486 0.088 175)", "oklch(0.997 0.005 95)", 0.12);
contrast("oklch(0.486 0.088 175)", tint); // about 5.1
```

## Learn more

- [Styling](https://lynstack.github.io/gom/teal/docs/guides/styling): how to use a recipe on your own
  element.
- [Theming](https://lynstack.github.io/gom/teal/docs/guides/theming): the variables of a theme, and how to
  write and check your own.
- [Changelog](https://github.com/lynstack/gom/releases), also in this
  package's `CHANGELOG.md`.
- [Source and issues](https://github.com/lynstack/gom).

## License

[MIT](https://github.com/lynstack/gom/blob/main/LICENSE)
