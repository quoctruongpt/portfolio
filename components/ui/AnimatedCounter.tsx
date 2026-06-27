"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

type AnimatedCounterProps = {
  /** Giá trị hiển thị, vd "1M+", "20+", "4.8★". Phần số sẽ được đếm. */
  value: string;
  durationMs?: number;
};

/** Đếm phần số trong chuỗi từ 0 → giá trị khi cuộn tới. Giữ nguyên prefix/suffix. */
export default function AnimatedCounter({
  value,
  durationMs = 1400,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  // Tách prefix / số / suffix (chỉ phụ thuộc `value` — toàn primitive ổn định)
  const match = value.match(/([\d.,]+)/);
  const numStr = match?.[1] ?? "";
  const target = parseFloat(numStr.replace(/,/g, ""));
  const hasNumber = !!match && !Number.isNaN(target);
  const decimals = numStr.includes(".") ? numStr.split(".")[1].length : 0;
  const prefix = match ? value.slice(0, match.index) : "";
  const suffix = match ? value.slice((match.index ?? 0) + numStr.length) : "";

  const [display, setDisplay] = useState(() => (hasNumber ? (0).toFixed(decimals) : value));

  useEffect(() => {
    if (!inView) return;
    if (!hasNumber) {
      setDisplay(value);
      return;
    }
    let raf = 0;
    let start = 0;
    const step = (ts: number) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay((eased * target).toFixed(decimals));
      if (progress < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
    // Chỉ phụ thuộc primitive ổn định -> không bị restart mỗi frame
  }, [inView, hasNumber, target, decimals, durationMs, value]);

  return (
    <span ref={ref}>
      {hasNumber ? (
        <>
          {prefix}
          {display}
          {suffix}
        </>
      ) : (
        value
      )}
    </span>
  );
}
