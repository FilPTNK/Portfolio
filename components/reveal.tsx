"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Fades in every element with the class "reveal" as it scrolls into view.
 * Only elements still below the screen are hidden, so the page stays readable
 * without JavaScript and nothing flashes when it opens.
 */
export function Reveal() {
  const path = usePathname();

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      (entries) => {
        // Elements that arrive together, such as two cards in a row, follow one another.
        entries.filter((e) => e.isIntersecting).forEach((e, i) => {
          const el = e.target as HTMLElement;
          el.style.transitionDelay = `${i * 110}ms`;
          el.classList.remove("reveal-wait");
          // Later hover effects must not inherit this delay.
          setTimeout(() => { el.style.transitionDelay = ""; }, 1000 + i * 110);
          io.unobserve(el);
        });
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    const waiting = [...document.querySelectorAll<HTMLElement>(".reveal")].filter(
      (el) => el.getBoundingClientRect().top > innerHeight,
    );
    waiting.forEach((el) => {
      el.classList.add("reveal-wait");
      io.observe(el);
    });
    return () => {
      io.disconnect();
      waiting.forEach((el) => el.classList.remove("reveal-wait"));
    };
  }, [path]);

  return null;
}
