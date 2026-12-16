"use client";

import { useEffect } from "react";

/**
 * Humans who open a shared /p/<id> link: show the poster briefly, then
 * send them to the Yalda fortune section on the home page.
 */
export function PosterRedirect() {
  useEffect(() => {
    const t = window.setTimeout(() => {
      window.location.replace("/#yalda-fortune");
    }, 2200);
    return () => window.clearTimeout(t);
  }, []);
  return null;
}
