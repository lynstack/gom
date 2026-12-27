# Avatar

An avatar represents a person or a device: an image, or initials as a
fallback while the image loads and when there is none. Its ring can
take one of five colors, which distinguish one avatar from another. It
is decorative: the name it represents is written next to it.

<Import of="avatar">

```tsx
import { Avatar } from "@lynstack/gom-react/avatar";
```

</Import>

<Views>

<Guide>

<Example name="avatar/beside-a-name">

```tsx
import { Avatar } from "@lynstack/gom-react/avatar";
import type { ReactNode } from "react";

/** An avatar before the name it represents. The name is what a screen reader reads. */
function AvatarBesideAName(): ReactNode {
  return (
    <p className="flex items-center gap-2.5 text-sm font-medium">
      <Avatar identity={2} initials="LN" />
      Linh Nguyen
    </p>
  );
}

export { AvatarBesideAName };
```

</Example>

## Anatomy

An avatar has four parts, and you write one component, `<Avatar>`. The
avatar below has no image: with one, the image covers the initials.

<Anatomy of="avatar" example="avatar/with-mark">

| Part       | From       | Element | Description                                                                                   |
| ---------- | ---------- | ------- | --------------------------------------------------------------------------------------------- |
| `root`     | `<Avatar>` | `span`  | The circle, with its ring and its fill. It is hidden from screen readers.                     |
| `fallback` | `initials` | `span`  | The initials. They are hidden once the image has loaded.                                      |
| `image`    | `src`      | `img`   | The image, which fills the circle inside the ring. Rendered when you pass `src`.              |
| `mark`     | `mark`     | `span`  | The container of your own indicator, at the bottom end corner. Rendered when you pass `mark`. |

```tsx
<Avatar initials="…" src="…" identity={…} size="…" mark={…} />
```

</Anatomy>

## Usage

```tsx
import { Avatar } from "@lynstack/gom-react/avatar";

<p className="flex items-center gap-2.5">
  <Avatar identity={2} initials="LN" src="/people/linh.jpg" />
  Linh Nguyen
</p>;
```

- An avatar always has `initials`: one or two letters, which your app
  takes from the name by the rules of its language. They are shown
  while the image loads, when it fails to load, and when there is none.
- `src` is the URL of the image. The image replaces the initials once
  it has loaded, and never before.
- `identity` is the color of the ring, one of five. Give the same
  person or device the same one everywhere, from a key of your own,
  such as their id. When omitted, the ring is a plain border.
- Always pair an avatar with the name it represents: next to it, or in
  the label of the button that contains it. The avatar is hidden from
  screen readers.
- A stack of overlapping avatars is a row of your own: each avatar has
  a fill, so one that overlaps the end of another covers it.

### When to use

- Next to the name of a person or a device: in a row of a list, in a
  comment, in the button of an account menu.

### When not to use

- Without a name. Two letters and a color identify nobody.
- For a status, use a [Badge](badge.md). `identity` distinguishes, and
  has no meaning.
- For an icon of a category, such as a folder or a team, use your own
  icon.
- As a control. An avatar is not interactive: put it in a
  [Button](button.md) or an [IconButton](icon-button.md), which
  receives the click and focus.

### Do and don't

<Rules>

<Do example="avatar/beside-a-name">

**Do** write the name next to the avatar. The initials and the color
distinguish two people, and the name says who each one is.

</Do>

<Dont example="avatar/alone">

**Don't** use an avatar alone to identify someone. Two letters and a
color name nobody, and a screen reader reads nothing.

</Dont>

</Rules>

## Examples

### Identities

Five colors, `1` to `5`, which your app assigns from a key of its own,
so that a person keeps their color from one screen to the next. They
carry no meaning: none says good, bad or new.

<Example name="avatar/identities">

```tsx
import { Avatar } from "@lynstack/gom-react/avatar";
import type { ReactNode } from "react";

/** The five identities, each next to the name it distinguishes, and an avatar with none. */
function AvatarIdentities(): ReactNode {
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-3 text-sm">
      <li className="flex items-center gap-2.5">
        <Avatar identity={1} initials="A" />
        Ada
      </li>
      <li className="flex items-center gap-2.5">
        <Avatar identity={2} initials="B" />
        Binh
      </li>
      <li className="flex items-center gap-2.5">
        <Avatar identity={3} initials="C" />
        Chloe
      </li>
      <li className="flex items-center gap-2.5">
        <Avatar identity={4} initials="D" />
        Duc
      </li>
      <li className="flex items-center gap-2.5">
        <Avatar identity={5} initials="E" />
        Emre
      </li>
      <li className="flex items-center gap-2.5">
        <Avatar initials="G" />
        Guest
      </li>
    </ul>
  );
}

export { AvatarIdentities };
```

</Example>

### Sizes

The `size` prop takes a name, as in every component:

| `size` | Circle | Use it                                 |
| ------ | ------ | -------------------------------------- |
| `sm`   | 20 px  | In a stack, or in a line of small text |
| `md`   | 28 px  | Next to a line of text. The default    |
| `lg`   | 40 px  | In a row of a list                     |

At `sm` there is room for one letter.

<Example name="avatar/sizes">

```tsx
import { Avatar } from "@lynstack/gom-react/avatar";
import type { ReactNode } from "react";

/** The three sizes, each next to text of the size it is used with: one letter at 20 px, two above. */
function AvatarSizes(): ReactNode {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <p className="flex items-center gap-2 text-xs">
        <Avatar identity={4} initials="L" size="sm" />
        Linh is typing
      </p>
      <p className="flex items-center gap-2.5 text-sm font-medium">
        <Avatar identity={4} initials="LN" size="md" />
        Linh Nguyen
      </p>
      <p className="flex items-center gap-2.5 text-sm font-medium">
        <Avatar identity={4} initials="LN" size="lg" />
        Linh Nguyen
      </p>
    </div>
  );
}

export { AvatarSizes };
```

</Example>

### With an image

The initials are shown at once, and the image replaces them when it has
loaded. An image that fails to load leaves them in place.

<Example name="avatar/with-picture">

```tsx
import { Avatar } from "@lynstack/gom-react/avatar";
import type { ReactNode } from "react";

/** An inline image, so that the example needs no file. Your app passes the URL of its own. */
const PICTURE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 8 8'%3E%3Crect width='8' height='8' fill='%23cde'/%3E%3Ccircle cx='4' cy='3' r='1.5' fill='%23468'/%3E%3Cpath d='M1 8a3 2.5 0 0 1 6 0' fill='%23468'/%3E%3C/svg%3E";

/** A URL that holds no image, as when an image has been removed. */
const GONE = "data:image/png,";

/** An image replaces the initials once it has loaded, and one that fails to load leaves them in place. */
function AvatarWithPicture(): ReactNode {
  return (
    <div className="flex flex-wrap items-center gap-6 text-sm font-medium">
      <p className="flex items-center gap-2.5">
        <Avatar identity={1} initials="LN" size="lg" src={PICTURE} />
        Linh Nguyen
      </p>
      <p className="flex items-center gap-2.5">
        <Avatar identity={3} initials="TP" size="lg" src={GONE} />
        Tam Pham
      </p>
    </div>
  );
}

export { AvatarWithPicture };
```

</Example>

### With a mark

`mark` is a small indicator of your own at the bottom end corner of the
avatar: a dot for someone who is online, a bubble for someone who is
typing. It is hidden from screen readers, so the text next to the
avatar must say the same.

<Example name="avatar/with-mark">

```tsx
import type { ReactElement, ReactNode } from "react";
import { Avatar } from "@lynstack/gom-react/avatar";

/** A presence dot of your own, with a border in the color of the card behind it. */
function hereMark(): ReactElement {
  return (
    <span className="size-2.5 rounded-full border-2 border-card bg-primary" />
  );
}

/** The mark shows that someone is online, and the text next to the avatar says it too. */
function AvatarWithMark(): ReactNode {
  return (
    <p className="flex items-center gap-4 text-sm">
      <Avatar identity={5} initials="HV" mark={hereMark()} size="lg" />
      <span className="grid">
        <span className="font-medium">Hoa Vu</span>
        <span className="text-muted-foreground">Here now</span>
      </span>
    </p>
  );
}

export { AvatarWithMark };
```

</Example>

## Props

<Props of="AvatarProps">

| Prop        | Type                          | Default  | Description                                                                                                                                                                                               |
| ----------- | ----------------------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `initials`  | `string`                      | Required | One or two letters, shown as the fallback while the image loads, when it fails to load and when there is none. One letter at size `sm`.                                                                   |
| `src`       | `string`                      | —        | The URL of the image, which replaces the initials once it has loaded. When omitted, the initials stay.                                                                                                    |
| `identity`  | `AvatarIdentity`              | —        | The color of its ring, which distinguishes one person or device from another. When omitted, the ring is a plain border. There is no `none` value to pass: only `avatarRecipe` names it.                   |
| `size`      | `"sm" \| "md" \| "lg"`        | `"md"`   | Its width and height: 20 px for `sm`, 28 px for `md`, 40 px for `lg`.                                                                                                                                     |
| `mark`      | `Readonly<ReactElement>`      | —        | A small indicator of your own at its bottom end corner, such as a presence dot. It is hidden from screen readers with the avatar: say the same in the text next to it.                                    |
| `className` | `string`                      | —        | Classes for layout only: a margin, or a position in a row or a grid.                                                                                                                                      |
| `id`        | `string`                      | —        | The `id` of the root element. When omitted, the library generates one.                                                                                                                                    |
| `ref`       | `Ref<HTMLSpanElement>`        | —        | A ref to the root element, a `<span>`, to measure it or to find it.                                                                                                                                       |
| `data-*`    | `boolean \| number \| string` | —        | Any `data-*` attribute, such as `data-testid`. It is set on the component's root element (for an overlay, the element that holds its content), and never replaces an attribute the component sets itself. |

</Props>

`AvatarIdentity` is `1 | 2 | 3 | 4 | 5`.

Ark UI finds the root element by its `id`, so the component passes it
your `id`, and the root has a generated one when you pass none.

`avatarRecipe` takes `identity`, `size` and `classNames` and returns the
classes of each part. Its `identity` also accepts `none`, the plain
ring of an avatar with no identity. Only the recipe takes `none`: the
component renders that ring when `identity` is omitted.

## Keyboard interactions

| Key            | Action                                 |
| -------------- | -------------------------------------- |
| <kbd>Tab</kbd> | Skips the avatar. It is not focusable. |

An avatar that the user can click is inside a [Button](button.md) or an
[IconButton](icon-button.md), which receives focus.

## Accessibility

An avatar is decorative, so its accessibility (a11y) comes from the name
next to it.

- **Role and name.** The root is a `<span>` with `aria-hidden="true"`,
  so the avatar, its image (which has an empty `alt`) and its mark are
  hidden from screen readers. It has no role and no accessible name.
  The name next to it is read where it stands.
- **Color.** Color is never the only signal: the initials distinguish
  two avatars too, and the name says who each one is.
- **Forced colors.** In forced-colors mode every ring is rendered in
  the same system color, and the initials and the names distinguish the
  avatars.
- **Motion.** Nothing in an avatar animates, so reduced motion changes
  nothing.
- **Pattern.** No pattern of the
  [ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/patterns/)
  applies to a decorative image.
- **Testing.** Tested in Chromium, WebKit and Firefox with Playwright and axe: the avatar
  is absent from the accessibility tree, <kbd>Tab</kbd> skips it, every
  ring is rendered in forced-colors mode, and every state passes axe in
  both themes and both color schemes. Not tested with a screen reader.

[Accessibility](../guides/accessibility.md) says what is tested across
every component, and what is not.

### Limitations

- **No accessible name.** An avatar cannot stand alone: there is no
  `alt` or `label` prop. Write the name next to it.
- **No avatar group.** There is no component for a stack of avatars:
  overlap them in a row with a negative margin of your own.
- **No initials from a name.** Which letters represent a name depends
  on the language: a Vietnamese given name comes last. You pass them.
- **No identity from a key.** You map your own key to one of the five
  colors.
- **One shape, three sizes.** An avatar is a circle of 20, 28 or 40 px.
  There is no square variant and no larger size.
- **No fade-in.** The image replaces the initials at once.
- **No built-in mark.** A presence dot or a typing bubble is yours to
  render.

</Guide>

<Spec>

## Spec

This reference is for contributors who change the component: its
structure, and every value it is rendered with.

### Form

[Props](../architecture.md#props-or-parts): an avatar is one thing. The
recipe is `@lynstack/gom-core/avatar`, and the component
`@lynstack/gom-react/avatar`.

It is built on Ark UI's [Avatar](https://ark-ui.com/docs/components/avatar),
which shows the image once it has loaded and the initials until then,
in server-side rendering and in the browser. Its root is rendered on
the library's own `<span>`, because Ark UI's next major version changes
that element.

### Parts

| Part     | Description                                                               |
| -------- | ------------------------------------------------------------------------- |
| `Avatar` | The circle, with its ring, its initials, its image and the app's own mark |

`root`, `fallback` and `image` are Ark UI's names. `mark` is the
library's own: Ark UI has no such part.

### Colors

| What         | Value                                                      |
| ------------ | ---------------------------------------------------------- |
| The fill     | `card`                                                     |
| The initials | `card-foreground`                                          |
| The ring     | `identity-1` to `identity-5`, or `border` with no identity |

- The ring of an identity is what distinguishes, so it has 3:1 against
  the fill inside it and against the surface around it: the page and a
  card, which the themes measure today, and a popover, whose pair the
  recipe adds.
- A plain ring, in `border`, is decoration, as the border of a card is.
- The fill is there under an image too, so that an image with a
  transparent background, and one that is still loading, are rendered
  on `card`.

### Size

| `size` | Circle | Ring | Initials                         | Letters     |
| ------ | ------ | ---- | -------------------------------- | ----------- |
| `sm`   | 20 px  | 1 px | 10 px, line height 1, weight 600 | One         |
| `md`   | 28 px  | 2 px | 12 px, line height 1, weight 600 | Two at most |
| `lg`   | 40 px  | 2 px | 14 px, line height 1, weight 600 | Two at most |

- The initials are uppercase, whatever the app passes, and centered in
  the circle.
- 10 px is below every size of the
  [type scale](../foundations/typography.md#the-scale): it is one
  letter in a mark, not text to read, and the name next to it is.
- The image fills the circle inside the ring, clipped to it, and keeps
  its aspect ratio (`object-cover`): one that is not square is cropped
  at its sides.
- The mark sits at the bottom end corner, 4 px past the inside of the
  ring each way: 2 px outside a circle of 28 or 40 px, and 3 px outside
  one of 20. Its size is the app's own.
- It never shrinks in a row, and sits in a line of text as a letter
  does. The gap to the name is the app's: 8 px at `sm`, 10 px at `md`,
  and 10 to 16 px at `lg`.
- The size has a name, `sm`, `md` or `lg`, as a size has in every
  component, and `md` is the default, as it is everywhere. The name is
  that of a size of an avatar, not of the control next to it: an avatar
  of `md` is 28 px, and a [Button](button.md) of `md` 40 px.

### States

| State             | What the user sees       |
| ----------------- | ------------------------ |
| No image          | The initials             |
| The image loading | The initials             |
| The image loaded  | The image, at once       |
| The image failed  | The initials, which stay |

It is not a control, so hovered, focused, pressed, selected, loading
(`busy`), disabled and invalid do not apply, and touch screens
(`pointer: coarse`) change nothing. Nothing animates: the image
replaces the initials at once.

### Text

`initials`. They are the app's, as the name next to them is. The
component ships no built-in text.

### Cases

Each [case](../development.md#what-checks-a-components-styles) is
rendered in both themes and both color schemes. The examples of this
page are in English, and the others in
[Vietnamese](../foundations/language.md#vietnamese):

- the examples of this page: `avatar/beside-a-name`,
  `avatar/identities`, `avatar/sizes`, `avatar/with-picture`,
  `avatar/with-mark`, and `avatar/alone`, which shows what not to do;
- one for each identity, and one with none: `avatar/identity-1` to
  `avatar/identity-5`, and `avatar/plain`;
- one for each size: `avatar/size-sm`, `avatar/size-md`,
  `avatar/size-lg`;
- `avatar/picture`, whose image loads, and `avatar/picture-failed`,
  whose image does not;
- `avatar/stacked-accents`, with the Vietnamese diacritics (stacked
  tone marks) Ấ, Ễ and Ỗ as initials in each size;
- `avatar/in-a-list`, each next to a name, on a card;
- `avatar/pile`, three of `sm` that overlap, in a pill.

The contract test (`apps/site/browser/avatar.test.ts`) asserts each
size, ring and color, that an image that has loaded replaces the
initials and that one that fails leaves them, that no diacritic is
clipped, that every ring is rendered in forced-colors mode, and that
the avatar is absent from the accessibility tree. That the initials are
shown until the image has loaded is asserted where the load can be
held: in the component's own test.

</Spec>

</Views>
