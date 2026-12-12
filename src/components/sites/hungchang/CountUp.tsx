"use client";

import { useEffect, useRef, useState } from "react";

const DURATION_MS = 1800;
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

/**
 * Rolls the number inside `value` up from 0 when it scrolls into view.
 * Keeps any prefix/suffix and leading zeros: "C0094" → C0000…C0094, "25+" → 0+…25+.
 * Server render shows the final value, so no-JS visitors and crawlers see the real number.
 */
export function CountUp({ value, delay = 0 }: { value: string; delay?: number }) {
  const m = value.match(/^(\D*)(\d+)(.*)$/);
  const prefix = m?.[1] ?? "";
  const digits = m?.[2] ?? "";
  const suffix = m?.[3] ?? "";
  const target = Number(digits);
  // Keep leading zeros only when the real value has them (C0094), not for 2001 or 25+.
  const pad = digits.startsWith("0") ? digits.length : 0;

  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(target);

  useEffect(() => {
    const el = ref.current;
    if (!m || !el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    setN(0);
    let raf = 0;
    let timer = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        timer = window.setTimeout(() => {
          const start = performance.now();
          const tick = (now: number) => {
            const t = Math.min(1, (now - start) / DURATION_MS);
            setN(Math.round(target * easeOutCubic(t)));
            if (t < 1) raf = requestAnimationFrame(tick);
          };
          raf = requestAnimationFrame(tick);
        }, delay);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, delay]);

  if (!m) return <span>{value}</span>;
  return (
    <span ref={ref} className="tabular-nums" aria-label={value}>
      <span aria-hidden>
        {prefix}
        {String(n).padStart(pad, "0")}
        {suffix}
      </span>
    </span>
  );
}
