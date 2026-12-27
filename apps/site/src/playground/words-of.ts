/** The text of a control as a prop takes it: nothing for no text, so that the component leaves the part out. */
function wordsOf(text: string): string | undefined {
  return text === "" ? undefined : text;
}

export { wordsOf };
