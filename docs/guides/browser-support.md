# Browser support

Gốm supports the browsers that
[Tailwind CSS 4 supports](https://tailwindcss.com/docs/compatibility):

| Browser | From version |
| ------- | ------------ |
| Chrome  | 111          |
| Safari  | 16.4         |
| Firefox | 128          |

The baseline is Tailwind's because your Tailwind build writes the
components' styles. The colors are in OKLCH, tints use `color-mix()`,
and several components style themselves with `:has()`: an older browser
does not render them correctly, and there is no fallback.

## What is tested

Automated tests run on every change in three browser engines, as
[Playwright](https://playwright.dev/docs/browsers) builds them, on
Linux:

| Engine   | Stands in for | What runs                                                                                           |
| -------- | ------------- | --------------------------------------------------------------------------------------------------- |
| Chromium | Chrome, Edge  | Every component at a desktop size with a mouse, and every state again as a touch device 320 px wide |
| WebKit   | Safari        | The same, with an iPhone profile 320 px wide for the touch device                                   |
| Firefox  | Firefox       | Every component at a desktop size with a mouse                                                      |

The tests are the same in each engine: colors, sizes, the keyboard,
focus, hover, reduced motion, and [axe](accessibility.md#what-is-tested).
One group is skipped in one engine:

| Skipped in | What                                                                                   | Why                                                                                                                                                                                      |
| ---------- | -------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| WebKit     | What forced colors do to a component: a transparent border is drawn, a fill is dropped | WebKit forces no colors. Asked to emulate forced colors, it matches the media query and renders every color as written. Apple platforms have no forced-colors mode, so Safari never does |

The styles that the components write for forced colors
(`@media (forced-colors: active)`) are tested in all three.

## What is not tested

- **The browsers themselves.** Playwright's builds are the engines, not
  Chrome, Edge, Safari or Firefox as you install them. WebKit on Linux
  in particular is not Safari on a Mac.
- **Safari on an iPhone or an iPad, and any real phone.** The touch
  device in the tests is a desktop engine with a phone's profile.
- **The minimum versions.** The tests run in the engine versions that
  the installed Playwright ships, which are recent. Nothing runs in
  Chrome 111, Safari 16.4 or Firefox 128.
- **Windows and macOS.** CI runs on Linux. Forced colors are emulated
  in Chromium and Firefox, not tested in Windows High Contrast.
- **A screen reader.** See
  [Accessibility](accessibility.md#what-is-not-tested).

A bug in a supported browser is a bug:
[open an issue](https://github.com/lynstack/gom/issues).

## Differences between browsers

The components behave the same in the three engines, with these
exceptions, which come from the browser:

- **Safari does not focus a button when you click it**, by design. So
  when a [Dialog](../components/dialog.md) or a
  [Sheet](../components/sheet.md) that a mouse click opened closes,
  focus goes back to the page, not to the button: no element had focus.
  Opened with the keyboard, focus goes back to the button, as in every
  browser.
- **In Safari on a Mac, <kbd>Tab</kbd> stops at text fields only** until
  the user turns on "Press Tab to highlight each item on a webpage" in
  Safari's settings, or holds <kbd>Option</kbd>. The keys on each
  component's page assume one of the two.
- **In Firefox, a disabled [SegmentedControl](../components/segmented-control.md)
  whose segments do not fit is still a Tab stop**: Firefox makes every
  scrollable element one.
- **If the selected option of a [RadioGroup](../components/radio-group.md)
  is disabled, Tab skips the group in WebKit.** In Chromium and Firefox
  it goes to the first option that is not disabled.

- **In Safari on an iPhone or an iPad, a drag of a
  [Slider](../components/slider.md) starts on its thumb.** A tap
  anywhere on the track moves the thumb there, as in every browser.

## What needs a newer browser

`StatusScreen` balances the lines of its title and avoids a short last
line in its description with
[`text-wrap`](https://developer.mozilla.org/en-US/docs/Web/CSS/text-wrap).
A browser without `balance` or `pretty` wraps the text as usual.

A closed [Accordion](../components/accordion.md) item is found by the
browser's find in page, and opens, through
[`hidden="until-found"`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/hidden):
from Chrome 102, Safari 26.2 and Firefox 148. In an older browser find in
page skips what is closed, and nothing else changes.

Nothing else the components use is newer than the baseline.

Tailwind has utilities for features newer than its own baseline. A
utility you write in your app is yours to check.

## JavaScript

The packages are ES modules, compiled to ES2022 syntax, with no
polyfill. Your bundler decides what your app ships, and can lower the
syntax further.

## Limitations

- **Right-to-left (RTL) is not supported yet.** The styles use logical
  properties (`ps-`, `me-`, `start-`), which is a step toward it. But
  the Ark UI parts that the components are built on render with
  `dir="ltr"`, and the library exports no way to set another direction.
  Nothing is tested in RTL.
- **No support for Internet Explorer or legacy Edge.**
- **Printing is not designed.** Components print as the browser prints
  them.
