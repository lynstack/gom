---
"@lynstack/gom-core": patch
"@lynstack/gom-react": patch
---

Fixed: when the content of a `Dialog`, a `Sheet` or a `Popover` started or stopped scrolling, the browser could report "ResizeObserver loop completed with undelivered notifications" as an error of the page. `scrollsUnreached` of the core also tells an element that scrolls sideways.
