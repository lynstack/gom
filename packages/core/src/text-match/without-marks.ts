/** The marks that Unicode writes apart from their letter, once a word is taken apart (NFD). */
const MARKS = /\p{Mark}/gu;

/**
 * `text` with the marks of its letters taken off, "Đà Nẵng" as "Da
 * Nang": what typed letters are held against, so that a person who types
 * `d` finds "Đà Nẵng". Đ is no letter with a mark, and is written whole.
 */
function withoutMarks(text: string): string {
  return text
    .normalize("NFD")
    .replaceAll(MARKS, "")
    .replaceAll("Đ", "D")
    .replaceAll("đ", "d");
}

export { withoutMarks };
