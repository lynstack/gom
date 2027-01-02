---
"@lynstack/gom-core": minor
"@lynstack/gom-react": minor
---

`takeDroppedFiles` takes `takePrevented`, for an element with a code editor in it. The editor prevents the default of a drop, and the element then left the file alone. Keep the editor from reading the file itself, or it may also insert its text. A `FileUpload` inside the element, and a file input, keep their files as before.
