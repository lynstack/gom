# Design principles

Gốm's design language rests on five principles. The other Foundations
pages state its values, each once, and the [checklist](checklist.md)
lists what every component must meet.

- **One family.** Typography, shape, sizes, motion and behavior are the
  same in every app. A product differs by its theme and by its own
  components.
- **Quiet by default.** Borders, fills, corners and shadows each have a
  role, and are used for the one element that needs it. A surface gets a
  border; only an overlay gets a shadow
  ([Elevation](elevation.md)).
- **Touch and keyboard first.** A control is large enough to tap, shows
  where focus is, and does everything without a pointer.
- **Vietnamese is a first language.** Every component is rendered and
  tested with Vietnamese text, not fitted to it afterward.
- **Nothing waits on JavaScript to look right.** The first paint is the
  final layout.
