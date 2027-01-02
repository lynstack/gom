# Breadcrumb

A breadcrumb shows where a page is: a link to each page above it, in one
row. Use it in an app or a site whose pages are more than two levels
deep.

<Import of="breadcrumb">

```tsx
import { Breadcrumb } from "@lynstack/gom-react/breadcrumb";
```

</Import>

<Views>

<Guide>

<Example name="breadcrumb/deep">

```tsx
import { Breadcrumb } from "@lynstack/gom-react/breadcrumb";
import type { ReactNode } from "react";

const ABOVE = [
  { href: "#shop", label: "Shop" },
  { href: "#kitchen", label: "Kitchen" },
  { href: "#ceramics", label: "Ceramics" },
  { href: "#bowls", label: "Bowls and plates" },
  { href: "#celadon", label: "Celadon glaze" },
];

/** Five pages above: those in the middle are in a menu. */
function BreadcrumbDeep(): ReactNode {
  return (
    <Breadcrumb
      currentLabel="Hand-painted rice bowl"
      items={ABOVE}
      label="Product breadcrumb"
      moreLabel="More pages"
    />
  );
}

export { BreadcrumbDeep };
```

</Example>

## Anatomy

A breadcrumb has six parts. You write one component, and it renders them
all.

<Anatomy of="breadcrumb" example="breadcrumb/a-page">

| Part        | From           | Element | Description                                                  |
| ----------- | -------------- | ------- | ------------------------------------------------------------ |
| `root`      | `<Breadcrumb>` | `nav`   | As wide as its container, whose width decides what it shows. |
| `list`      |                | `ol`    | The row.                                                     |
| `item`      |                | `li`    | One page, or the button that shows the pages left out.       |
| `separator` |                | `span`  | A chevron, before every item but the first.                  |
| `link`      | `items`        | `a`     | A page above.                                                |
| `current`   | `currentLabel` | `span`  | The current page. It is text, not a link.                    |

```tsx
<Breadcrumb
  label="…"
  moreLabel="…"
  items={[
    { label: "…", href: "…" },
    { label: "…", href: "…" },
  ]}
  currentLabel="…"
/>
```

</Anatomy>

## Usage

```tsx
"use client";

import { Breadcrumb } from "@lynstack/gom-react/breadcrumb";
import { useRouter } from "next/navigation";

function OrderPath({ order }: { order: { id: string; name: string } }) {
  const router = useRouter();
  return (
    <Breadcrumb
      label="Breadcrumb"
      moreLabel="More pages"
      items={[
        { label: "Shop", href: "/shop" },
        { label: "Orders", href: "/shop/orders" },
      ]}
      currentLabel={order.name}
      onFollow={router.push}
    />
  );
}
```

- `items` are the pages above the current one, from the top down. Do not
  put the current page among them: pass it as `currentLabel`.
- Use the title of each page as its label.
- Show the same path to a page however the user came to it. It says where
  the page is, not where the user has been.
- It is always one row. Where the pages do not fit, those in the middle
  are in a menu, and a long name is cut with an ellipsis.
- `onFollow` hands a plain press to the router of your app. Without it,
  the browser loads the page. From a Server Component, leave it out.

### When to use

- Above the title of a page that is three levels deep or more: a product
  in a category, a file in folders, a setting in a section.

### When not to use

- For pages one level deep, a [Sidebar](sidebar.md) or
  [Tabs](tabs.md) already say where the user is.
- For the steps of a task, use a stepper of your own.
- To go back only, use a link to the page above.

### Do and don't

<Rules>

<Do example="breadcrumb/over-a-title">

**Do** leave `currentLabel` out when the title of the page is right under
the row.

</Do>

<Dont example="breadcrumb/as-steps">

**Don't** use it for the steps of a task. It does not say which steps are
left.

</Dont>

</Rules>

## Examples

### Few pages

Up to three pages above all show, when there is room.

<Example name="breadcrumb/a-page">

```tsx
import { Breadcrumb } from "@lynstack/gom-react/breadcrumb";
import type { ReactNode } from "react";

const ABOVE = [
  { href: "#shop", label: "Shop" },
  { href: "#orders", label: "Orders" },
];

/** The pages above an order, each a link, and the order itself. */
function BreadcrumbAPage(): ReactNode {
  return (
    <Breadcrumb
      currentLabel="Order 1024"
      items={ABOVE}
      label="Breadcrumb"
      moreLabel="More pages"
    />
  );
}

export { BreadcrumbAPage };
```

</Example>

### Many pages

With four pages above or more, the first and the last show, and the
others are in a menu, as in the first example of this page.

### In a narrow container

In a container narrower than 480 px only the page just above and the
current one show. The others are in the menu, at the start. It follows
the container and not the screen, so it is right in a card too.

<Example name="breadcrumb/in-a-card">

```tsx
import { Breadcrumb } from "@lynstack/gom-react/breadcrumb";
import type { ReactNode } from "react";

const ABOVE = [
  { href: "#shop", label: "Shop" },
  { href: "#kitchen", label: "Kitchen" },
  { href: "#ceramics", label: "Ceramics" },
];

/** In a narrow place, the page just above and the current one show, and the others are in the menu. */
function BreadcrumbInACard(): ReactNode {
  return (
    <div className="w-full max-w-72 rounded-2xl border border-border px-4 py-2">
      <Breadcrumb
        currentLabel="Hand-painted rice bowl"
        items={ABOVE}
        label="Breadcrumb in a card"
        moreLabel="More pages"
      />
    </div>
  );
}

export { BreadcrumbInACard };
```

</Example>

## Props

<Props of="BreadcrumbProps">

| Prop           | Type                          | Default  | Description                                                                                                                                                                                               |
| -------------- | ----------------------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `label`        | `string`                      | Required | The accessible name of the navigation, which is not visible: "Breadcrumb", or what your language calls it.                                                                                                |
| `items`        | `readonly BreadcrumbItem[]`   | Required | The pages above the current one, from the top down. Each is a link. Where they do not fit, those in the middle are in a menu.                                                                             |
| `currentLabel` | `string`                      | —        | The name of the current page, at the end of the row. It is text, not a link, and is exposed as `aria-current="page"`. Leave it out where the title of the page stands right under the row.                |
| `moreLabel`    | `string`                      | Required | The accessible name of the button that shows the pages left out: "More pages". It is also its tooltip.                                                                                                    |
| `onFollow`     | `(href: string) => void`      | —        | Called with the `href` of a link in place of loading the page, for the router of your app. A press with Ctrl, Cmd, Shift or Alt stays the browser's.                                                      |
| `className`    | `string`                      | —        | Classes for layout only, on the root element: margin, grid placement.                                                                                                                                     |
| `id`           | `string`                      | —        | The `id` of the root element, the `<nav>`. When omitted, it has none.                                                                                                                                     |
| `ref`          | `Ref<HTMLElement>`            | —        | A ref to the root element, the `<nav>`.                                                                                                                                                                   |
| `data-*`       | `boolean \| number \| string` | —        | Any `data-*` attribute, such as `data-testid`. It is set on the component's root element (for an overlay, the element that holds its content), and never replaces an attribute the component sets itself. |

</Props>

Each of `items` is a `BreadcrumbItem`:

<Props of="BreadcrumbItem">

| Prop    | Type     | Default  | Description                                                                             |
| ------- | -------- | -------- | --------------------------------------------------------------------------------------- |
| `label` | `string` | Required | The name of the page, as its own title says it. It is cut with an ellipsis past 224 px. |
| `href`  | `string` | Required | The address of the page.                                                                |

</Props>

`breadcrumbRecipe`, exported beside the component, takes `place`, `lead`
and `classNames`, and returns the class names of each part, for one item
of the row.

## Keyboard interactions

| Key              | Action                                                     |
| ---------------- | ---------------------------------------------------------- |
| <kbd>Tab</kbd>   | Moves focus to the next link, or to the button of the menu |
| <kbd>Enter</kbd> | Follows the link, or opens the menu                        |
| <kbd>Space</kbd> | On the button, opens the menu                              |

In the menu, the keys are those of a [Menu](menu.md#keyboard-interactions).

## Accessibility

Accessibility (a11y) of the breadcrumb:

- **Role and name.** It is a `<nav>` named by `label`, with the pages in
  an ordered list, as the
  [APG Breadcrumb pattern](https://www.w3.org/WAI/ARIA/apg/patterns/breadcrumb/)
  asks. The current page has `aria-current="page"`.
- **Separators** are hidden from screen readers.
- **Pages left out.** They are real links in a [Menu](menu.md), whose
  button is named by `moreLabel`.
- **Target size.** A link is 32 px tall, and 44 px on touch screens
  (`pointer: coarse`).

Automated tests cover the roles and names, what shows at each width, the
menu, the router, the target sizes and axe on every state. Not tested
with a screen reader.

[Accessibility](../guides/accessibility.md) says what is tested across
every component, and what is not.

### Limitations

- A name that is cut shows in full nowhere in the row. Keep the titles of
  your pages short.
- An item has no icon, and the separator cannot be changed.
- It writes no structured data for search engines: add the JSON-LD of a
  `BreadcrumbList` in your page.
- There is no right-to-left support.

</Guide>

<Spec>

## Spec

This section is for contributors who change the component: what it is
made of, and each value it renders with.

### Form

[Props](../architecture.md#props-or-parts): the app passes a path, and
what shows of it depends on the width. The recipe is
`@lynstack/gom-core/breadcrumb`, and the component
`@lynstack/gom-react/breadcrumb`. Ark UI has no breadcrumb.

Both forms of the row, wide and narrow, are on the page, and a container
query shows one. So a server renders the right one, and nothing moves
when JavaScript loads.

### What shows

| Pages above | 480 px or wider                            | Narrower                        |
| ----------- | ------------------------------------------ | ------------------------------- |
| None        | The current page                           | The same                        |
| 1           | It, then the current page                  | The same                        |
| 2 or 3      | All, then the current page                 | The menu, the last, the current |
| 4 or more   | The first, the menu, the last, the current | The menu, the last, the current |

### Measures

| What                           | Value                                                      |
| ------------------------------ | ---------------------------------------------------------- |
| A link, the button of the menu | 32 px tall, and 44 px on touch screens                     |
| Text                           | 14 px on a 20 px line, and weight 500 for the current page |
| Padding of a link              | 8 px at each side                                          |
| Corner of a link               | 10 px                                                      |
| Separator                      | 14 px                                                      |
| A page above                   | 224 px wide at most                                        |
| The page just above            | Half of the row at most                                    |

- The first item starts 8 px before the row, so that its text is in line
  with what stands above and below.
- The current page is cut first. The page just above gives way only once
  the current one has no more to give.

### Colors

|              | Background | Text                |
| ------------ | ---------- | ------------------- |
| Link         | None       | `muted-foreground`  |
| Hovered      | `accent`   | `accent-foreground` |
| Current page | None       | `foreground`        |
| Separator    | None       | `muted-foreground`  |

### States

Of the [states](../foundations/states.md), those that apply: hovered and
focused. The focus ring is inside the link, where the row cannot cut it.

### Text

Every name is a prop.

### Cases

Each [case](../development.md#what-checks-a-components-styles) is
rendered in every theme and both color schemes. The examples of this
page have their text in English, and every other case in
[Vietnamese](../foundations/language.md#vietnamese):

- the examples of this page: `breadcrumb/deep`, `breadcrumb/a-page`,
  `breadcrumb/in-a-card`, `breadcrumb/over-a-title`, and
  `breadcrumb/as-steps`, what not to do;
- `breadcrumb/five-above`, `breadcrumb/three-above`,
  `breadcrumb/one-above` and `breadcrumb/none-above`;
- `breadcrumb/no-current`, with no current page;
- `breadcrumb/long-names`, whose names are cut;
- `breadcrumb/stacked-accents`, with Ấ, Ễ, Ỗ and Ự.

</Spec>

</Views>
