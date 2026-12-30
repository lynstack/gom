# Typography

The font is what a user reads most, so it does the most to make every
app one family.

## The typeface

- The typeface is Be Vietnam Pro, in weights 400, 500 and 600. It was
  designed for Vietnamese, which stacks a tone mark on a vowel's own
  diacritic (Ấ, Ễ, ỗ): a typeface designed for Latin first often sets
  them cramped. It reads as plainly in a tool as in a consumer app. Code
  is set in the system's monospace font.
- Your app loads the font:
  [Installation](../start/installation.md#4-load-the-font-and-set-up-the-document)
  has the imports, and how to
  [use another font](../start/installation.md#use-another-font). The
  font is a token, `--font-sans`.
- Be Vietnam Pro has no variable build on npm, so each weight is a file
  for each subset, which the browser downloads only when a page has its
  characters. Measured on 2026-12-25, as WOFF2: 21 to 22 kB for each
  Latin file and 12 kB for each Vietnamese one, 101 kB for the six
  together. A page that uses two weights loads 67 kB.

<TypeSpecimen />

## The scale

<TypeScale />

- A control's text is 14 px on a 20 px line in `sm` and `md`, and 16 px
  on a 24 px line in `lg`, at weight 500. Measured in Be Vietnam Pro,
  the ink of "ẤỄỖỰ ấễỗự gjpqy" is 19.4 px tall at 14 px and 22.2 px at
  16 px, so two wrapped lines never touch. In `xs`, which only a button
  has, it is a badge's: 12 px on an 18 px line. So is that of a
  [segmented control](../components/segmented-control.md) in `sm`.
- A control's label is 14 px on a 20 px line at weight 500, and its
  description the same at weight 400, in `muted-foreground`.
- A badge's text is 12 px on an 18 px line, at weight 500. The ink of
  the same letters is 16.6 px tall at 12 px. A tooltip's text is the
  same, and so is a key's (`Kbd`), in a box of its own height.
- The text of a text field, and its placeholder, are 14 px on a 24 px
  line at weight 400: what a user types is not the label of a control.
  On touch screens (`pointer: coarse`) they are 16 px on a 28 px line.
  The value of a [select](../components/select.md) is a field's text
  too, so that the two read alike in one row; the options in its list
  are a control's, at weight 500.
- The title of a dialog or a sheet is 18 px on a 28 px line, at weight 600.
- The title of a [status screen](../components/status-screen.md), the
  heading of its page, is 20 px on a 28 px line, at weight 600.
- The rest of the scale, for headings and body text, is added with the
  components that need it. Its one fixed rule is in
  [Vietnamese](language.md#vietnamese).
