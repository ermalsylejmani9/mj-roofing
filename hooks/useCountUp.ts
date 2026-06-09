"use client";
import { useEffect, useRef, useState } from "react";

const EASE_OUT_EXPO = (t: number): number => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

type CountUpOptions = {
  durationMs?: number;
  decimals?: number;
};

/**
 * Animates a number from 0 to `target` once the element scrolls into view.
 * Respects prefers-reduced-motion by snapping straight to the target.
 */
export function useCountUp(target: number, { durationMs = 1800, decimals = 0 }: CountUpOptions = {}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(0);
  const hasRun = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry.isIntersecting || hasRun.current) return;
        hasRun.current = true;

        if (prefersReduced) {
          setValue(target);
          return;
        }

        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min((now - start) / durationMs, 1);
          setValue(target * EASE_OUT_EXPO(progress));
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0, rootMargin: "0px 0px -10% 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [target, durationMs]);

  const display = decimals > 0 ? value.toFixed(decimals) : Math.round(value).toLocaleString("en-GB");

  return { ref, display };
}
