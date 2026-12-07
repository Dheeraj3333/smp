"use client";

import { useEffect, useState } from "react";

export type CursorVariant = "default" | "text" | "view" | "button" | "link" | "hidden";

export function useCustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [variant, setVariant] = useState<CursorVariant>("default");
  const [isVisible, setIsVisible] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [isTouch, setIsTouch] = useState(true);

  useEffect(() => {
    // Only enable on desktop pointer devices
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer) {
      setIsTouch(true);
      return;
    }
    setIsTouch(false);

    const onMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const inputElement = target.closest<HTMLElement>(
        "input, textarea, select, [contenteditable='true']"
      );

      // Inputs & editable areas keep native cursor ONLY when focused/active
      if (inputElement && (document.activeElement === inputElement || inputElement.matches(":focus"))) {
        setVariant("hidden");
        return;
      }

      const cursorAttr = target.closest("[data-cursor]")?.getAttribute("data-cursor");
      if (cursorAttr === "view") {
        setVariant("view");
      } else if (cursorAttr === "button" || target.closest("button, [role='button'], summary")) {
        setVariant("button");
      } else if (cursorAttr === "link" || target.closest("a")) {
        setVariant("link");
      } else if (cursorAttr === "hidden") {
        setVariant("hidden");
      } else if (
        cursorAttr === "text" ||
        cursorAttr === "invert" ||
        inputElement ||
        target.closest(
          "h1, h2, h3, h4, h5, h6, p, blockquote, label, span, em, strong, b, i, li, dt, dd, figcaption, cite, code, pre, img, svg"
        )
      ) {
        setVariant("text");
      } else {
        setVariant("default");
      }
    };

    const onMouseDown = (e: MouseEvent) => {
      setIsPressed(true);
      const target = e.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable='true']")) {
        setVariant("hidden");
      }
    };

    const onMouseUp = () => setIsPressed(false);
    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    const onFocusIn = (e: FocusEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable='true']")) {
        setVariant("hidden");
      }
    };

    const onFocusOut = () => {
      setVariant("default");
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    window.addEventListener("focusin", onFocusIn);
    window.addEventListener("focusout", onFocusOut);
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("focusin", onFocusIn);
      window.removeEventListener("focusout", onFocusOut);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
    };
  }, [isVisible]);

  return { position, variant, isVisible, isPressed, isTouch };
}


