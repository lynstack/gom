---
"@lynstack/gom-core": minor
"@lynstack/gom-react": minor
---

`takeDroppedFiles` takes `takePrevented`, for an element with a code editor in it. CodeMirror, for one, can prevent the drop of a file so that it is not read as text, and the element then left the file alone. A `FileUpload` inside the element, and a file input, keep their files as before.
