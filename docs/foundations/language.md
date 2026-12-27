# Language

A component is the same in every language: your app owns every string,
and every component is rendered and tested with Vietnamese text.

## Words

A component ships no built-in text: every visible or announced string is
a prop. A label, a description, an error, the accessible name of an
icon-only button, the label of the button that closes a dialog. Your app
takes them from its message catalogs, so localization
(internationalization, i18n) needs nothing from the library, and a
component is the same in every language.

Right-to-left layout is not supported yet. The components use logical
properties (`ps-`, `ms-`, `start-`) throughout, which is a step toward
it.

## Vietnamese

A component is rendered and tested with Vietnamese diacritics (stacked
tone marks: Ấ, Ễ, ỗ, ự). No mark is clipped: in a control, in a
truncated label, or by a tight line height. The text of the cases
enforces it: a case that the tests drive has its text in Vietnamese
(`caseOf`), and a component has a case of stacked tone marks.

An example, a case that a page of the docs shows, has its text in
English, as the docs are (`exampleOf`): a reader of a page must be able
to read what its example does. The docs checker fails for a page that
shows a case which is no example, and the site marks each Vietnamese
case as Vietnamese (`lang="vi"`), for screen readers.

The height of an input comes from its line height and its padding, never
from a `height`. A browser clips the upper mark of a capital with
stacked tone marks (Ễ reads as Ê) in an input that is given a height,
because the mark stands above the font's own ascent. Its placeholder is
clipped at a box of its own, so it has padding above and below, taken
back by its margin. The test of the text field's recipe and its contract
test enforce it ([TextField](../components/text-field.md)).

A control that truncates its text to one line takes its height from its
line too: the value of a [select](../components/select.md) is truncated
in a box as tall as its line, 24 px, which holds the mark, and its
contract test measures it.
