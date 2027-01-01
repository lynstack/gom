"use client";

import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { SearchField } from "@lynstack/gom-react/search-field";
import { announce } from "@lynstack/gom-react/announce";

/** What a server holds, for this example. */
const BOOKS = ["Emma", "Frankenstein", "Persuasion", "Số đỏ", "Truyện Kiều"];

/** How long the typing rests before the server is asked, and how long it takes to answer, in ms. */
const RESTS = 300;
const ANSWERS_AFTER = 900;

/** What the server found, and the text it answers. */
interface Found {
  readonly books: readonly string[];
  readonly text: string;
}

/** Asks the server for `text` once the typing rests, and gives what cancels it. In your app: a `fetch`, with an AbortController to cancel it. */
function ask(
  text: string,
  answer: (books: readonly string[]) => void,
): () => void {
  const wait = setTimeout(() => {
    const typed = text.toLowerCase();
    answer(BOOKS.filter((book) => book.toLowerCase().includes(typed)));
  }, RESTS + ANSWERS_AFTER);
  return (): void => {
    clearTimeout(wait);
  };
}

/** What the server found last. */
function useBooks(text: string): Found {
  const [found, setFound] = useState<Found>({ books: BOOKS, text: "" });
  useEffect(
    () =>
      text === found.text
        ? undefined
        : ask(text, (books) => {
            setFound({ books, text });
            announce(`${books.length} books`);
          }),
    [found.text, text],
  );
  return found;
}

/** A search on a server: `busy` shows a spinner until the answer is for what is typed, and the last results stay until then. */
function SearchFieldFromAServer(): ReactNode {
  const [text, setText] = useState("");
  const found = useBooks(text.trim());
  return (
    <div className="grid w-full max-w-80 gap-3">
      <SearchField
        busy={found.text !== text.trim()}
        label="Search books"
        onValueChange={setText}
        placeholder="Title of a book"
        value={text}
      />
      <ul className="grid gap-1 px-3 text-sm/6">
        {found.books.map((book) => (
          <li key={book}>{book}</li>
        ))}
      </ul>
    </div>
  );
}

export { SearchFieldFromAServer };
