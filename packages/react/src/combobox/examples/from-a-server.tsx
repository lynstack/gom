"use client";

import { useEffect, useState } from "react";
import { Combobox } from "@lynstack/gom-react/combobox";
import type { ComboboxOption } from "@lynstack/gom-react/combobox";
import type { ReactNode } from "react";

/** What a server holds, for this example. */
const BOOKS: readonly ComboboxOption[] = [
  { description: "Jane Austen", label: "Emma", value: "emma" },
  { description: "Mary Shelley", label: "Frankenstein", value: "frankenstein" },
  { description: "Jane Austen", label: "Persuasion", value: "persuasion" },
  { description: "Vũ Trọng Phụng", label: "Số đỏ", value: "so-do" },
  { description: "Nguyễn Du", label: "Truyện Kiều", value: "truyen-kieu" },
];

/** How long this server takes to answer, in ms. */
const ANSWERS_AFTER = 600;

/** Asks the server for `text`, and gives what cancels it. In your app: a `fetch`, with an AbortController to cancel it. */
function ask(
  text: string,
  answer: (books: readonly ComboboxOption[]) => void,
): () => void {
  const wait = setTimeout(() => {
    answer(
      BOOKS.filter((book: ComboboxOption) =>
        book.label.toLowerCase().includes(text.toLowerCase()),
      ),
    );
  }, ANSWERS_AFTER);
  return (): void => {
    clearTimeout(wait);
  };
}

/** The books that the server found, and the text they answer. */
interface Found {
  readonly books: readonly ComboboxOption[];
  readonly text: string;
}

/** The books that a server finds for `text`, or nothing while it searches. */
function useBooks(text: string): readonly ComboboxOption[] | undefined {
  const [found, setFound] = useState<Found>({ books: [], text: "" });
  useEffect(
    () =>
      ask(text, (books: readonly ComboboxOption[]) => {
        setFound({ books: text === "" ? [] : books, text });
      }),
    [text],
  );
  return found.text === text || text === "" ? found.books : undefined;
}

/** A search on a server: `filter="none"` shows what your app passes, and `loadingText` says that a search is in progress. */
function ComboboxFromAServer(): ReactNode {
  const [book, setBook] = useState<string>();
  const [text, setText] = useState("");
  const books = useBooks(text);
  return (
    <div className="grid w-full max-w-80 gap-4">
      <Combobox
        clearLabel="Clear the book"
        emptyText={text === "" ? "Type a part of a title" : "No book found"}
        filter="none"
        label="Book"
        loadingText={books === undefined ? "Searching…" : undefined}
        onQueryChange={setText}
        onValueChange={setBook}
        options={books ?? []}
        placeholder="Search for a book"
        resultsText={(count: number) => `${count} books found`}
        value={book}
      />
    </div>
  );
}

export { ComboboxFromAServer };
