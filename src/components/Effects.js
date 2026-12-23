"use client";

import { useEffect } from "react";

// Runs the page effects: sections appear on scroll, and the hero light and
// seal follow the pointer. Does nothing for people who prefer less motion.
export default function Effects() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const root = document.documentElement;
    const hero = document.querySelector("[data-spotlight]");
    let pointer = 0;
    let frame = 0;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("seen");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    root.classList.add("effects");

    const turn = () => {
      frame = 0;
      if (window.scrollY > hero.offsetHeight + 100) return;
      hero.style.setProperty("--turn", (pointer * 5 + window.scrollY / 90).toFixed(2));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(turn);
    };
    const onMove = (event) => {
      if (event.pointerType === "touch") return;
      const box = hero.getBoundingClientRect();
      hero.style.setProperty("--x", `${event.clientX - box.left}px`);
      hero.style.setProperty("--y", `${event.clientY - box.top}px`);
      pointer = (event.clientX - box.left) / box.width - 0.5;
      schedule();
    };

    hero.addEventListener("pointermove", onMove);
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      observer.disconnect();
      hero.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", schedule);
      cancelAnimationFrame(frame);
      root.classList.remove("effects");
    };
  }, []);

  return null;
}
