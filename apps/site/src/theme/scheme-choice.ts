"use client";

import { SCHEME_KEY } from "@/theme/scheme.ts";
import { useSyncExternalStore } from "react";

/** What a person chose: a scheme, or the system's. */
type Choice = "dark" | "light" | "system";

/** What is called when the choice changes in this tab. */
const told = new Set<() => void>();

/**
 * The choice of a person whose browser keeps nothing for the site: it
 * lasts as long as the page.
 */
let unkept: Choice | undefined;

/** `value` as a choice: the system's for anything that names no scheme. */
function choiceOf(value: string | null): Choice {
  return value === "dark" || value === "light" ? value : "system";
}

/** The choice that the browser keeps for the site, or the system's where it keeps none. */
function kept(): Choice {
  try {
    return unkept ?? choiceOf(globalThis.localStorage.getItem(SCHEME_KEY));
  } catch {
    return unkept ?? "system";
  }
}

/** The scheme of the page before a browser has it: the choice is the browser's to know. */
function unknown(): Choice {
  return "system";
}

/** Calls `tell` when the choice changes, in this tab or in another, until what it returns is called. */
function heard(tell: () => void): () => void {
  told.add(tell);
  globalThis.addEventListener("storage", tell);
  return (): void => {
    told.delete(tell);
    globalThis.removeEventListener("storage", tell);
  };
}

/**
 * Puts the page in the scheme that the address asks for, else the one
 * that the person chose, else the system's, as the script of the
 * document does before the first paint.
 */
function putInScheme(): void {
  const asked = new URLSearchParams(globalThis.location.search).get("scheme");
  const choice = asked === null ? kept() : choiceOf(asked);
  const dark =
    choice === "system"
      ? globalThis.matchMedia("(prefers-color-scheme: dark)").matches
      : choice === "dark";
  document.documentElement.classList.toggle("dark", dark);
}

/**
 * Keeps `choice`, where the browser lets the site keep it, and puts the
 * page in its scheme at once.
 */
function choose(choice: Choice): void {
  unkept = undefined;
  try {
    if (choice === "system") {
      globalThis.localStorage.removeItem(SCHEME_KEY);
    } else {
      globalThis.localStorage.setItem(SCHEME_KEY, choice);
    }
  } catch {
    unkept = choice;
  }
  const dark =
    choice === "system"
      ? globalThis.matchMedia("(prefers-color-scheme: dark)").matches
      : choice === "dark";
  document.documentElement.classList.toggle("dark", dark);
  for (const tell of told) {
    tell();
  }
}

/** The scheme that a person chose, as it changes: the system's on the server, and until the browser says otherwise. */
function useSchemeChoice(): Choice {
  return useSyncExternalStore(heard, kept, unknown);
}

export { choiceOf, choose, putInScheme, useSchemeChoice };
export type { Choice };
