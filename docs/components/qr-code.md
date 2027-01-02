# QrCode

A QR code holds a link, or another short text, that the user opens on
another device by pointing its camera at the screen.

<Import of="qr-code">

```tsx
import { QrCode } from "@lynstack/gom-react/qr-code";
```

</Import>

<Views>

<Guide>

<Example name="qr-code/a-link">

```tsx
import { QrCode } from "@lynstack/gom-react/qr-code";
import type { ReactNode } from "react";

/** A link to open on a phone, with the same link in text under it. */
function QrCodeALink(): ReactNode {
  return (
    <div className="grid justify-items-center gap-3 text-sm">
      <p className="font-medium">Scan to open on another device</p>
      <QrCode
        label="QR code of the link to this note"
        value="https://notes.example/n/quiet-river-42"
      />
      <a className="text-primary underline" href="#link">
        notes.example/n/quiet-river-42
      </a>
    </div>
  );
}

export { QrCodeALink };
```

</Example>

## Anatomy

A QR code has three parts, and you write one component, `<QrCode>`.

<Anatomy of="qr-code" example="qr-code/a-link">

| Part      | From       | Element          | Description                                                              |
| --------- | ---------- | ---------------- | ------------------------------------------------------------------------ |
| `root`    | `<QrCode>` | `div role="img"` | The light square. It is named by `label`.                                |
| `frame`   |            | `svg`            | The drawing, which fills the square and has the quiet zone at its edges. |
| `pattern` | `value`    | `path`           | The dark modules, which hold the value.                                  |

```tsx
<QrCode label="…" value="…" size="…" />
```

</Anatomy>

## Usage

```tsx
import { QrCode } from "@lynstack/gom-react/qr-code";

<QrCode label="QR code of the link to this note" value={url} />;
```

- `value` is what a scanner reads. For a page, pass its full URL with
  `https://`: a camera opens it only then.
- `label` is the accessible name, which is not shown. Say what the code
  opens.
- Show the same link in text, or a button that copies it. The user may
  be on their only device, or have no camera.
- Keep the value short. Each character adds modules, and the square stays
  the same size, so the modules get smaller.
- The code is black on white in dark mode too. Do not dim it or put
  anything over it.

### When to use

- To move the user to another device: open this page on a phone, get the
  app, pair a device.

### When not to use

- On a page that is read on a phone only. The user cannot scan their own
  screen: use a link.
- For a secret that must not be photographed. Whoever sees the code can
  read it.

### Do and don't

<Rules>

<Do example="qr-code/a-link">

**Do** say what the code opens, and show the link in text.

</Do>

<Dont example="qr-code/alone">

**Don't** show a code alone. Nobody knows what it opens, and a user on
their only device cannot open it.

</Dont>

</Rules>

## Examples

### Small

`size="sm"` is 96 px, for a short value beside its text. A code of a
long URL has modules under 2 px at this size, which a camera has trouble
to read: use `md`.

<Example name="qr-code/small">

```tsx
import { QrCode } from "@lynstack/gom-react/qr-code";
import type { ReactNode } from "react";

/** A small code beside its text: its value is short, so its modules are still large enough to scan. */
function QrCodeSmall(): ReactNode {
  return (
    <div className="flex items-center gap-4 text-sm">
      <QrCode
        label="QR code of the app's page"
        size="sm"
        value="https://notes.example/app"
      />
      <p>
        Get the app: scan the code, or open{" "}
        <span className="font-medium">notes.example/app</span>
      </p>
    </div>
  );
}

export { QrCodeSmall };
```

</Example>

## Props

<Props of="QrCodeProps">

| Prop        | Type                          | Default  | Description                                                                                                                                                                                               |
| ----------- | ----------------------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `value`     | `string`                      | Required | What a scanner reads: most often a full URL, with `https://`. The shorter it is, the larger the modules, and the easier to scan.                                                                          |
| `label`     | `string`                      | Required | The accessible name: what the code opens, such as "QR code of this page's link". It is not shown.                                                                                                         |
| `size`      | `"sm" \| "md"`                | `"md"`   | The side of the square: 96 or 208 px. Use `sm` for a short value only: a code of a long one is hard to scan at 96 px.                                                                                     |
| `className` | `string`                      | —        | Classes for layout only: a margin, or a position in a row or a grid.                                                                                                                                      |
| `id`        | `string`                      | —        | The `id` of the root element. When omitted, the library generates one.                                                                                                                                    |
| `ref`       | `Ref<HTMLDivElement>`         | —        | A ref to the root element, a `<div>`.                                                                                                                                                                     |
| `data-*`    | `boolean \| number \| string` | —        | Any `data-*` attribute, such as `data-testid`. It is set on the component's root element (for an overlay, the element that holds its content), and never replaces an attribute the component sets itself. |

</Props>

`qrCodeRecipe` takes `size` and `classNames`, and returns the classes of
each part.

## Keyboard interactions

| Key            | Action                                  |
| -------------- | --------------------------------------- |
| <kbd>Tab</kbd> | Skips the QR code. It is not focusable. |

## Accessibility

Accessibility (a11y) of the QR code:

- **Role and name.** It is an image (`role="img"`), named by `label`.
- **Not the only way.** A user who cannot scan needs the link in text:
  the component does not add it.
- **Contrast.** Black on white, 21:1, in every theme and color scheme.
- **Forced colors.** The code keeps its colors: inverted, many scanners
  could not read it.
- **Pattern.** No pattern of the
  [ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/patterns/)
  applies to an image.

Automated tests cover the name, the quiet zone, the colors in each theme
and in forced colors, the sizes, and axe on every case. Not tested with a
screen reader.

[Accessibility](../guides/accessibility.md) says what is tested across
every component, and what is not.

### Limitations

- **Two sizes**, 96 and 208 px.
- **No logo in the middle**, no other colors and no rounded modules: each
  makes a code harder to scan.
- **No download.** There is no button or function that saves the image.
- **About 2,300 bytes at most.** A longer `value` throws an error, and
  one of more than about 100 characters is already hard to scan at
  208 px.

</Guide>

<Spec>

## Spec

This section is for contributors who change the component: what it is
made of, and each value it renders with.

### Form

[Props](../architecture.md#props-or-parts): it is one image. The recipe
is `@lynstack/gom-core/qr-code`, and the component
`@lynstack/gom-react/qr-code`, over the QR code of Ark UI, which encodes
the value.

### Colors

| Part      | Color                  |
| --------- | ---------------------- |
| `root`    | `qr`, white            |
| `pattern` | `qr-foreground`, black |

The two are the only tokens that the library's stylesheet sets itself
([Color](../foundations/color.md#tokens)): a theme cannot make a code
that no scanner reads.

### Size

| Measure          | `md`                          | `sm`     |
| ---------------- | ----------------------------- | -------- |
| Side             | 208 px                        | 96 px    |
| Corner           | 14 px, inside the quiet zone  | 14 px    |
| Quiet zone       | 4 modules at each edge        | The same |
| Error correction | M: read with 15% of it hidden | The same |

- The quiet zone is part of the drawing, so it grows with the modules, as
  the standard counts it.
- The edges of the modules are not smoothed (`crispEdges`): a smoothed
  edge leaves a light line between two modules that touch.

### States

It has one state, at rest. It is not a control, so hovered, focused,
pressed, selected, loading (`busy`), disabled and invalid do not apply,
nothing animates, and touch screens (`pointer: coarse`) change nothing.

### Text

`label` is a prop, and is not rendered. The component ships no built-in
text.

### Cases

Each [case](../development.md#what-checks-a-components-styles) is
rendered in every theme and both color schemes:

- the examples of this page: `qr-code/a-link`, `qr-code/small`, and
  `qr-code/alone`, which shows what not to do;
- `qr-code/accents`, a value with Vietnamese letters, in place of a link.

The contract test is `apps/site/browser/qr-code.test.ts`.

</Spec>

</Views>
