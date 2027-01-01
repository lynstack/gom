# Design principles

Gốm's design language rests on six principles. The other Foundations
pages state its values, each once, and the [checklist](checklist.md)
lists what every component must meet.

- **One family.** Typography, shape, sizes, motion and behavior are the
  same in every app. A product differs by its theme and by its own
  components.
- **Quiet by default.** Borders, fills, corners and shadows each have a
  role, and are used for the one element that needs it. Neutral colors
  carry the page, and `primary` marks what to press and what is selected
  ([Color](color.md)). A surface gets a border; only what is raised over
  another gets a shadow.
- **Built in layers, under one light.** What floats is lighter than
  the page in dark mode, and its shadow falls straight down, further the
  higher it is ([Elevation](elevation.md)). A shape inside another follows it: its
  corner is the outer one minus the gap between them
  ([Size and shape](size-and-shape.md#shape)).
- **Touch and keyboard first.** A control is large enough to tap, shows
  where focus is, and does everything without a pointer.
- **Vietnamese is a first language.** Every component is rendered and
  tested with Vietnamese text, not fitted to it afterward.
- **Nothing waits on JavaScript to look right.** The first paint is the
  final layout.
