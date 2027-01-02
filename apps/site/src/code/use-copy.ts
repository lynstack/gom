"use client";

import { useEffect, useState, useTransition } from "react";
import { announce } from "@lynstack/gom-react/announce";
import { copyText } from "@lynstack/gom-react/clipboard";
import { toast } from "@lynstack/gom-react/toast";

/** How long a button says that it copied, in ms. */
const SAID_FOR = 2000;

/** What a button that copies holds: whether it has just copied, and what copies. */
interface Copy {
  /** Whether it copied a moment ago: the button says so while this holds. */
  readonly copied: boolean;
  /** Copies `text`, which may still be on its way. */
  readonly copy: (text: Promise<string> | string) => void;
}

/**
 * What a button that copies does with a press: it writes to the
 * clipboard, then says `said` to a screen reader, and holds `copied`
 * for a moment, for the button to say it to the eye. When the browser
 * refuses, or what is copied does not arrive, a toast says so.
 */
function useCopy(said: string): Copy {
  const [copied, setCopied] = useState(false);
  const [, startCopying] = useTransition();

  useEffect(() => {
    const timer = copied
      ? globalThis.setTimeout(() => {
          setCopied(false);
        }, SAID_FOR)
      : undefined;
    return (): void => {
      globalThis.clearTimeout(timer);
    };
  }, [copied]);

  function copy(text: Promise<string> | string): void {
    startCopying(async () => {
      if (await copyText(text)) {
        setCopied(true);
        announce(said);
      } else {
        toast({
          description:
            "The browser did not let the site write to the clipboard.",
          title: "Couldn’t copy",
          variant: "destructive",
        });
      }
    });
  }

  return { copied, copy };
}

export { useCopy };
