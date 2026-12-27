"use client";

import { useEffect } from "react";

const DESKTOP_QUERY = "(min-width: 640px)";

type Breakpoint = "mobile" | "desktop";

export const useCloseOnBreakpoint = (
  setOpen: (open: boolean) => void,
  closeOn: Breakpoint,
) => {
  useEffect(() => {
    const desktop = window.matchMedia(DESKTOP_QUERY);

    const handleChange = (event: MediaQueryListEvent) => {
      const isDesktop = event.matches;

      if ((closeOn === "desktop") === isDesktop) {
        setOpen(false);
      }
    };

    desktop.addEventListener("change", handleChange);

    return () => desktop.removeEventListener("change", handleChange);
  }, [setOpen, closeOn]);
};
