"use client";

import { announce, mountAnnouncer } from "@lynstack/gom-core/announce";
import { useEffect, useRef } from "react";
import type { Politeness } from "@lynstack/gom-core/announce";
import type { RefObject } from "react";

import { useTakenOver } from "#src/shared/taken-over.ts";

/**
 * The words that `element` holds, as one line: the text of each thing in
 * it, a title and then a message, a space apart.
 */
function wordsIn(element: Element | null): string {
  return [...(element?.children ?? [])]
    .map((child: Element) => child.textContent.trim())
    .filter((text: string) => text !== "")
    .join(" ");
}

/**
 * Says the words of an element to a screen reader, through the
 * announcer, when the element appears and when its words change, and
 * not when it is drawn again with the same words. It says nothing of
 * what it takes over from the server, which is read where it stands, as
 * the page is. With no `politeness` it says nothing at all.
 *
 * @returns The ref of the element whose words are said.
 */
function useSaid(
  politeness: Politeness | undefined,
): RefObject<HTMLDivElement | null> {
  const words = useRef<HTMLDivElement>(null);
  const said = useRef<string>(undefined);
  const takenOver = useTakenOver();

  // The words are the app's own content: any draw may have changed them.
  useEffect(() => {
    if (politeness === undefined) {
      return;
    }
    // The regions are in the page before the words that come later.
    mountAnnouncer();
    const text = wordsIn(words.current);
    if (text !== said.current) {
      if (!takenOver || said.current !== undefined) {
        announce(text, politeness);
      }
      said.current = text;
    }
  });

  return words;
}

export { useSaid };
