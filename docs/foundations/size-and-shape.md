# Size and shape

A control's height is one of a few sizes, and its corner radius follows
its height.

## Sizes

| Size      | Height | Use                                                           |
| --------- | ------ | ------------------------------------------------------------- |
| `xs`      | 28 px  | A button inside something small                               |
| `sm`      | 32 px  | A dense toolbar                                               |
| `compact` | 36 px  | The toolbar of a list, a row of filters, the header of a page |
| `md`      | 40 px  | The default                                                   |
| `lg`      | 48 px  | The main action of a page or a bar                            |

<ControlSizes />

**Every control of a row has one size.** Not every control has each:

- What the user types in or chooses from has `compact` and `md`: a
  [TextField](../components/text-field.md), a
  [NumberField](../components/number-field.md), a
  [SearchField](../components/search-field.md), a
  [Select](../components/select.md) and a
  [Combobox](../components/combobox.md).
- A [SegmentedControl](../components/segmented-control.md) and a
  [SplitButton](../components/split-button.md) have `sm` too.
- A [Button](../components/button.md), an
  [IconButton](../components/icon-button.md), a
  [CopyButton](../components/copy-button.md) and a
  [ToggleButton](../components/toggle-button.md) also have `xs`, for an
  action in a row of a list, in a chip or in the line under a text field.

On touch screens (`pointer: coarse`) every control is at least 44 px in
each direction, and the text of a text field is 16 px, below which iOS
zooms the page in.

<TouchTarget />

## Shape

The corner radii derive from one base, `--radius`, as shadcn/ui's do, and
take its names. The base is 12 px, and each radius a number of sixths of
it. A theme written for shadcn/ui may set a `--radius` of its own, and
every corner follows.

| Class         | Radius | For                                                      |
| ------------- | ------ | -------------------------------------------------------- |
| `rounded-xs`  | 4 px   | The box of a checkbox                                    |
| `rounded-sm`  | 8 px   | What sits inside a control, and a button 28 px tall      |
| `rounded-md`  | 10 px  | A control 32 or 36 px tall                               |
| `rounded-lg`  | 12 px  | A control 40 px tall                                     |
| `rounded-xl`  | 14 px  | A control 48 px tall, and what floats: a menu, a toast   |
| `rounded-2xl` | 16 px  | A card, an accordion or a table in one, and a data table |
| `rounded-3xl` | 20 px  | A dialog, and a command palette                          |
| `rounded-4xl` | 24 px  | The top of a sheet                                       |

<Corners />

- A control's radius follows its height: 8 px at 28 px, 10 px at 32
  and 36 px, 12 px at 40 px, 14 px at 48 px: between a quarter and a third
  of it.
- A card's radius is 16 px, as the area of a file upload has, a dialog's 20 px, and a sheet's 24 px at the
  top.
- An inner radius is the outer one minus the gap between them. A
  segmented control takes a control's radius, and each segment the inner
  one.
- The box of a checkbox, 16 px in a line of text, has the smallest
  radius, 4 px: with the next, 8 px, it looks like the circle of a radio
  button.
- A pill is for a chip, a badge, the track of a switch, and a control
  that sits in a pill-shaped bar. A circle is for a single-icon
  transport button, and for the thumb of a switch or of a slider.
