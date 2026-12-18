"use client";

import { useEffect, useState } from "react";

/**
 * Keeps the floating WhatsApp / quote buttons out of the way.
 * - hidden while the page is scrolling, so they never sit over text being read
 * - hidden while the footer is in view, so they never cover contact details or the copyright line
 * - shown again when the page is at rest and the footer is off screen
 */
export function useFloatVisibility() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let restTimer: ReturnType<typeof setTimeout> | null = null;
    let footerInView = false;

    const footer = document.querySelector("footer");
    const observer =
      footer && typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            ([entry]) => {
              footerInView = entry.isIntersecting;
              if (footerInView) setVisible(false);
            },
            { threshold: 0 }
          )
        : null;
    if (observer && footer) observer.observe(footer);

    const onScroll = () => {
      setVisible(false);
      if (restTimer) clearTimeout(restTimer);
      restTimer = setTimeout(() => {
        if (!footerInView) setVisible(true);
      }, 600);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (restTimer) clearTimeout(restTimer);
      observer?.disconnect();
    };
  }, []);

  return visible;
}
