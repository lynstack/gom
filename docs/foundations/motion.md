# Motion

Animation is brief, and changes only what the browser can render without
running layout again.

## Durations

| What                                                             | Duration                                                      |
| ---------------------------------------------------------------- | ------------------------------------------------------------- |
| A color changes                                                  | 150 ms                                                        |
| The thumb of a switch slides                                     | 150 ms                                                        |
| A control scales down while it is pressed                        | 120 ms, to a scale of 0.97                                    |
| The thumb of a slider grows while it is held                     | 120 ms, to a scale of 1.2, `ease-out`                         |
| The arrow of a file upload rises while files are over it         | 150 ms, `ease-out`                                            |
| An item of an accordion opens and closes                         | 200 ms, `ease-out`, by its height, as its content fades       |
| The arrow of an accordion turns                                  | 150 ms, `ease-out`                                            |
| A sidebar collapses and expands                                  | 200 ms, `ease-out`, by its width, as its words fade in 100 ms |
| A submenu of a sidebar opens and closes, and its arrow turns     | As an item of an accordion                                    |
| A menu, and the list of a select or a combobox, enters and exits | 140 ms, with a scale from 0.97, from its trigger              |
| A tooltip enters, and exits                                      | 140 ms, with a scale from 0.97, from its arrow                |
| A popover enters, and exits                                      | 140 ms, with a scale from 0.97, from its arrow                |
| A dialog or a command palette enters, and exits                  | 140 ms, with a scale from 0.97, as its backdrop fades         |
| A sheet slides in                                                | 280 ms, `cubic-bezier(0.32, 0.72, 0, 1)`                      |
| A toast slides in, and a stack of toasts expands and closes      | 200 ms, on the easing curve of a sheet                        |
| A toast exits                                                    | 140 ms                                                        |
| A status screen enters                                           | 200 ms, as it fades in                                        |
| A sheet slides out                                               | 200 ms                                                        |
| A progress bar fills to its new value                            | 200 ms, `ease-out`                                            |
| A spinner turns                                                  | 800 ms a turn, at a linear speed, in an infinite loop         |
| The line over a data table moves while its next rows load        | 1.1 s from side to side, in an infinite loop, after 200 ms    |
| A skeleton pulses                                                | 2 s a pulse, to half its fill and back, in an infinite loop   |

<MotionSamples />

## What may change

An animation changes only a transform (`transform`, `scale`,
`translate`, `rotate`) or `opacity`, which the browser renders without
running layout again. A color may change over its 150 ms. Nothing else
is animated: no size, no position, no shadow, with two exceptions below.
With `prefers-reduced-motion` each animation and each transition ends at
once, and still ends: whatever waits for it carries on.

The first is the height of what opens in place: an item of an
[accordion](../components/accordion.md), and a submenu of a
[sidebar](../components/sidebar.md). The second is the width of a sidebar
as it collapses and expands. What stands below or beside them has to
move, and no transform makes room in a page. The checks name the two
keyframes that may set a height, and the one recipe whose transition may
name a width (`motion-checks.ts`), and let no other.

What follows a finger has no transition: the thumb of a
[slider](../components/slider.md) is where the finger is.

## Continuous animation

Three things animate for as long as they are shown, and each indicates a
loading state: a [Spinner](../components/spinner.md) turns, a
[Skeleton](../components/skeleton.md) pulses, and a line moves over a
[DataTable](../components/data-table.md) whose next rows load. Nothing
else loops: the stylesheet's test names the animations that may
(`styles.test.ts`). Each stops when its element is removed, and with
`prefers-reduced-motion` none moves at all.

## Enter and exit

An enter or exit animation of what floats uses keyframes that name one
end only, so that each starts from, or ends at, where the element is: a sheet that a
finger has dragged half way down continues from there. A sheet follows
the finger that drags it with no delay, and slides back up over the
280 ms of its enter animation when the finger lets go. A
[status screen](../components/status-screen.md) fades in with the
keyframes of a backdrop, where it replaces a page's content.

A toast moves by a transition, not by keyframes: Ark UI computes the
position of each toast, and that changes whenever another arrives or
exits, so a toast slides from where it is to where it must be, and a
stack expands the same way.

A tooltip opens once the pointer has rested on its trigger for 400 ms,
and at once when the keyboard moves focus there or the pointer comes
from another tooltip. It closes 150 ms after the pointer has left the
trigger and the tooltip.

## The layer of what floats

Every overlay, a dialog, a command palette, a sheet, the backdrop behind each, a menu,
the list of a select or of a combobox, a popover and a tooltip, shares one `z-index`
layer above the page
(`--z-overlay`, 50 unless your app sets another), defined once in the
core. Of two overlays on it, the one that
opened later is in front.

Toasts have a layer of their own, one step above it (`--z-toast`, 60 unless
your app sets another), defined beside it: their region is rendered before whatever opens later, and a
toast is still in front of it, a backdrop included.
