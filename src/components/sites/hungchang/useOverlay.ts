import { useEffect } from "react";

/** While an overlay (mobile menu, dialog) is open: Esc closes it and the page behind does not scroll. */
export function useOverlay(open: boolean, close: () => void) {
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const bar = window.innerWidth - root.clientWidth;
    root.style.overflow = "hidden";
    if (bar > 0) root.style.paddingRight = `${bar}px`;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = "";
      root.style.paddingRight = "";
      window.removeEventListener("keydown", onKey);
    };
    // `close` only resets state, so a stale copy is harmless.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);
}
