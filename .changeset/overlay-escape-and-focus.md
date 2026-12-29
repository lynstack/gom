---
"@lynstack/gom-react": minor
---

`Dialog` and `Sheet` take `finalFocus`, which returns the element that receives focus when they close, and `onEscapeKeyDown`, whose `preventDefault()` keeps them open for a control inside that Escape cancels.
