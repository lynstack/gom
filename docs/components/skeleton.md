# Skeleton

A skeleton is a placeholder for content that is loading: a line of
text, a control, a badge, an image. It has the size of the content that
replaces it, so nothing shifts when the content arrives. It is
decorative: it is not interactive, and it is hidden from screen
readers.

<Import of="skeleton">

```tsx
import { Skeleton } from "@lynstack/gom-react/skeleton";
```

</Import>

<Views>

<Guide>

<Example name="skeleton/of-a-note">

```tsx
import type { ReactNode } from "react";
import { Skeleton } from "@lynstack/gom-react/skeleton";

/** A heading and three lines that are loading: each skeleton is as tall as the line it replaces. The heading is a paragraph until its text arrives, because a heading with no text is an empty heading to a screen reader. */
function SkeletonOfANote(): ReactNode {
  return (
    <article aria-busy="true" className="flex w-full max-w-md flex-col gap-2">
      <p className="sr-only">Loading the note…</p>
      <p className="text-xl font-semibold">
        <Skeleton className="w-1/2" />
      </p>
      <p className="text-sm">
        <Skeleton />
        <Skeleton />
        <Skeleton className="w-2/3" />
      </p>
    </article>
  );
}

export { SkeletonOfANote };
```

</Example>

## Usage

```tsx
import { Skeleton } from "@lynstack/gom-react/skeleton";

<Skeleton className="w-2/3" />;
<Skeleton className="w-24" shape="box" size="md" />;
<Skeleton className="size-10" shape="pill" />;
```

- Render skeletons in the layout of the loaded content: the page's own
  header, card and rows are rendered as they are, and only what is not
  known yet is a skeleton.
- Show what is already known instead of replacing it: a title from the
  URL, a label, the name of a section.
- A line takes its height from the text around it, so you set only its
  width. A box and a pill take their size from your classes, or the
  height of a control from `size`.
- A skeleton is hidden from screen readers. Say what is loading in
  text, inside the region that is loading, and mark that region
  `aria-busy="true"` until its content is there.
- A heading whose text has not loaded is not a heading yet: put its
  skeleton in a `<p>` with the heading's text size. A heading that
  contains only a skeleton is an empty heading to a screen reader.

### When to use

- For content that loads in place and whose layout you know: the lines
  of a note, the rows of a list, the buttons of a toolbar.

### When not to use

- For work that a click started, or a status that is pending, use a
  [Spinner](spinner.md) next to its text.
- For a list that has loaded and is empty. Say so in text.
- For a whole page that failed or found nothing, use a
  [StatusScreen](status-screen.md).
- For what the page already knows, such as its heading or the labels of
  a form.

### Do and don't

<Rules>

<Do example="skeleton/of-a-list">

**Do** keep the layout of the content that is loading: the same rows,
each skeleton the size of what it replaces.

</Do>

<Dont example="skeleton/of-what-is-known">

**Don't** render a skeleton for what the page already knows, such as
its heading or the labels of a form.

</Dont>

</Rules>

## Examples

### Shapes

The `shape` prop sets what the skeleton is a placeholder for.

| Shape  | Placeholder for                 | Its size                                                              |
| ------ | ------------------------------- | --------------------------------------------------------------------- |
| `line` | A line of text                  | As tall as the line height of the surrounding text. You set its width |
| `box`  | A control, an image, a block    | The height of a control from `size`, or your own                      |
| `pill` | A badge, a chip, anything round | As a box, with fully rounded ends                                     |

### Lines of text

A line is as tall as the line height of the text it is in, whatever the
font size, and renders a bar in the middle of that line. So three
loading lines take the space of three lines of text, and the paragraph
does not shift when its text arrives. Make the last line of a paragraph
shorter.

### A control

A box with a `size` is as tall as a control of that size, with a mouse
and on touch screens, and has its corner radius. You set its width.
Without a size, which is `size="none"` and the default, you set its
height too.

<Example name="skeleton/of-a-toolbar">

```tsx
import type { ReactNode } from "react";
import { Skeleton } from "@lynstack/gom-react/skeleton";

/** A toolbar whose buttons are not known yet: each box is as tall as the button that replaces it, with a mouse and on touch screens. */
function SkeletonOfAToolbar(): ReactNode {
  return (
    <div aria-busy="true" className="flex items-center gap-2">
      <span className="sr-only">Loading the toolbar…</span>
      <Skeleton className="w-24" shape="box" size="sm" />
      <Skeleton className="w-8" shape="box" size="sm" />
      <Skeleton className="w-8" shape="box" size="sm" />
    </div>
  );
}

export { SkeletonOfAToolbar };
```

</Example>

### A list

Each row keeps its layout: a round image, two lines, a button.

<Example name="skeleton/of-a-list">

```tsx
import type { ReactNode } from "react";
import { Skeleton } from "@lynstack/gom-react/skeleton";

/** The placeholders of the two lines of a row: its name, and its description. */
function words(): ReactNode {
  return (
    <div className="min-w-0 flex-1 text-sm">
      <Skeleton className="w-1/2" />
      <Skeleton className="w-3/4" />
    </div>
  );
}

/** One row that is loading: a round image, two lines, a button. */
function row(name: string): ReactNode {
  return (
    <li className="flex items-center gap-3" key={name}>
      <Skeleton className="size-10 shrink-0" shape="pill" />
      {words()}
      <Skeleton className="w-20 shrink-0" shape="box" size="sm" />
    </li>
  );
}

/** Three rows of a list that is loading, in the layout of the rows that replace them. */
function SkeletonOfAList(): ReactNode {
  return (
    <ul aria-busy="true" className="flex w-full max-w-md flex-col gap-4">
      <li className="sr-only">Loading the devices…</li>
      {["first", "second", "third"].map((name: string): ReactNode => row(name))}
    </ul>
  );
}

export { SkeletonOfAList };
```

</Example>

## Props

<Props of="SkeletonProps">

| Prop        | Type                             | Default  | Description                                                                                                                                                                                                                                                        |
| ----------- | -------------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `shape`     | `"line" \| "box" \| "pill"`      | `"line"` | What it is a placeholder for: `line` for a line of text, as tall as the line height of the surrounding text; `box` for a control, an image or a block; `pill` for a badge, a chip or anything round.                                                               |
| `size`      | `"none" \| "sm" \| "md" \| "lg"` | `"none"` | For a box or a pill, the size of the control it is a placeholder for: a minimum height of 32, 40 or 48 px, at least 44 px on touch screens (`pointer: coarse`), with that control's corner radius. With `none`, `className` sets the height. A line takes no size. |
| `className` | `string`                         | —        | Its width, and the height of a box or a pill with no `size`: `w-2/3`, `h-40`, `size-10`. A line with no width fills its container. Also a margin, or a position in a row or a grid.                                                                                |
| `id`        | `string`                         | —        | The `id` of the `<span>`. When omitted, it has none.                                                                                                                                                                                                               |
| `ref`       | `Ref<HTMLSpanElement>`           | —        | A ref to the `<span>`, to measure it or to find it.                                                                                                                                                                                                                |
| `data-*`    | `boolean \| number \| string`    | —        | Any `data-*` attribute, such as `data-testid`. It is set on the component's root element (for an overlay, the element that holds its content), and never replaces an attribute the component sets itself.                                                          |

</Props>

`SkeletonProps` is `SkeletonBaseProps`, every prop above, combined with
`SkeletonSizeProps`, the rule that a control `size` is passed to a box
or a pill only: a `size` on a line fails to compile. Both types are
exported: a component of yours that wraps a skeleton takes
`SkeletonProps` and spreads them whole, and one that sets the shape
itself takes `SkeletonBaseProps`.

`skeletonRecipe` takes `shape`, `size` and `className` and returns the
classes of a skeleton, to style another element as one.

## Keyboard interactions

| Key            | Action                                   |
| -------------- | ---------------------------------------- |
| <kbd>Tab</kbd> | Skips the skeleton. It is not focusable. |

## Accessibility

A skeleton is decorative, so the accessibility (a11y) of a loading
region is yours to provide.

- **Role and name.** A skeleton is an empty `<span>` with
  `aria-hidden="true"`. It has no role and no accessible name: a gray
  bar carries no information.
- **Loading state.** Say what is loading in text that a screen reader
  reads inside the region that is loading (visually hidden text is
  enough), and mark that region `aria-busy="true"` until its content is
  there. `aria-busy` tells assistive technology that the region is
  being updated.
- **What is announced.** Nothing, when the skeleton appears or when the
  content replaces it: the content is read where it stands. Where the
  user waits for it, as after a search,
  [announce](../foundations/states.md#announcing-a-change) that it has
  loaded.
- **Reduced motion.** With `prefers-reduced-motion` it does not pulse.
- **Forced colors.** Forced-colors mode removes background fills, so
  the 1 px border of a box and of a pill renders its shape, and the bar
  of a line is filled in the system text color.
- **Pattern.** No pattern of the
  [ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/patterns/)
  applies to a placeholder.
- **Testing.** Tested in Chromium, WebKit and Firefox with Playwright and axe: a skeleton
  is absent from the accessibility tree, <kbd>Tab</kbd> skips it, it
  does not pulse with reduced motion, and every state passes axe in
  both themes and both color schemes. Not tested with a screen reader:
  how each one reads a region marked `aria-busy` is not verified.

[Accessibility](../guides/accessibility.md) says what is tested across
every component, and what is not.

### Limitations

- **One element per skeleton.** There is no prop for several lines:
  write each line, and make the last one shorter.
- **No wrapper mode.** A skeleton does not wrap its content and take
  its size: it has no children.
- **No shimmer.** A skeleton pulses its opacity. It has no gradient
  that sweeps across it.
- **No image placeholder.** A blurred or colored preview of an image is
  your app's own.
- **No built-in loading text.** The text that says what is loading and
  the `aria-busy` attribute are yours to add.

</Guide>

<Spec>

## Spec

This reference is for contributors who change the component: its
structure, and every value it is rendered with.

### Form

[Props](../architecture.md#props-or-parts): a skeleton is one element.
The recipe is `@lynstack/gom-core/skeleton`, and the component
`@lynstack/gom-react/skeleton`.

### Parts

One element, a `<span>` rendered as a block, with no part, so that it
may be placed in a heading or a paragraph. A line is as tall as the
line height of its text, and is clipped to its bar (`clip-path`), so
that it takes the space of the line and shows less of it.

### Colors

| What                           | Value                                           |
| ------------------------------ | ----------------------------------------------- |
| The fill                       | `accent`                                        |
| The border of a box and a pill | 1 px, transparent, for forced-colors mode alone |
| A line in forced-colors mode   | Filled in `CanvasText`, the system text color   |

- `accent` is an existing token, so no new tint is measured. Against
  the surface it is rendered on it has, measured with the core's color
  module:

  | Theme and color scheme | On the page | On a card |
  | ---------------------- | ----------- | --------- |
  | teal, light            | 1.21:1      | 1.32:1    |
  | teal, dark             | 1.96:1      | 1.72:1    |
  | jade, light            | 1.18:1      | 1.26:1    |
  | jade, dark             | 1.83:1      | 1.62:1    |
  | violet, light          | 1.18:1      | 1.24:1    |
  | violet, dark           | 1.66:1      | 1.55:1    |

- `muted`, the other candidate, has 1.07:1 to 1.09:1 on the page in light
  mode, which is too faint to be seen as a shape.
- A skeleton carries no information and is not a control, so no
  contrast is required of it: it must only be visible.
- A border around a line would be clipped with it, so in forced-colors
  mode a line
  [names a system color](../foundations/color.md#contrast) for its fill.
- A moving gradient is not used: what may animate is a transform or an
  opacity ([Motion](../foundations/motion.md#what-may-change)), and a
  gradient that moves is neither.

### Size

| Shape                        | Height                                                                            | Corner                         |
| ---------------------------- | --------------------------------------------------------------------------------- | ------------------------------ |
| `line`                       | The line height of the surrounding text. Its bar is 60% of that, in the middle    | 8 px                           |
| `box`, of `sm`, `md` or `lg` | At least 32, 40 or 48 px, and at least 44 px on touch screens (`pointer: coarse`) | 10, 12 or 14 px, the control's |
| `box`, of `none`             | The app's                                                                         | 12 px                          |
| `pill`                       | As a box                                                                          | A pill                         |

- A line fills the width of its container, and the app narrows it with
  `className`. Text of 14 px on a 20 px line gives a bar of 12 px with
  8 px between two; a heading of 20 px on a 28 px line, a bar of
  16.8 px.
- A box and a pill have no width of their own: the app sets it.
- `size` is `none` by default, so that the size of a placeholder of no
  control has a name, as every default has.
- The type forbids a control size on a line: a line has the height of
  its text.

### Motion

| What      | Duration                                                                                            |
| --------- | --------------------------------------------------------------------------------------------------- |
| One pulse | 2 s: its opacity goes from 1 to 0.5 and back, eased both ways, for as long as the skeleton is shown |

- It animates `opacity` alone ([Motion](../foundations/motion.md#what-may-change)).
- The skeletons of a page that appear together pulse together.
- It is far below three flashes a second, the limit of WCAG 2.3.1.
- With `prefers-reduced-motion` the stylesheet's rule ends the
  animation at once, and the skeleton stays at full opacity.

### States

A skeleton has one state. It is not a control, so hovered, focused,
pressed, selected, loading (`busy`), disabled and invalid do not apply.

### Text

None. The text that says what is loading is the app's own, and is
placed in the region of the page that is loading.

### Cases

Each [case](../development.md#what-checks-a-components-styles) is
rendered in both themes and both color schemes:

- the examples of this page: `skeleton/of-a-note`,
  `skeleton/of-a-toolbar`, `skeleton/of-a-list`, and
  `skeleton/of-what-is-known`, which shows what not to do;
- one for each shape: `skeleton/line`, `skeleton/box`, `skeleton/pill`;
- one for each size of a box: `skeleton/box-sm` to `skeleton/box-lg`,
  whose box the browser test measures with a fine pointer and on touch
  screens;
- `skeleton/lines-of-each-size`: a line in text of 12, 14, 16 and
  20 px, each as tall as a line of that text next to it;
- `skeleton/on-a-card`, on the other surface it is rendered on.

Every case is also rendered at 320 px, as the cases of every component
are.

The contract test (`apps/site/browser/skeleton.test.ts`) asserts that a
line is as tall as a line of text next to it, that it pulses, that it
is static with reduced motion, and that it is absent from the
accessibility tree.

</Spec>

</Views>
