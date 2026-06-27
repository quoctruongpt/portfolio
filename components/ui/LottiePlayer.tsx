"use client";

import { useEffect, useState } from "react";
import Lottie from "lottie-react";

type LottiePlayerProps = {
  /** Đường dẫn tới file .json trong /public, vd "/lottie/hero.json" */
  src: string;
  className?: string;
  loop?: boolean;
  label?: string; // nhãn placeholder khi chưa có file
};

/**
 * Render Lottie từ file .json trong /public.
 * Nếu chưa có file (404) sẽ hiện placeholder nét đứt — không vỡ layout.
 */
export default function LottiePlayer({
  src,
  className,
  loop = true,
  label = "LOTTIE",
}: LottiePlayerProps) {
  const [data, setData] = useState<unknown>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    fetch(src)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error("404"))))
      .then((json) => active && setData(json))
      .catch(() => active && setFailed(true));
    return () => {
      active = false;
    };
  }, [src]);

  if (failed || (!data && typeof window !== "undefined")) {
    // placeholder trong khi tải / khi thiếu file
    if (failed) {
      return (
        <div
          className={`lottie-frame border-2 border-dashed border-accent bg-accent-soft/40 p-4 text-center text-[13px] font-semibold text-accent ${className ?? ""}`}
        >
          [ {label} ]
        </div>
      );
    }
  }

  if (!data) {
    return (
      <div className={`lottie-frame bg-ph/60 ${className ?? ""}`} aria-hidden />
    );
  }

  return (
    <Lottie
      animationData={data}
      loop={loop}
      autoplay
      className={className}
    />
  );
}
