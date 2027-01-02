# AvatarGroup

An avatar group shows a few people as a row of
[avatars](avatar.md), and the number of the others: who works on a
project, who listened to a recording.

<Import of="avatar-group">

```tsx
import { AvatarGroup } from "@lynstack/gom-react/avatar-group";
```

</Import>

<Views>

<Guide>

<Example name="avatar-group/on-a-project">

```tsx
import { AvatarGroup } from "@lynstack/gom-react/avatar-group";
import type { GroupedAvatar } from "@lynstack/gom-react/avatar-group";
import type { ReactNode } from "react";

/** The people of a project. */
const PEOPLE: readonly GroupedAvatar[] = [
  { id: "linh", identity: 2, initials: "LN" },
  { id: "duc", identity: 1, initials: "DT" },
  { id: "sam", identity: 3, initials: "SW" },
  { id: "jonas", identity: 4, initials: "JW" },
  { id: "chloe", identity: 5, initials: "CM" },
  { id: "emre", initials: "EK" },
];

/** Who works on a project, at the end of its row: three people, and the number of the others. */
function AvatarGroupOnAProject(): ReactNode {
  return (
    <div className="flex w-full max-w-md items-center gap-4 rounded-2xl border border-border bg-card p-4">
      <div className="min-w-0 flex-1 text-sm">
        <p className="truncate font-medium">Celadon tea set</p>
        <p className="text-muted-foreground">Edited 5 minutes ago</p>
      </div>
      <AvatarGroup avatars={PEOPLE} label="Linh, Duc, Sam and 3 more" />
    </div>
  );
}

export { AvatarGroupOnAProject };
```

</Example>

## Anatomy

An avatar group has four parts. You write one component, `<AvatarGroup>`.

<Anatomy of="avatar-group" example="avatar-group/on-a-project">

| Part    | From            | Element | Description                                                                      |
| ------- | --------------- | ------- | -------------------------------------------------------------------------------- |
| `root`  | `<AvatarGroup>` | `span`  | The row, which stands in a line of text.                                         |
| `label` | `label`         | `span`  | Who is in the group, for a screen reader. It is not visible.                     |
| `item`  | `avatars`       | `span`  | One circle: an Avatar, cut where the next circle lies over it.                   |
| `rest`  |                 | `span`  | The number of people who are not shown. Rendered when there are more than `max`. |

```tsx
<AvatarGroup avatars={people} label="Linh, Duc, Sam and 3 more" />
```

</Anatomy>

## Usage

```tsx
import { AvatarGroup } from "@lynstack/gom-react/avatar-group";

<AvatarGroup
  avatars={[
    { id: "linh", identity: 2, initials: "LN" },
    { id: "duc", identity: 1, initials: "DT" },
  ]}
  label="Linh and Duc"
/>;
```

- `avatars` are the people, in the order of your app. Each has an `id`,
  and the `initials`, `src` and `identity` of an
  [Avatar](avatar.md#usage).
- At most `max` circles are shown, the number among them: four unless
  you say otherwise. When `avatars` holds one person too many, the
  number is "+2" and not "+1": the circle that it takes could show that
  person.
- When your server sends only the first few, give `count`, how many
  people there are ([Some of many](#some-of-many)).
- `label` is a sentence for a screen reader, which hears nothing of an
  avatar: "Linh, Duc and 3 more".
- The gap around each circle is clear, so a group is right on any
  surface: a page, a card, a tint.

### When to use

- Where it is enough to see that several people are there, and about
  how many: in a row of a list, on a card.

### When not to use

- For one person, use an [Avatar](avatar.md) with their name.
- Where the user must know who each one is, write the names, or show
  them on a press ([With the names](#with-the-names)).
- As a control. A group is not interactive: put it in a
  [Button](button.md).

### Do and don't

<Rules>

<Do example="avatar-group/on-a-project">

**Do** name the first few in `label`, and say how many more there are.

</Do>

<Dont example="avatar-group/one-person">

**Don't** use a group for one person. Write their name next to an
[Avatar](avatar.md).

</Dont>

</Rules>

## Examples

### With the names

Initials name nobody for sure. To show who everyone is, put the group in
a [Button](button.md) that opens a [Popover](popover.md). The `label` is
then the name of the button. An avatar has no tooltip of its own: a
finger cannot open one.

<Example name="avatar-group/with-names">

```tsx
import { Avatar } from "@lynstack/gom-react/avatar";
import { AvatarGroup } from "@lynstack/gom-react/avatar-group";
import { Button } from "@lynstack/gom-react/button";
import { Popover } from "@lynstack/gom-react/popover";
import type { ReactNode } from "react";

/** The people of a project, each with a name. */
const PEOPLE = [
  { id: "linh", identity: 2, initials: "LN", name: "Linh Nguyen" },
  { id: "duc", identity: 1, initials: "DT", name: "Duc Tran" },
  { id: "sam", identity: 3, initials: "SW", name: "Sam Wilson" },
  { id: "jonas", identity: 4, initials: "JW", name: "Jonas Weber" },
  { id: "chloe", identity: 5, initials: "CM", name: "Chloe Martin" },
] as const;

/** One person, by name. */
function person(one: (typeof PEOPLE)[number]): ReactNode {
  return (
    <li className="flex items-center gap-2.5 text-sm font-medium" key={one.id}>
      <Avatar identity={one.identity} initials={one.initials} />
      {one.name}
    </li>
  );
}

/** A group in a button, which opens the names of everyone in it. */
function AvatarGroupWithNames(): ReactNode {
  return (
    <Popover
      label="People on this project"
      size="sm"
      trigger={
        <Button variant="ghost">
          <AvatarGroup avatars={PEOPLE} label="Linh, Duc, Sam and 2 more" />
        </Button>
      }
    >
      <ul className="space-y-2.5">
        {PEOPLE.map((one): ReactNode => person(one))}
      </ul>
    </Popover>
  );
}

export { AvatarGroupWithNames };
```

</Example>

### Some of many

Give `count` when `avatars` is only a part of the people. From ten
thousand on, the number is long: write it in the text beside the group
too, in the format of the user's language.

<Example name="avatar-group/some-of-many">

```tsx
import { AvatarGroup } from "@lynstack/gom-react/avatar-group";
import type { ReactNode } from "react";

/** A few of many people, as a server sends them: the first three, and how many there are. */
function AvatarGroupSomeOfMany(): ReactNode {
  return (
    <p className="flex items-center gap-3 text-sm">
      <AvatarGroup
        avatars={[
          { id: "linh", identity: 2, initials: "LN" },
          { id: "duc", identity: 1, initials: "DT" },
          { id: "sam", identity: 3, initials: "SW" },
        ]}
        count={128}
        label="Linh, Duc, Sam and 125 more"
      />
      listened this week
    </p>
  );
}

export { AvatarGroupSomeOfMany };
```

</Example>

### Sizes

The sizes are those of an [Avatar](avatar.md#sizes). At `sm` there is
room for one letter.

<Example name="avatar-group/sizes">

```tsx
import { AvatarGroup } from "@lynstack/gom-react/avatar-group";
import type { ReactNode } from "react";

/** The three sizes of an avatar, each as a group: one letter at 20 px, two above. */
function AvatarGroupSizes(): ReactNode {
  return (
    <div className="flex flex-wrap items-center gap-8">
      <AvatarGroup
        avatars={[
          { id: "linh", identity: 2, initials: "L" },
          { id: "duc", identity: 1, initials: "D" },
          { id: "sam", identity: 3, initials: "S" },
        ]}
        label="Linh, Duc and Sam"
        size="sm"
      />
      <AvatarGroup
        avatars={[
          { id: "linh", identity: 2, initials: "LN" },
          { id: "duc", identity: 1, initials: "DT" },
          { id: "sam", identity: 3, initials: "SW" },
        ]}
        label="Linh, Duc and Sam"
      />
      <AvatarGroup
        avatars={[
          { id: "linh", identity: 2, initials: "LN" },
          { id: "duc", identity: 1, initials: "DT" },
          { id: "sam", identity: 3, initials: "SW" },
        ]}
        label="Linh, Duc and Sam"
        size="lg"
      />
    </div>
  );
}

export { AvatarGroupSizes };
```

</Example>

## Props

<Props of="AvatarGroupProps">

| Prop        | Type                          | Default  | Description                                                                                                                                                                                               |
| ----------- | ----------------------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `label`     | `string`                      | Required | Who is in the group, as "Lan, Minh and 5 more". It is not visible: a screen reader reads it in place of the avatars, which say nothing.                                                                   |
| `avatars`   | `readonly GroupedAvatar[]`    | Required | The people of the group, the first to show first.                                                                                                                                                         |
| `count`     | `number`                      | —        | How many people there are, when `avatars` holds only some of them. When omitted, `avatars` holds them all.                                                                                                |
| `max`       | `number`                      | `4`      | The most circles, the one with the number of those left out among them. A group that fits shows no number.                                                                                                |
| `size`      | `"sm" \| "md" \| "lg"`        | `"md"`   | The width and height of each circle: 20 px for `sm`, 28 px for `md`, 40 px for `lg`.                                                                                                                      |
| `className` | `string`                      | —        | Classes for layout only: a margin, or a position in a row or a grid.                                                                                                                                      |
| `id`        | `string`                      | —        | The `id` of the root element. When omitted, it has none.                                                                                                                                                  |
| `ref`       | `Ref<HTMLSpanElement>`        | —        | A ref to the root element, a `<span>`.                                                                                                                                                                    |
| `data-*`    | `boolean \| number \| string` | —        | Any `data-*` attribute, such as `data-testid`. It is set on the component's root element (for an overlay, the element that holds its content), and never replaces an attribute the component sets itself. |

</Props>

### Props of an avatar

<Props of="GroupedAvatar">

| Prop       | Type             | Default  | Description                                                           |
| ---------- | ---------------- | -------- | --------------------------------------------------------------------- |
| `id`       | `string`         | Required | What tells them from the others of the group.                         |
| `initials` | `string`         | Required | One or two letters, as for an Avatar. One letter at size `sm`.        |
| `src`      | `string`         | —        | The URL of the image, which replaces the initials once it has loaded. |
| `identity` | `AvatarIdentity` | —        | The color of their ring. When omitted, the ring is a plain border.    |

</Props>

## Keyboard interactions

| Key            | Action                                |
| -------------- | ------------------------------------- |
| <kbd>Tab</kbd> | Skips the group. It is not focusable. |

In a [Button](button.md), the button receives focus
([With the names](#with-the-names)).

## Accessibility

Accessibility (a11y) of the avatar group:

- **Name.** A screen reader reads `label` as text where the group stands.
  The avatars and the number are hidden from it. In a button, `label` is
  the name of the button.
- **Color.** The color of a ring is never the only signal: the initials
  tell two people apart too.
- **Motion.** Nothing animates.

Automated tests cover the name, the size of each circle, a button that
holds a group, and axe on every state. Not tested with a screen reader.

[Accessibility](../guides/accessibility.md) says what is tested across
every component, and what is not.

### Limitations

- **`label` is yours to write.** The component does not make a sentence of
  the initials, since each language writes its own.
- **The number is not formatted.** It is written as "+1200", with no
  separator.
- **No names on hover.** Show them in a [Popover](popover.md).
- **No `mark`.** An avatar of a group has none: the next circle would cut
  it.

</Guide>

<Spec>

## Spec

This section is for contributors who change the component: what it is
made of, and each value it renders with.

### Form

[Props](../architecture.md#props-or-parts): a group is one thing. The
recipe is `@lynstack/gom-core/avatar-group`, and the component
`@lynstack/gom-react/avatar-group`. It holds no state, and a server
renders it.

The name of the group is text, hidden from the eye, and not an
`aria-label`: a `<span>` with no role may have none. As text it is also
the name of a button that holds the group.

### Size

| `size` | Circle | Overlap | Gap    |
| ------ | ------ | ------- | ------ |
| `sm`   | 20 px  | 4 px    | 1.5 px |
| `md`   | 28 px  | 4 px    | 1.5 px |
| `lg`   | 40 px  | 7 px    | 2 px   |

The overlap is small so that two wide initials stay whole. The circle of
the number is as tall as an avatar, and grows wider with the number.

### Cut

Each circle but the last has a mask: a hole around the center of the next
one, as wide as that circle and the gap. A ring in the color of the
surface would need to know the surface. The hole is placed from the left,
so the mask is written for text that runs from left to right, which is
all that the library supports
([Browser support](../guides/browser-support.md#limitations)).

An avatar of a group takes no `mark`: the cut would go through it.

### Colors

An avatar has its own [colors](avatar.md#identities). The number is in
`muted-foreground` on `card`, with an edge in `border`.

### Text

`label` and the initials are the app's. The number is written by the
component, as "+4".

### Cases

Each [case](../development.md#what-checks-a-components-styles) is
rendered in every theme and both color schemes. The examples of this
page have their text in English, and every other case in
[Vietnamese](../foundations/language.md#vietnamese):

- the examples of this page: `avatar-group/on-a-project`,
  `avatar-group/sizes`, `avatar-group/some-of-many`,
  `avatar-group/with-names`, and `avatar-group/one-person`, what not to
  do;
- `avatar-group/size-sm`, `avatar-group/size-md` and
  `avatar-group/size-lg`, with Đ, a stacked accent, a picture and a wide
  W;
- `avatar-group/with-rest`, with a number, and
  `avatar-group/of-thousands`, with one of five digits;
- `avatar-group/on-grounds`, on four surfaces.

</Spec>

</Views>
